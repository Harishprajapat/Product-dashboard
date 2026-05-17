import { useEffect, useState } from "react";
import { fetchProducts } from "../services/app";

function Dashboard() {
  const [products, setProducts] = useState([]);
  const [summary, setSummary] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("");

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      setLoading(true);

      const data = await fetchProducts();

      if (data.success) {
        setProducts(data.products);
        setSummary(data.summary);
      } else {
        setError(data.message);
      }
    } catch (err) {
      setError("Failed to fetch products");
    } finally {
      setLoading(false);
    }
  };

  // Filter + Sort Products
  const filteredProducts = products
    .filter((product) => {
      return (
        product.title.toLowerCase().includes(search.toLowerCase()) ||
        product.category.toLowerCase().includes(search.toLowerCase())
      );
    })

    .sort((a, b) => {
      if (sortBy === "title") {
        return a.title.localeCompare(b.title);
      }

      if (sortBy === "priceLow") {
        return a.price - b.price;
      }

      if (sortBy === "priceHigh") {
        return b.price - a.price;
      }

      if (sortBy === "discount") {
        return a.discountedPrice - b.discountedPrice;
      }

      return 0;
    });

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <h1 className="text-2xl font-semibold">Loading Products...</h1>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <h1 className="text-red-500 text-2xl">{error}</h1>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Product Dashboard</h1>

        <p className="text-gray-500 mt-1">
          Inventory overview and product analytics
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
        <div className="bg-white p-4 rounded-xl shadow-sm">
          <h2 className="text-gray-500 text-sm">Total Products</h2>

          <p className="text-3xl font-bold mt-2">{summary.totalProducts}</p>
        </div>

        <div className="bg-white p-4 rounded-xl shadow-sm">
          <h2 className="text-gray-500 text-sm">Avg Discount Price</h2>

          <p className="text-3xl font-bold mt-2">
            ${summary.averageDiscountedPrice}
          </p>
        </div>

        <div className="bg-white p-4 rounded-xl shadow-sm">
          <h2 className="text-gray-500 text-sm">In Stock</h2>

          <p className="text-3xl font-bold mt-2 text-green-600">
            {summary.inStock}
          </p>
        </div>

        <div className="bg-white p-4 rounded-xl shadow-sm">
          <h2 className="text-gray-500 text-sm">Low Stock</h2>

          <p className="text-3xl font-bold mt-2 text-yellow-500">
            {summary.lowStock}
          </p>
        </div>

        <div className="bg-white p-4 rounded-xl shadow-sm">
          <h2 className="text-gray-500 text-sm">Out Of Stock</h2>

          <p className="text-3xl font-bold mt-2 text-red-500">
            {summary.outOfStock}
          </p>
        </div>
      </div>

      {/* Search + Sort */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <input
          type="text"
          placeholder="Search by product title or category..."
          className="w-full p-3 border rounded-xl bg-white outline-none"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="p-3 border rounded-xl bg-white outline-none"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="">Sort By</option>

          <option value="title">Title</option>

          <option value="priceLow">Price: Low to High</option>

          <option value="priceHigh">Price: High to Low</option>

          <option value="discount">Discounted Price</option>
        </select>
      </div>

      {/* Product Table */}
      <div className="bg-white rounded-xl shadow-sm overflow-x-auto">
        <table className="w-full min-w-[900px]">
          <thead className="bg-gray-200 text-gray-700">
            <tr>
              <th className="p-4 text-left">Image</th>
              <th className="p-4 text-left">Title</th>
              <th className="p-4 text-left">Category</th>
              <th className="p-4 text-left">Price</th>
              <th className="p-4 text-left">Discounted</th>
              <th className="p-4 text-left">Quantity</th>
              <th className="p-4 text-left">Status</th>
            </tr>
          </thead>

          <tbody>
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product) => (
                <tr
                  key={product.id}
                  className="border-b hover:bg-gray-50 transition"
                >
                  <td className="p-4">
                    <img
                      src={product.thumbnail}
                      alt={product.title}
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                  </td>

                  <td className="p-4 font-medium">{product.title}</td>

                  <td className="p-4 capitalize">{product.category}</td>

                  <td className="p-4">${product.price}</td>

                  <td className="p-4 font-semibold">
                    ${product.discountedPrice}
                  </td>

                  <td className="p-4">{product.quantity}</td>

                  <td className="p-4">
                    <span
                      className={`px-3 py-1 rounded-full text-sm text-white
                      ${
                        product.status === "In Stock"
                          ? "bg-green-500"
                          : product.status === "Low Stock"
                            ? "bg-yellow-500"
                            : "bg-red-500"
                      }`}
                    >
                      {product.status}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="text-center p-10 text-gray-500">
                  No products found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="mt-6 text-center text-gray-500 text-sm">
        Built using ReactJS + Google Apps Script API
      </div>
    </div>
  );
}

export default Dashboard;
