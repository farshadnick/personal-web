// Bundle the same portfolio without a web server for local review.
const fs = require('node:fs')
const ts = require('typescript')
const React = require('react')
const {renderToStaticMarkup} = require('react-dom/server')
const read = file=>fs.readFileSync(file, 'utf8')
const uri = (file,type)=>'data:'+type+';base64,'+fs.readFileSync(file).toString('base64')
const source = read('components/site/Portfolio.tsx').replace('process.env.NEXT_PUBLIC_CONTACT_ENABLED', "'0'").replace('process.env.NEXT_PUBLIC_SITE_BASE_PATH', "''")
const code = ts.transpileModule(source,{compilerOptions:{
  jsx:ts.JsxEmit.React, target:ts.ScriptTarget.ES2020, module:ts.ModuleKind.CommonJS
}}).outputText
const icons = {}
for (const [,names,lib] of source.matchAll(/import \{ ([^}]+) \} from '(react-icons\/\w+)'/g)){
  icons[lib]={}
  for (const name of names.split(', ')){
    const markup=renderToStaticMarkup(React.createElement(require(lib)[name]))
    icons[lib][name]=markup
  }
}
const assets = {}
for(const name of ['farshad.png','alibaba-team.jpg',...fs.readdirSync('public/images/recommendations').map(n=>'recommendations/'+n),...fs.readdirSync('public/images/events').map(n=>'events/'+n)]){
  assets['/images/'+name]=uri('public/images/'+name,name.endsWith('.jpg')?'image/jpeg':name.endsWith('.webp')?'image/webp':'image/png')
}
const css=read('app/globals.css').replace(/\/fonts\/[\w-]+.woff2/g,path=>uri('public'+path,'font/woff2'))
const runtime=['react','react-dom'].map(lib=>read('node_modules/'+lib+'/umd/'+lib+'.production.min.js')).join('\n')
const script=`
${runtime}
;(()=>{
  const assets=${JSON.stringify(assets)}
  const icons=${JSON.stringify(icons)}
  function require(name) {
    if(name==='react')return React
    if(name==='next/image')return {default:({src,priority,...props})=>React.createElement('img',{...props,src:assets[src]})}
    const components={}
    for(const [key,svg] of Object.entries(icons[name])){
      components[key]=()=>React.createElement('span',{'aria-hidden':true,style:{display:'contents'},dangerouslySetInnerHTML:{__html:svg}})
    }
    return components
  }
  const exports={}
  ${code}
  ReactDOM.createRoot(document.getElementById('root')).render(React.createElement(exports.default))
})()`
fs.writeFileSync('Farshad.html',`<!doctype html><html lang="en"><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Farshadnick — CTO at DevOps Iran &amp; Founder of PackOps</title><link rel="icon" href="${uri('app/icon.svg','image/svg+xml')}"><style>${css}</style><body><div id="root"></div><script>${script.replace(/<\/script/gi,'<\\/script')}</script></body></html>`)
