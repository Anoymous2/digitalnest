export default function ProductCard({ product, lang }){
  return (
    <div className="card">
      <img src={product.image} alt={product.title[lang]} className="w-full h-44 object-cover rounded-lg mb-4" />
      <h3 className="text-lg font-semibold">{product.title[lang]}</h3>
      <p className="text-sm text-slate-300">{product.description[lang]}</p>
      <div className="mt-4 flex items-center justify-between">
        <div className="text-xl font-bold">${product.price}</div>
        <form action="/api/checkout" method="post">
          <input type="hidden" name="provider" value="tap" />
          <input type="hidden" name="productId" value={product.id} />
          <button className="px-4 py-2 bg-gradient-to-r from-indigo-600 to-yellow-400 text-slate-900 rounded font-semibold">Buy</button>
        </form>
      </div>
    </div>
  )
}
