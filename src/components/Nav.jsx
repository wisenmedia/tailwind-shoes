import { useState } from "react";
import NikeLogo from "../assets/NikeLogo.svg?react";
import { RxHamburgerMenu } from "react-icons/rx";
import { TbShoppingBag } from "react-icons/tb";

function Nav() {
  const [isMobileMenuShown, setIsMobileMenuShown] = useState(false);
  const ROUTES = ["Home", "About", "Services", "Pricing", "Contacts"];
  return (
    <nav className="flex flex-wrap justify-between items-center">
      <a href="#">
        {/*logo */}
        <NikeLogo className="h-20 w-20" />
      </a>

      {/*Hamburger menu */}
      <button
        onClick={() => setIsMobileMenuShown(!isMobileMenuShown)}
        className="lg:hidden hover:bg-gray-100 p-2 focus:ring-2 focus:ring-gray-200 rounded-lg"
      >
        <RxHamburgerMenu size={25} />
      </button>

      {/*List menu*/}
      <div className={` ${!isMobileMenuShown && "hidden"} w-full lg:w-auto`}>
        <ul className="lg:spacex-8 flex flex-col border lg:flex-row lg:border-none border-gray-100 lg:bg-transparent bg-gray-50 p-4 text-lg rounded-lg">
          {ROUTES.map((route, i) => {
            return (
              <li
                className={` cursor-pointer px-3 py-2 ${i == 0 ? "bg-blue-500 lg:bg-transparent text-white lg:text-blue-500" : "hover:bg-gray-100"}`}
                key={route}
              >
                {route}
              </li>
            );
          })}
        </ul>
      </div>
      <div className="fixed bottom-4 left-4 lg:static">
        <div className=" flex-center h-12 w-12 rounded-full bg-white shadow-md">
          {/*Cart button */}
          <TbShoppingBag />
        </div>
      </div>
    </nav>
  );
}

export default Nav;
