import { useEffect, useState } from 'react'
import products from '../data/products.json'
import ProductCard from './ProductCard.jsx'
import { getRecentlyViewed } from '../recentlyViewed.js'

function ProductList({ onViewDetails, currencySymbol, onNotify }) {
  const [recentlyViewed, setRecentlyViewed] = useState([])

  useEffect(() => {
    setRecentlyViewed(getRecentlyViewed())
  }, [])

  return (
    <div>
      <h1 className="text-2xl font-semibold text-slate-900">Catalog</h1>
      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onViewDetails={onViewDetails}
            currencySymbol={currencySymbol}
            onNotify={onNotify}
          />
        ))}
      </div>

      {recentlyViewed.length > 0 && (
        <div className="mt-10">
          <h2 className="text-lg font-semibold text-slate-900">Recently Viewed</h2>
          <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {recentlyViewed.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onViewDetails={onViewDetails}
                currencySymbol={currencySymbol}
                onNotify={onNotify}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default ProductList
