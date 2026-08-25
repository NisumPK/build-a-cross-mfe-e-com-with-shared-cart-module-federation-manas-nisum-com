import { getQueryParam, setQueryParam, removeQueryParam } from './queryParams.js'

function setUrl(url) {
  window.history.pushState(null, '', url)
}

describe('queryParams (shareable/bookmarkable URL state)', () => {
  beforeEach(() => {
    setUrl('/')
  })

  it('parses a query param that is present, e.g. /?productId=10', () => {
    setUrl('/?productId=10')
    expect(getQueryParam('productId')).toBe('10')
  })

  it('returns undefined for a param that is absent', () => {
    setUrl('/')
    expect(getQueryParam('productId')).toBeUndefined()
  })

  it('sets a query param without dropping the pathname', () => {
    setUrl('/cart')
    setQueryParam('coupon', 'SAVE10')
    expect(window.location.pathname).toBe('/cart')
    expect(getQueryParam('coupon')).toBe('SAVE10')
  })

  it('removes a query param, leaving the pathname clean', () => {
    setUrl('/?productId=3')
    removeQueryParam('productId')
    expect(window.location.search).toBe('')
    expect(getQueryParam('productId')).toBeUndefined()
  })

  it('preserves other params when removing one', () => {
    setUrl('/?productId=3&foo=bar')
    removeQueryParam('productId')
    expect(getQueryParam('foo')).toBe('bar')
    expect(getQueryParam('productId')).toBeUndefined()
  })
})
