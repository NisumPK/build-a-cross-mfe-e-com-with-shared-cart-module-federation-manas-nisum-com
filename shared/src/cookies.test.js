import { getCookie, setCookie } from './cookies.js'

describe('cookies (shared preference across MFEs)', () => {
  afterEach(() => {
    document.cookie = 'currency=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/'
  })

  it('returns undefined when the cookie is not set', () => {
    expect(getCookie('currency')).toBeUndefined()
  })

  it('sets and reads back a cookie value', () => {
    setCookie('currency', 'EUR')
    expect(getCookie('currency')).toBe('EUR')
  })

  it('url-encodes and decodes values safely', () => {
    setCookie('currency', 'US D')
    expect(getCookie('currency')).toBe('US D')
  })
})
