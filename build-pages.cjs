const fs = require('node:fs')
const {execFileSync} = require('node:child_process')
const path = require('node:path')
const prefix = '/personal-web'
execFileSync(process.execPath, [require.resolve('next/dist/bin/next'), 'build'], {
  env: {...process.env, SITE_BASE_PATH: prefix, NEXT_TELEMETRY_DISABLED:'1'},
  stdio: 'inherit',
})
// Next.js prefixes script URLs. Add the same project prefix to public font URLs.
const target = path.join(__dirname, 'docs')
const marker = path.join(target, '.nojekyll')
if(fs.existsSync(target)){
  if(!fs.existsSync(marker))throw new Error('docs is not a Pages export')
  fs.rmSync(target,{recursive:true})
}
fs.cpSync('out',target,{recursive:true})
fs.writeFileSync(marker,'')
const cssDir = path.join(target,'_next/static/css')
for(const filename of fs.readdirSync(cssDir)){
  if(!filename.endsWith('.css'))continue
  const css = path.join(cssDir,filename)
  fs.writeFileSync(css,fs.readFileSync(css,'utf8').replaceAll('url(/fonts/', 'url('+prefix+'/fonts/'))
}
