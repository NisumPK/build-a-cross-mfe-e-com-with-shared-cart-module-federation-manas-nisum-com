import { lazy, Suspense } from 'react'
import { Routes, Route, NavLink } from 'react-router-dom'
import { useSelector } from 'react-redux'
import CurrencySelector from './components/CurrencySelector.jsx'

const CatalogApp = lazy(() => import('catalog_mfe/CatalogApp'))
const CartApp = lazy(() => import('cart_mfe/CartApp'))

const navLinkClasses = ({ isActive }) =>
  `text-sm font-medium transition-colors hover:text-slate-900 ${
    isActive ? 'text-slate-900 underline underline-offset-4' : 'text-slate-500'
  }`

function App() {
  const totalItems = useSelector((state) => state.cart.totalItems)

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-6 py-4">
          <span className="text-lg font-semibold text-slate-900">E-Commerce Shop</span>
          <div className="flex items-center gap-6">
            <nav className="flex gap-6">
              <NavLink to="/" end className={navLinkClasses}>
                Catalog
              </NavLink>
              <NavLink to="/cart" className={navLinkClasses}>
                Cart
                {totalItems > 0 && (
                  <span className="ml-1.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-slate-900 px-1 text-xs font-medium text-white">
                    {totalItems}
                  </span>
                )}
              </NavLink>
            </nav>
            <CurrencySelector />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-6 py-8">
        <Suspense fallback={<p className="text-slate-500">Loading…</p>}>
          <Routes>
            <Route path="/" element={<CatalogApp />} />
            <Route path="/cart" element={<CartApp />} />
          </Routes>
        </Suspense>
      </main>
    </div>
  )
}

export default App
