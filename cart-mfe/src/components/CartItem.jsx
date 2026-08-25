import { useDispatch } from 'react-redux'
import { incrementQty, decrementQty } from 'shared'

function CartItem({ item, currencySymbol, onRemove }) {
  const dispatch = useDispatch()

  return (
    <div className="flex items-center gap-4 rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-md bg-slate-100 text-3xl">
        {item.image}
      </div>

      <div className="flex-1">
        <p className="text-sm font-semibold text-slate-900">{item.name}</p>
        <p className="text-sm text-slate-500">
          {currencySymbol}
          {item.price.toFixed(2)} each
        </p>
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => dispatch(decrementQty(item.id))}
          className="h-7 w-7 rounded-md border border-slate-300 text-slate-700 hover:bg-slate-100"
        >
          −
        </button>
        <span className="w-6 text-center text-sm font-medium text-slate-900">{item.quantity}</span>
        <button
          type="button"
          onClick={() => dispatch(incrementQty(item.id))}
          className="h-7 w-7 rounded-md border border-slate-300 text-slate-700 hover:bg-slate-100"
        >
          +
        </button>
      </div>

      <p className="w-20 text-right text-sm font-semibold text-slate-900">
        {currencySymbol}
        {(item.price * item.quantity).toFixed(2)}
      </p>

      <button
        type="button"
        onClick={() => onRemove(item)}
        className="text-sm text-slate-400 hover:text-red-600"
      >
        Remove
      </button>
    </div>
  )
}

export default CartItem
