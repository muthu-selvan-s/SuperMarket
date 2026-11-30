import { products } from "../data/products";

function Products() {
  return (
    <div className="p-5">
      <h1 className="text-2xl font-bold mb-5">Products</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {products.map((product) => (
          <div key={product.id} className="bg-white p-4 rounded-lg shadow">
            <h2 className="font-bold">{product.name}</h2>
            <p>Price: ₹{product.price}</p>
            <p>Stock: {product.stock}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;