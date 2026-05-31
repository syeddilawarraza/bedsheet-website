import { Link } from "react-router-dom";
import { useState } from "react";
const MyNavbar = () => {
  const [open,setOpen]=useState(false)
  return (
    <nav className="fixed top-0 left-0 w-full bg-white shadow z-50">
      <div className="flex justify-between items-center px-6 md:px-10 py-4">
        {/* Logo */}
        <h1 className="text-xl font-bold">MJSTextile</h1>

        {/* Links */}
        <div className="hidden md:flex gap-6 font-medium">
          <Link to="/" className="hover:text-gray-600">
            Home
          </Link>

          <Link to="/products" className="hover:text-gray-600">
            Products
          </Link>
          <Link to="/about" className="hover:text-gray-600">
            About
          </Link>
          <Link to="/contact" className="hover:text-gray-600">
            Contact
          </Link>
        </div>
                <button
          className="md:hidden text-2xl"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden flex flex-col gap-4 px-6 pb-4">

          <Link onClick={() => setOpen(false)} to="/">Home</Link>
          <Link onClick={() => setOpen(false)} to="/products">Products</Link>
          <Link onClick={() => setOpen(false)} to="/about">About</Link>
          <Link onClick={() => setOpen(false)} to="/contact">Contact</Link>

        </div>
           )}
    </nav>
  );
};

export default MyNavbar;
