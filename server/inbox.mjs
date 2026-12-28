import {DatabaseSync} from 'node:sqlite'
const db = new DatabaseSync('/data/requests.sqlite',{readOnly:true})
const rows=db.prepare("SELECT id,datetime(created/1000,'unixepoch') as utc,name,email,topic,message,mail FROM contacts ORDER BY id DESC").all()
for(const row of rows) console.log(JSON.stringify(row))
db.close()
