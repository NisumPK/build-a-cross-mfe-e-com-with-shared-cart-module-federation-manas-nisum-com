export function getQueryParam(name) {
  return new URLSearchParams(window.location.search).get(name) ?? undefined
}

export function setQueryParam(name, value) {
  const params = new URLSearchParams(window.location.search)
  params.set(name, value)
  window.history.pushState(null, '', `${window.location.pathname}?${params.toString()}`)
}

export function removeQueryParam(name) {
  const params = new URLSearchParams(window.location.search)
  params.delete(name)
  const query = params.toString()
  window.history.pushState(null, '', window.location.pathname + (query ? `?${query}` : ''))
}
