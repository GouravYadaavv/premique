import React from 'react';
import { useState } from 'react';
import {Link} from "react-router-dom";
// import {ModeToggle} from './ModeToggle';
import CartDrawer from './CartDrawer';
import { User } from 'lucide-react';
import LogoutToggle from './LogoutToggle';
import { useSelector } from 'react-redux';

const Navbar = () => {

    const {isAuthenticated, user} = useSelector((state) => state.auth);
    

// sticky top-0 z-50
  return (
    <nav className="sticky top-0 z-50 flex justify-between items-center px-8 py-5 border-b bg-white dark:bg-zinc-900">
      <div className="flex gap-2 justify-center items-center}">
        {/* <ModeToggle></ModeToggle> */}
        <CartDrawer></CartDrawer>

        {isAuthenticated ? (
          <LogoutToggle user={user} />
        ) : (
          <Link to="/login" state={{ from: "/" }}>
            <User
              size={28}
              strokeWidth={1.3}
              className="text-gray-800 dark:text-white hover:scale-105 transition-all ease-in-out cursor-pointer"
            />
          </Link>
        )}
      </div>

      {/* <Link to={"/"} className="text-2xl font-bold">CodeStore</Link> */}

      <Link to={"/"} className="flex items-center">
        <img
          src="/logo.png"
          alt="CodeStore Logo"
          height={80}
          width={176}
          className=" h-20 md:h-23 w-auto object-contain"
        />
      </Link>

      <ul className="hidden sm:flex gap-2 text-2xl">
        <Link to={"/about"}>About</Link>
        <Link to={"/faq"}>Faqs</Link>
      </ul>
    </nav>
  );
}

export default Navbar
