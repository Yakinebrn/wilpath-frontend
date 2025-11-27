import { Link } from "react-router-dom";
import { GiBearFace } from "react-icons/gi";
import { HiOutlineUser, HiOutlineShoppingBag, HiBars3 } from "react-icons/hi2";
import { useState } from "react";
import { IoMdClose } from "react-icons/io";
import SearchBar from "./SearchBar";
import CartDrawer from "../Layout/CartDrawer";

const Navbar = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [navDrawerOpen, setNavDrawerOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const toggleNavDrawer = () => setNavDrawerOpen(!navDrawerOpen);
  const toggleCartDrawer = () => setDrawerOpen(!drawerOpen);

  return (
    <>
      <nav className="container mx-auto flex items-center justify-between py-4 px-6">
        <div>
          <Link
            to="/"
            className="flex items-center space-x-1 text-1xl font-medium group"
          >
            <GiBearFace className="text-black text-xl transition-colors duration-300 group-hover:text-[#242826]" />
            <span className="text-black text-xl font-goth tracking-wide uppercase transition-colors duration-300 group-hover:text-[#242826]">
              wildpath
            </span>
          </Link>
        </div>

        <div className="hidden md:flex space-x-6">
          <Link
            to="/collections/all"
            className="text-black font-medium uppercase hover:text-[#242826]"
          >
            men
          </Link>
          <Link
            to="#"
            className="text-black font-medium uppercase hover:text-[#242826]"
          >
            women
          </Link>
          <Link
            to="#"
            className="text-black font-medium uppercase hover:text-[#242826]"
          >
            footwear
          </Link>
          <Link
            to="#"
            className="text-black font-medium uppercase hover:text-[#242826]"
          >
            equipment
          </Link>
        </div>

        {/* right icons */}

        <div className="flex items-center space-x-4">
          <Link
            to="/admin"
            className="block bg-black px-2 rounded text-sm text-white"
          >
            Admin
          </Link>

          <div className="overflow-hidden">
            <SearchBar />
          </div>

          <button onClick={toggleNavDrawer} className="md:hidden">
            <HiBars3 className="h-6 w-6 text-black cursor-pointer" />
          </button>

          <button
            onClick={toggleCartDrawer}
            className="relative hover:text-[#242826]"
          >
            <HiOutlineShoppingBag className="h-6 w-6 text-black cursor-pointer" />
            <span className="absolute -top-1 bg-[#76787d] text-black text-xs rounded-full px-2 py-0.5">
              2
            </span>
          </button>

          {isLoggedIn ? (
            <Link
              to="/profile"
              className="px-3 py-1 bg-black text-white text-sm rounded hover:bg-[#242826]"
            >
              <HiOutlineUser className="h-6 w-6 inline" />
            </Link>
          ) : (
            <Link
              to="/login"
              className="px-3 py-1 bg-black text-white text-sm rounded hover:bg-[#242826]"
            >
              Sign In
            </Link>
          )}
        </div>
      </nav>

      <CartDrawer drawerOpen={drawerOpen} toggleCartDrawer={toggleCartDrawer} />
      {/* small devices */}
      <div
        className={`fixed top-0 left-0 w-3/4 sm:w-1/2 md:w-1/3 h-full bg-white shadow-lg transform transition-transform duration-300 z-50 ${
          navDrawerOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex justify-end p-4">
          <button onClick={toggleNavDrawer}>
            <IoMdClose className="h-6 w-6 text-black cursor-pointer" />
          </button>
        </div>
        <div className="p-4">
          <h2 className="text-3xl font-bold mb-4">MENU</h2>
          <nav className="space-y-4">
            <Link
              to="#"
              onClick={toggleNavDrawer}
              className="block text-sm text-black hover:text-[#242826]"
            >
              WOMEN
            </Link>
            <Link
              to="#"
              onClick={toggleNavDrawer}
              className="block text-sm text-black hover:text-[#242826]"
            >
              MEN
            </Link>
            <Link
              to="#"
              onClick={toggleNavDrawer}
              className="block text-sm text-black hover:text-[#242826]"
            >
              FOOTWEAR
            </Link>
            <Link
              to="#"
              onClick={toggleNavDrawer}
              className="block text-sm text-black hover:text-[#242826]"
            >
              EQUIPMENT
            </Link>

            {isLoggedIn ? (
              <Link
                to="/profile"
                onClick={toggleNavDrawer}
                className="block text-sm text-black hover:text-[#242826]"
              >
                Profile
              </Link>
            ) : (
              <Link
                to="/login"
                onClick={toggleNavDrawer}
                className="block px-3 py-1 bg-black text-white text-sm rounded hover:bg-gray-800"
              >
                Sign In
              </Link>
            )}
          </nav>
        </div>
      </div>
    </>
  );
};

export default Navbar;
