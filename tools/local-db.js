// Demo only: stands in for the booking sites' database, so nothing leaves the visitor's browser. All people are made up.
const DB_KEY = 'demo-bookings-v1-' + location.pathname.split('/').slice(-2)[0];
function demoSeed() {
  const day = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
  const people = ['Bilal Ahmed', 'Sara Khan', 'Hamza Malik', 'Ayesha Noor', 'Omar Farooq', 'Zain Abbas', 'Hira Aslam', 'Daniyal Butt', 'Maryam Tariq', 'Saad Iqbal'];
  const courts = ['Chak Shehzad A', 'Chak Shehzad B', 'Ayub Park A'], times = ['09:00', '16:30', '18:00', '19:30', '21:00', '22:30'], bookings = [];
  for (let d = -21; d <= 9; d++) for (let c = 0; c < 3; c++) for (let t = 0; t < 6; t++) {
    if ((d * 7 + c * 5 + t * 3 + 210) % 5 > (d > 2 ? 0 : 2)) continue;
    const i = (d + 21) * 18 + c * 6 + t, who = people[(i * 7) % 10];
    bookings.push({ id: 'b' + i, booking_id: 'BK-' + (204100 + i), buyer_name: who, buyer_email: who.toLowerCase().replace(' ', '.') + '@example.com', phone: '0300 00000' + String(10 + ((i * 7) % 10)), court_name: courts[c], booking_date: day(d), time_slot: times[t], price: t > 1 ? 5500 : 5000, status: i % 17 === 0 ? 'cancelled' : 'confirmed', payment: 'Pay at venue', duration: '90 min', created_at: day(d - 2) + 'T10:00:00' });
  }
  const customers = people.map((name, i) => { const mine = bookings.filter((b) => b.buyer_name === name && b.status === 'confirmed'); return { id: 'c' + i, name, contact: '0300 00000' + (10 + i), bookings: mine.length, spend: mine.reduce((n, b) => n + b.price, 0), noshows: i === 6 ? 2 : 0, tags: i < 3 ? ['VIP'] : i === 6 ? ['No-Show Risk'] : i > 7 ? ['New'] : [] }; }).sort((a, b) => b.spend - a.spend);
  return { bookings: bookings.reverse(), customers,
    expenses: [{ id: 'e1', cat: 'Maintenance', description: 'Net replacement', amount: 18000, date: day(-3) }, { id: 'e2', cat: 'Utilities', description: 'Floodlights', amount: 42000, date: day(-9) }, { id: 'e3', cat: 'Staff', description: 'Evening shift', amount: 60000, date: day(-14) }],
    refunds: [{ id: 'r1', customer: 'Hira Aslam', reason: 'Rained off', amount: 5500, date: day(-6) }],
    blocked_periods: [{ id: 'x1', court: 'Chak Shehzad B', reason: 'Turf care', from_date: day(5), to_date: day(6) }],
    pricing_rules: [{ id: 'p1', name: 'Daylight', description: '9 AM to 5 PM', price: 'Rs. 5,000' }, { id: 'p2', name: 'Prime time', description: '5 PM to midnight', price: 'Rs. 5,500' }],
    reviews: [{ id: 'v1', customer_name: 'Omar Farooq', stars: 5, review_text: 'Sample review: booked in a minute, court was ready.' }, { id: 'v2', customer_name: 'Sara Khan', stars: 4, review_text: 'Sample review: good lights, parking was busy.' }] };
}
async function sbFetch(target, { method = 'GET', body, params = '' } = {}) {
  let db = JSON.parse(localStorage.getItem(DB_KEY) || 'null');
  if (!db || db.day !== new Date().toDateString()) db = { day: new Date().toDateString(), ...demoSeed() };
  const [table, query] = target.split('?'), rules = [...new URLSearchParams(query || params)].filter(([k]) => k !== 'order');
  const fits = (row) => rules.every(([k, v]) => { const [, op, want] = v.match(/^(\w+)\.(.*)$/); return op === 'ilike' ? String(row[k]).toLowerCase() === want.toLowerCase() : String(row[k]) === want; });
  let out = db[table].filter(fits);
  if (method === 'POST') { out = [{ id: 'n' + Date.now(), created_at: new Date().toISOString(), ...body }]; db[table].unshift(out[0]); }
  if (method === 'PATCH') out.forEach((row) => Object.assign(row, body));
  if (method === 'DELETE') db[table] = db[table].filter((row) => !fits(row));
  localStorage.setItem(DB_KEY, JSON.stringify(db));
  return out;
}
