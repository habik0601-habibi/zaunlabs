export const DAYS = 14, PRICE = 240
const PAY = [4, 11], RENT = { day: 8, amount: 480 }
/** Dollars left at the end of each day, March 1 to 14, with the coat bought on `buy` if given. */
export function left(buy?: number): number[] {
  const out: number[] = []
  let money = 420
  for (let d = 0; d < DAYS; d++) { money += (PAY.includes(d) ? 330 : 0) - 15 - (d === RENT.day ? RENT.amount : 0) - (d === buy ? PRICE : 0); out.push(money) }
  return out
}
export const date = (d: number) => `March ${d + 1}`
export function answer(buy: number) {
  const low = Math.min(...left(buy).slice(buy)), ok = low >= 0
  const why = buy < RENT.day ? `Rent goes out on ${date(RENT.day)}` : buy === RENT.day ? 'Rent goes out that day' : 'Rent has just gone out'
  return { ok, text: ok ? `Yes on ${date(buy)}. You’d never have less than $${low}.` : `Not on ${date(buy)}. ${why}, and you’d be up to $${-low} short.` }
}
export const EVENTS = [{ day: 4, name: 'Pay' }, { day: RENT.day, name: 'Rent' }, { day: 11, name: 'Pay' }]
