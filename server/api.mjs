import {createServer} from 'node:http'
import {DatabaseSync} from 'node:sqlite'
import {createHash} from 'node:crypto'

const topics = {
  intelligence: 'هوشمندسازی کسب‌وکار',
  automation: 'اتوماسیون فرایندها',
  capacity: 'توسعه ظرفیت تیم',
  mentoring: 'منتورینگ',
  speaking: 'دعوت به رویداد',
  other: 'گفت‌وگو'
}
const day = 86400000
import nodemailer from 'nodemailer'
const validEmail=value=>typeof value==='string' && value.length<=254 && /^[a-z0-9._%+-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i.test(value)
export function mailConfig(env){
  const user=env.SMTP_USER, to=env.CONTACT_TO
  const pass=env.SMTP_PASSWORD?.replace(/ /g,'')
  if(!validEmail(user)||!validEmail(to)||!pass)return null
  const transport=nodemailer.createTransport({
    host:env.SMTP_HOST,port:587,secure:false,requireTLS:true,auth:{user,pass},
    disableFileAccess:true,disableUrlAccess:true,connectionTimeout:16000,
    greetingTimeout:12000,socketTimeout:20000
  })
  return {user,to,transport}
}
export async function notify(config,entry){
  if(!config)return 'unconfigured'
  try{
    const result=await config.transport.sendMail({
      from:config.user,to:config.to,replyTo:entry.email,
      subject:'درخواست سایت #'+entry.id+' | '+topics[entry.topic],
      text:[entry.name,entry.email,topics[entry.topic],'',entry.message].join('\n')
    })
    return result.accepted.length?'accepted':'rejected'
  }catch{return 'failed'}
}
function validate(body){
  if (!body || typeof body!=='object' || body.website || typeof body.name!=='string' ||
      typeof body.email!=='string' || typeof body.topic!=='string' || !Object.hasOwn(topics,body.topic) ||
      typeof (body.message??'')!=='string') return
  const name=body.name.trim().replace(/ +/g,' ')
  const email=body.email.trim().toLowerCase()
  const message=(body.message||'').trim()
  if (!/^[\p{L}\p{M} .’'\u200c-]{2,64}$/u.test(name) || !/\p{L}/u.test(name) ||
     !validEmail(email) ||
     message.length>750 || /[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/.test(message))return
  return {name,email,topic:body.topic,message}
}
export function contactServer({config,path}){
  const db=new DatabaseSync(path)
  db.exec(`CREATE TABLE IF NOT EXISTS contacts (
    id INTEGER PRIMARY KEY AUTOINCREMENT, created INTEGER NOT NULL, name TEXT NOT NULL,
    email TEXT NOT NULL, topic TEXT NOT NULL, message TEXT NOT NULL,
    fingerprint TEXT NOT NULL, mail TEXT NOT NULL DEFAULT 'pending'
  ); CREATE INDEX IF NOT EXISTS by_time ON contacts(created)`)
  const removeOld=()=>db.prepare('DELETE FROM contacts WHERE created < ?').run(Date.now()-90*day)
  removeOld()
  const cleanup=setInterval(removeOld,day)
  cleanup.unref()
  const server=createServer(async(req,res)=>{
    const reply=(status,data)=>{res.writeHead(status,{'Content-Type':'application/json','Cache-Control':'no-store'});res.end(JSON.stringify(data))}
    try {
      if(req.method==='GET' && req.url==='/health') return reply(200,{ok:true})
      if(req.url!=='/api/contact')return reply(404,{ok:false})
      if(req.method!=='POST')return reply(405,{ok:false})
      if(req.headers['sec-fetch-site']==='cross-site')return reply(403,{ok:false})
      if(req.headers.origin && new URL(req.headers.origin).host!==req.headers.host)return reply(403,{ok:false})
      if(req.headers['content-type']?.split(';')[0]!=='application/json')return reply(415,{ok:false})
      const chunks=[]
      let size=0
      for await(const part of req){
        size+=part.length
        if(size>8192)return reply(413,{ok:false})
        chunks.push(part)
      }
      let entry
      try {entry=validate(JSON.parse(Buffer.concat(chunks).toString('utf8')))} catch {}
      if(!entry)return reply(400,{ok:false})
      const now=Date.now()
      const fingerprint=createHash('sha256').update(JSON.stringify(entry)).digest('hex')
      const recent=db.prepare('SELECT mail FROM contacts WHERE fingerprint=? AND created>?').get(fingerprint,now-600000)
      if(recent)return reply(200,{ok:true,notified:recent.mail==='accepted'})
      const daily=db.prepare('SELECT COUNT(*) AS n FROM contacts WHERE created>?').get(now-day)
      const byEmail=db.prepare('SELECT COUNT(*) AS n FROM contacts WHERE email=? AND created>?').get(entry.email,now-3600000)
      if(daily.n>=50 || byEmail.n>=3)return reply(429,{ok:false})
      const {lastInsertRowid:id}=db.prepare('INSERT INTO contacts(created,name,email,topic,message,fingerprint) VALUES(?,?,?,?,?,?)')
        .run(now,entry.name,entry.email,entry.topic,entry.message,fingerprint)
      const status=await notify(config,{id,...entry})
      db.prepare('UPDATE contacts SET mail=? WHERE id=?').run(status,id)
      if(status!=='accepted')console.warn('Contact notification '+status+' for request #'+id)
      return reply(201,{ok:true,notified:status==='accepted'})
    } catch {return reply(500,{ok:false})}
  })
  server.on('close',()=>{clearInterval(cleanup);db.close()})
  return server
}
