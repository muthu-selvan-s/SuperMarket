import { Search, Bell, Menu } from "lucide-react";

function Navbar({ search, setSearch, setMobileOpen }) {
  return (
    <header className="flex h-16 items-center justify-between border-b bg-white px-4 md:px-6">

      {/* Mobile Menu */}
      <button
        onClick={() => setMobileOpen(true)}
        className="rounded-lg p-2 hover:bg-gray-100 md:hidden"
      >
        <Menu size={22} />
      </button>

      {/* Search */}
      <div className="relative w-full max-w-md">

        <Search
          size={18}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
        />

        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-lg border border-gray-200 bg-gray-50 py-2 pl-10 pr-4 outline-none focus:border-green-500"
        />

      </div>

      {/* Right side */}
      <div className="ml-4 flex items-center gap-4">

        <button className="relative rounded-full p-2 hover:bg-gray-100">
          <Bell size={20} />

          <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-red-500"></span>
        </button>

        <div className="flex items-center gap-2">

          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-green-100 font-semibold text-green-700">
            A
          </div>

          <div className="hidden sm:block">
            <p className="text-sm font-semibold">Admin</p>
            <p className="text-xs text-gray-500">Super Market</p>
          </div>

        </div>

      </div>

    </header>
  );
}

export default Navbar;