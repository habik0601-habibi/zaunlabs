// Puts copies of our earlier projects in public/work. The originals are only read; every change below happens in the copy.
//   node tools/copy-projects.mjs            all of them
//   node tools/copy-projects.mjs seatview   just one
import { execFileSync } from 'node:child_process'
import { cp, mkdtemp, readFile, readdir, rm, symlink, unlink, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const WEB = 'D:/anti-gravity_websites', CODE = 'D:/claude code websites'
const root = process.cwd(), out = (name) => join(root, 'public/work', name)

/** Swaps text in a file, and stops if the text is no longer there. */
async function swap(file, pairs) {
  let text = await readFile(file, 'utf8')
  for (const [from, to] of pairs) {
    const next = text.replaceAll(from, to)
    if (next === text) throw new Error(`${file}: "${String(from).slice(0, 60)}" not found`)
    text = next
  }
  await writeFile(file, text)
}
/** These are samples, so search engines should list the portfolio instead. */
const quiet = (file) => swap(file, [[/<head>/g, '<head>\n<meta name="robots" content="noindex">']])

/** Builds a copy of a Vite app that works from inside a folder. Routes go after a # because a static host has no page for them. */
async function app(name, from, edit = async () => {}) {
  const dir = await mkdtemp(join(tmpdir(), 'work-')), mods = join(dir, 'node_modules')
  try {
    for (const f of ['src', 'public', 'index.html', 'vite.config.js', 'vite.config.ts', 'package.json', 'jsconfig.json', 'tsconfig.json', 'tsconfig.app.json', 'tsconfig.node.json']) await cp(join(from, f), join(dir, f), { recursive: true }).catch((e) => { if (e.code !== 'ENOENT') throw e })
    await symlink(join(from, 'node_modules'), mods, 'junction')
    await edit(dir)
    execFileSync(process.execPath, [join(mods, 'vite/bin/vite.js'), 'build', '--base', './', '--logLevel', 'warn'], { cwd: dir, stdio: 'inherit' })
    await rm(out(name), { recursive: true, force: true })
    await cp(join(dir, 'dist'), out(name), { recursive: true })
    await quiet(join(out(name), 'index.html'))
  } finally {
    await unlink(mods).catch(() => {}) // the link goes first, so clearing the copy can't reach the original's packages
    await rm(dir, { recursive: true, force: true })
  }
}
const hashRoutes = (file) => (dir) => swap(join(dir, file), [['BrowserRouter', 'HashRouter']])

/** The two booking sites share one codebase. Their live database is replaced with one inside the visitor's browser. */
async function booking(name, folder) {
  await rm(out(name), { recursive: true, force: true })
  for (const f of ['assets', 'index.html', 'login.html', 'dashboard.html', 'dashboard.js', 'dashboard.css', 'script.js', 'styles.css']) await cp(join(WEB, folder, f), join(out(name), f), { recursive: true })
  const script = join(out(name), 'script.js'), db = await readFile(join(root, 'tools/local-db.js'), 'utf8')
  await swap(script, [[/const SUPA_URL[\s\S]*?async function sbFetch[\s\S]*?\n}\n|const SUPA_URL[\s\S]*?async function sbFetch[\s\S]*?\r\n}\r\n/, () => db], ['Math.random() < 0.10', 'false']].map(([a, b]) => [a instanceof RegExp ? new RegExp(a.source, 'g') : a, b]))
  if (/supabase\.co|eyJ/.test(await readFile(script, 'utf8'))) throw new Error(`${name} still points at its database`)
  for (const f of ['index.html', 'login.html', 'dashboard.html']) await quiet(join(out(name), f))
  await swap(join(out(name), 'index.html'), [['A confirmation email has been sent to you.', 'This is a demo, so no email is sent.']])
  if (name === 'padel') { // symbols that were saved in the wrong encoding
    await swap(join(out(name), 'index.html'), [['âœ”', '✔'], ['âœ–', '✖'], ['Ã—', '×'], ['ðŸ’³', '💳']])
    await swap(join(out(name), 'dashboard.html'), [['âœ•', '✕']])
  }
}
async function single(name, file, extra = '') {
  await rm(out(name), { recursive: true, force: true })
  await cp(join(CODE, 'usman demo', file), join(out(name), 'index.html'))
  await quiet(join(out(name), 'index.html'))
  if (extra) await swap(join(out(name), 'index.html'), [['</body>', extra + '</body>']])
}

const JOBS = {
  drive: () => app('drive', 'D:/driving school scheduler demo', async (dir) => {
    await hashRoutes('src/main.jsx')(dir)
    // Random UK numbers could belong to someone, so these use the range kept for made-up ones.
    await swap(join(dir, 'src/demo/seed.js'), [[/const PHONE = .*/g, "const PHONE = (r) => `07700 900${String(Math.floor(r() * 1000)).padStart(3, '0')}`"], ['demodrivingschool.co.uk', 'example.com']])
    for (const f of ['BookResult', 'MyLessons', 'PublicLayout']) await swap(join(dir, `src/pages/public/${f}.jsx`), [['demodrivingschool.co.uk', 'example.com']])
    await swap(join(dir, 'src/lib/publicApi.js'), [['url: `/book/success', 'url: `#/book/success']])
  }),
  seatview: () => app('seatview', 'D:/Stadium SP project', async (dir) => {
    await hashRoutes('src/main.tsx')(dir)
    // Editing the address from one event to another crashes the 3D view, so that jump reloads the page.
    await swap(join(dir, 'src/main.tsx'), [['createRoot(document', "addEventListener('hashchange', (e) => { if (e.oldURL !== e.newURL && [e.oldURL, e.newURL].every((u) => u.includes('#/event/'))) location.reload() })\n\ncreateRoot(document"]])
    // Its events had fixed dates, so they would soon be in the past. Here they are always a few days away.
    const ahead = (n) => `new Date(Date.now() + ${n} * 864e5).toISOString().slice(0, 10)`
    await swap(join(dir, 'src/services/catalog.ts'), [["'2026-12-12'", ahead(5)], ["'2026-12-18'", ahead(9)], ["'2026-12-20'", ahead(12)], ["'2026-12-26'", ahead(16)]])
  }),
  // Real hospitals, suppliers and product names become made-up ones, because the records around them are invented.
  physiomed: () => app('physiomed', `${WEB}/Physiomed`, async (dir) => {
    await hashRoutes('src/main.jsx')(dir)
    const names = JSON.parse(await readFile(join(root, 'tools/physiomed-names.local.json'), 'utf8')) // kept off GitHub: it holds the real names
    for (const f of await readdir(join(dir, 'src'), { recursive: true })) {
      if (!f.endsWith('.jsx')) continue
      const file = join(dir, 'src', f); let text = await readFile(file, 'utf8')
      for (const [a, b] of names) text = text.replaceAll(a, b)
      await writeFile(file, text)
    }
  }),
  // Its calculator ran on a small server. The same code runs in the page here, and the form starts with a sample deal.
  dealdesk: () => app('dealdesk', `${WEB}/car dealership/client`, async (dir) => {
    const server = await readFile(`${WEB}/car dealership/server/index.js`, 'utf8'), from = server.indexOf('function getBCPSTRate'), to = server.indexOf('// ───', server.indexOf('balanceOwing,'))
    if (from < 0 || to < from) throw new Error('dealdesk: calculator not found')
    await writeFile(join(dir, 'src/taxes.js'), server.slice(from, to) + '\nexport { calculateTaxes }\n')
    const sample = { dealerName: 'Maple Street Motors', dealerAddress: '100 Sample Street, Toronto, ON', firstName: 'Jordan', lastName: 'Lee', email: 'jordan@example.com', phone: '416-555-0142', year: '2025', make: 'Subaru', model: 'Outback', trim: 'Touring', vin: '', colour: 'Blue', odometer: '12400', salePrice: '38900', tradeIn: '9500', adminFee: '499', downPayment: '5000' }
    await swap(join(dir, 'src/App.jsx'), [["import axios from 'axios';", "import { calculateTaxes } from './taxes';"], ["axios.get(`${API_BASE}/api/health`)", 'Promise.resolve()'], ['await axios.post(`${API_BASE}/api/calculate`, data)', '{ data: { success: true, data: calculateTaxes(data) } }'], ["const API_BASE = 'http://localhost:3001';", ''],
      ...Object.entries(sample).filter(([, v]) => v).map(([k, v]) => [`  ${k}: '',`, `  ${k}: '${v}',`])])
  }),
  futsal: () => booking('futsal', 'futsal_demo'),
  padel: () => booking('padel', 'padel_demo'),
  campus: async () => {
    await rm(out('campus'), { recursive: true, force: true })
    for (const f of ['assets', 'src', 'index.html', 'student.html', 'department.html', 'sports-centre.html']) await cp(`${CODE}/CUI futsal court/${f}`, join(out('campus'), f), { recursive: true })
    for (const f of ['index.html', 'student.html', 'department.html', 'sports-centre.html']) await quiet(join(out('campus'), f))
  },
  protecto: () => single('protecto', 'Protecto.html'),
  squall: () => single('squall', 'Squall.html'),
  ceris: () => single('ceris', 'Ceris.html', '<style>#pitch{position:fixed;left:12px;top:12px}@media(max-width:760px){#pitch{top:auto;bottom:12px}}</style><a id="pitch" href="https://ceris.store" style="z-index:99999;padding:9px 14px;border-radius:99px;background:#111;color:#fff;font:600 13px/1.2 system-ui,sans-serif;text-decoration:none">Redesign concept by Zaunlabs. Visit the official store</a>'),
}

const pick = process.argv.slice(2)
for (const name of pick.length ? pick : Object.keys(JOBS)) { await JOBS[name](); console.log(name, 'ready') }
