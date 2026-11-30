function Navbar({ setMenuOpen }) {
  return (
    <nav className="bg-white shadow p-4 flex items-center gap-4">
      <button
        onClick={() => setMenuOpen(true)}
        className="md:hidden text-2xl"
      >
        ☰
      </button>

      <h1 className="text-xl font-bold text-green-700">
        SuperMarket
      </h1>

      <div className="ml-auto">
        <p className="text-sm text-gray-500">Admin</p>
      </div>
    </nav>
  );
}

export default Navbar;