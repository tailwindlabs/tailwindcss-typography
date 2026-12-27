const { merge } = require('./utils')

afterEach(() => {
  delete Object.prototype.polluted
  delete Object.prototype.isAdmin
})

test('merge does not pollute Object.prototype through __proto__ keys', () => {
  merge({}, JSON.parse('{"__proto__":{"polluted":true,"isAdmin":true}}'))
  merge({}, JSON.parse('{"nested":{"__proto__":{"polluted":true}}}'))

  expect(Object.prototype.polluted).toBeUndefined()
  expect(Object.prototype.isAdmin).toBeUndefined()
})

test('merge does not pollute Object.prototype through constructor or prototype keys', () => {
  merge({}, JSON.parse('{"constructor":{"prototype":{"polluted":true}}}'))
  merge({}, JSON.parse('{"prototype":{"polluted":true}}'))

  expect(Object.prototype.polluted).toBeUndefined()
})

test('merge only copies own enumerable properties', () => {
  const source = Object.create({ inherited: true })
  source.own = true

  expect(merge({}, source)).toEqual({ own: true })
})

test('merge still merges plain objects and arrays', () => {
  const result = merge(
    { a: 1, nested: { b: 2 }, list: [{ x: 1 }] },
    { nested: { c: 3 }, list: [{ y: 2 }] },
    { d: 4 }
  )

  expect(result).toEqual({
    a: 1,
    nested: { b: 2, c: 3 },
    list: [{ x: 1, y: 2 }],
    d: 4,
  })
})
