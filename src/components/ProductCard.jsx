function ProductCard({ product }) {
  const isLowStock = product.stock < 10;

  return (
    <div className="rounded-xl border bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      {/* Product Image / Emoji */}
      <div className="flex h-36 items-center justify-center rounded-lg bg-gray-50 text-6xl">
        {product.emoji}
      </div>

      {/* Product Details */}
      <div className="mt-4">
        <p className="text-xs font-medium text-gray-500">
          {product.category}
        </p>

        <h3 className="mt-1 text-lg font-semibold text-gray-900">
          {product.name}
        </h3>

        {/* Price */}
        <p className="mt-2 text-xl font-bold text-green-600">
          ₹{product.price}
        </p>

        {/* Stock */}
        <div className="mt-3 flex items-center justify-between">
          <span className="text-sm text-gray-500">
            Stock: {product.stock}
          </span>

          <span
            className={`rounded-full px-2 py-1 text-xs font-medium ${
              isLowStock
                ? "bg-red-100 text-red-600"
                : "bg-green-100 text-green-600"
            }`}
          >
            {isLowStock ? "Low Stock" : "Available"}
          </span>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;