import React from "react";
import { useState } from "react";
import { logo, close, menu } from "../assets/inedximg";
import { navlink, navlink1 } from "../components/constants/index";

function Navbar() {
  const [active, setActive] = useState("Home");
  const [toggle, setToggle] = useState(false);
  const [dropDownDesktop, setDropDownDesktop] = useState(false);
  const [dropDownMobile, setDropDownMobile] = useState(false);

  const services = ["wev Development ", "App Development", "UI/UX Design "];

  const renderNavItem = (nav, isMobile = false) => {
    const isServices = nav.title === "Services";
    const dropdownstate = isMobile ? dropDownMobile : dropDownDesktop;
    const setDropdownstate = isMobile ? setDropDownMobile : setDropDownDesktop;
  };

  return (
    <li key={nav.title} className="relative mr-10">
      {!isServices ? (
        <a
          href={nav.link || "#"}
          className={`${
            active === nav.title ? "text-white" : "text-gray-400"
          } hover:text-white`}
          onClick={() => {
            setActive(nav.title);
            if (isMobile) setToggle(false);
          }}
        >
          {nav.title}
        </a>
      ) : (
        <div
          className="cursor-pointer"
          onMouseEnter={() => !isMobile && setDropdownstate(true)}
          onMouseLeave={() => !isMobile && setDropdownstate(false)}
        >
          <span
            className={`${
              active === nav.title ? "text-white " : "text-gray-400"
            } hover:text-white flex itmes-center gap-1`}
          >
            {nav.title}
            {""}
            <span className="text-sm"> {dropdownstate ? "<" : "> "}</span>
          </span>
          {dropdownstate && (
            <ul
              className={`absolute ${
                isMobile ? "top-10" : "top-full"
              }   left-0 bg-gray-800 rounded-md p-4 flex flex-col space-y-2 z-50 shadow-lg transition-all duration-300`}
            >
              {services.map((services) => {
                <li
                  key={services}
                  className="hover:text-white text-gray-300 cursor-pointer"
                  onClick={() => {
                    setActive(services);
                    if (isMobile) {
                      setToggle(false);
                      setDropdownstate(false);
                    }
                  }}
                >
                  {services}
                </li>;
              })}
            </ul>
          )}
        </div>
      )}
    </li>
  );
  return (
    <nav className="relative z-50 w-full py-6 flex justify-between items-center bg-gray-900 px-4 sm:px-10">
      <img src={logo} alt="logo" className="w-{124px} h-{32px}" />
      {/* desktop  */}
      <ul className="hidden sm:flex list-none justify-end flex-1 items-center">
        {navlink.map((nav) => renderNavItem(nav))}
      </ul>

      {/* mobile  */}

      <div className="sm:hidden flex flex-1 justify-end items-center">
        <img
          src={toggle ? close : menu}
          alt="menu"
          className="w-6 h-6 cursor-pointer "
          onClick={() => setToggle(!toggle)}
        />
        {toggle && (
          <div className="p-6 bg-gray-800 absolute top-20 right-0 mx-4 my-2 min-w-[1400px] rounded-xl z-50 shadow-lg">
            <ul className="list-none flex flex-col space-y-4 ">
              {navlink1.map(() => renderNavItem(nav, true))}
            </ul>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
