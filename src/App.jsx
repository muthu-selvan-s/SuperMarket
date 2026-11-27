
import { useState, useEffect } from "react";
import {
  Package,
  ShoppingCart,
  IndianRupee,
  Users,
} from "lucide-react";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import StatCard from "./components/StatCard";
import ProductCard from "./components/ProductCard";
import RecentOrders from "./components/RecentOrders";

import { products } from "./data/products.js";

function App() {
  // Sidebar navigation
  const [activePage, setActivePage] = useState("Dashboard");

  // Mobile sidebar
  const [mobileOpen, setMobileOpen] = useState(false);

  // Search input
  const [search, setSearch] = useState("");

  // Filtered products
  const [filteredProducts, setFilteredProducts] = useState(products);

  // XSS demonstration input
  const [xssInput, setXssInput] = useState(
    "<script>alert('XSS')</script>"
  );

  // Filter products whenever search changes
  useEffect(() => {
    const results = products.filter((product) =>
      product.name.toLowerCase().includes(search.toLowerCase())
    );

    setFilteredProducts(results);
  }, [search]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar */}
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

      {/* Main Layout */}
      <div className="min-h-screen md:ml-64">
        {/* Navbar */}
        <Navbar
          search={search}
          setSearch={setSearch}
          setMobileOpen={setMobileOpen}
        />

        {/* Main Content */}
        <main className="p-4 md:p-6 lg:p-8">

          {/* Dashboard Page */}
          {activePage === "Dashboard" && (
            <>
              {/* Page Heading */}
              <div className="mb-6">
                <h1 className="text-2xl font-bold text-gray-900">
                  Dashboard Overview
                </h1>

                <p className="mt-1 text-gray-500">
                  Welcome back! Here's what's happening in your supermarket.
                </p>
              </div>

              {/* Statistics Cards */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <StatCard
                  title="Total Products"
                  value="248"
                  change="+12 this month"
                  icon={Package}
                  color="bg-green-100 text-green-600"
                />

                <StatCard
                  title="Total Orders"
                  value="156"
                  change="+8.2% from last month"
                  icon={ShoppingCart}
                  color="bg-blue-100 text-blue-600"
                />

                <StatCard
                  title="Total Revenue"
                  value="₹45,680"
                  change="+12.5% from last month"
                  icon={IndianRupee}
                  color="bg-yellow-100 text-yellow-600"
                />

                <StatCard
                  title="Customers"
                  value="89"
                  change="+6 new customers"
                  icon={Users}
                  color="bg-purple-100 text-purple-600"
                />
              </div>

              {/* Products Section */}
              <section className="mt-8">
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="text-xl font-bold text-gray-900">
                      Products
                    </h2>

                    <p className="mt-1 text-sm text-gray-500">
                      Browse supermarket products
                    </p>
                  </div>
                </div>

                {/* Product Cards */}
                {filteredProducts.length > 0 ? (
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {filteredProducts.slice(0, 4).map((product) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="rounded-xl border bg-white p-10 text-center">
                    <p className="text-gray-500">
                      No products found.
                    </p>
                  </div>
                )}
              </section>

              {/* Recent Orders */}
              <section className="mt-8">
                <RecentOrders />
              </section>

              {/* JSX Auto-Escaping / XSS Demonstration */}
              <section className="mt-8 rounded-xl border bg-white p-6 shadow-sm">
                <h2 className="text-xl font-bold text-gray-900">
                  JSX Auto-Escaping Demo
                </h2>

                <p className="mt-2 text-sm text-gray-500">
                  React automatically escapes HTML when rendering dynamic values.
                </p>

                {/* Input */}
                <input
                  type="text"
                  value={xssInput}
                  onChange={(e) => setXssInput(e.target.value)}
                  className="mt-4 w-full rounded-lg border border-gray-200 p-3 outline-none focus:border-green-500"
                  placeholder="Enter HTML or text"
                />

                {/* Output */}
                <div className="mt-4 rounded-lg bg-gray-50 p-4">
                  <p className="mb-2 text-sm font-medium text-gray-500">
                    Rendered Output:
                  </p>

                  <div className="break-all text-gray-900">
                    {xssInput}
                  </div>
                </div>

                {/* Explanation */}
                <div className="mt-4 rounded-lg border border-green-200 bg-green-50 p-4">
                  <p className="text-sm font-medium text-green-800">
                    Security Note
                  </p>

                  <p className="mt-1 text-sm text-green-700">
                    React treats the entered content as text instead of
                    executing it as HTML or JavaScript. This helps prevent
                    XSS attacks when rendering untrusted strings.
                  </p>
                </div>
              </section>
            </>
          )}

          {/* Products Page */}
          {activePage === "Products" && (
            <section>
              <h1 className="mb-2 text-2xl font-bold text-gray-900">
                Products
              </h1>

              <p className="mb-6 text-gray-500">
                Manage and view all supermarket products.
              </p>

              {filteredProducts.length > 0 ? (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {filteredProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                    />
                  ))}
                </div>
              ) : (
                <div className="rounded-xl border bg-white p-10 text-center">
                  <p className="text-gray-500">
                    No products found.
                  </p>
                </div>
              )}
            </section>
          )}

          {/* Orders Page */}
          {activePage === "Orders" && (
            <section>
              <h1 className="mb-2 text-2xl font-bold text-gray-900">
                Orders
              </h1>

              <p className="mb-6 text-gray-500">
                View recent customer orders.
              </p>

              <RecentOrders />
            </section>
          )}

          {/* Customers Page */}
          {activePage === "Customers" && (
            <section className="rounded-xl border bg-white p-8">
              <h1 className="text-2xl font-bold text-gray-900">
                Customers
              </h1>

              <p className="mt-2 text-gray-500">
                Customer management section coming soon.
              </p>
            </section>
          )}

          {/* Settings Page */}
          {activePage === "Settings" && (
            <section className="rounded-xl border bg-white p-8">
              <h1 className="text-2xl font-bold text-gray-900">
                Settings
              </h1>

              <p className="mt-2 text-gray-500">
                Dashboard settings section coming soon.
              </p>
            </section>
          )}

        </main>
      </div>
    </div>
  );
}

export default App;
