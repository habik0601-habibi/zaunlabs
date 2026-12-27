// Copies the five finished demos into public/work. Run it again after rebuilding a demo:
//   node tools/copy-demos.mjs "D:/claude code websites/usman demo/zaunlabs-showcase"
// The originals are only read. In the copies, "build one for me" buttons go to this site's contact form instead of email.
import { cp, readdir, readFile, rm, writeFile } from 'node:fs/promises'
import { join } from 'node:path'

const from = process.argv[2]
if (!from) throw new Error('Say where the demos are.')
const DEMOS = { ivy: 'receptionist', invoices: 'invoices', quarterlight: 'tower', halfpast: 'control-room', bough: 'money-app' }

for (const [name, folder] of Object.entries(DEMOS)) {
  const to = join('public/work', name)
  await rm(to, { recursive: true, force: true })
  await cp(join(from, folder, 'dist'), to, { recursive: true })
  let links = 0
  for (const file of await readdir(join(to, 'assets'))) {
    if (!file.endsWith('.js')) continue
    const path = join(to, 'assets', file), code = await readFile(path, 'utf8')
    const next = code.replace(/mailto:hello@zaunlabs\.dev[^"'`]*/g, () => { links++; return '/#contact' })
    if (next !== code) await writeFile(path, next)
  }
  if (!links) throw new Error(`${name}: no contact link found to change`)
  console.log(name, 'copied,', links, 'contact link changed')
}
