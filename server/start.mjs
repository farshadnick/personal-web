import { readFileSync } from 'node:fs'
import { parseEnv } from 'node:util'
import { contactServer, mailConfig } from './api.mjs'

process.umask(0o077)
// Docker Desktop can mount a host-only 0600 file as root. Drop privileges before opening the database or network.
const config = mailConfig(parseEnv(readFileSync('/run/secrets/mail','utf8')))
if (process.getuid() === 0) {
  process.setgroups([])
  process.setgid(1000)
  process.setuid(1000)
}
const app = contactServer({ config, path:'/data/requests.sqlite' })
app.listen(8081, '0.0.0.0', () => {
  console.info('Contact service ready. Mail settings ' + (config ? 'present.' : 'missing. Local inbox only.'))
})
