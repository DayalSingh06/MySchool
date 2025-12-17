import { useEffect, useRef, useState } from "react";
import {
  SearchIcon,
  CalendarIcon,
  PlusIcon,
  SunIcon,
  MoonIcon,
  BellIcon,
  ChartBarIcon,
  ChatIcon,
  InvoiceIcon,
  MaximizeIcon,
  SchoolIcon,
  UserGroupsIcon,
  UsersIcon,
  SettingsIcon,
  UserCircleIcon,
  LoginIcon,
} from "./SvgIcons";

import Darklogo from "../../assets/DarkNavlogo.svg";
import Lightlogo from "../../assets/LightNavlogo.svg";
import indiaFlag from "../../assets/In.svg";
import usaFlag from "../../assets/Us.svg";
import ukFlag from "../../assets/Uk.svg";
import Profile from "../../assets/myProfile.jpg";

import "../../styles/Navbar.css";

// ---------------- Constants ----------------
const YEARS = ["2024 / 2025", "2023 / 2024", "2022 / 2023", "2021 / 2022"];
const FLAGS = [
  { code: "IN", name: "IN English", icon: indiaFlag },
  { code: "US", name: "US English", icon: usaFlag },
  { code: "UK", name: "UK English", icon: ukFlag },
];

// ---------------- Component ----------------
const Navbar = () => {
  // State
  const [year, setYear] = useState("2024 / 2025");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [selectedFlag, setSelectedFlag] = useState(FLAGS[0]);
  const [isDark, setIsDark] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  // Refs
  const containerRef = useRef(null);
  const buttonRef = useRef(null);
  const popupRef = useRef(null);
  const profileRef = useRef(null);

  // Handlers
  const toggleDropdown = () => setDropdownOpen((prev) => !prev);

  const selectYear = (selectedYear) => {
    setYear(selectedYear);
    setDropdownOpen(false);
  };

  // Effects
  useEffect(() => {
    const handleClickOutside = (e) => {
      const clickedOnButton =
        buttonRef.current && buttonRef.current.contains(e.target);

      const clickedOnPopup =
        popupRef.current && popupRef.current.contains(e.target);

      // agar na button pe click hai, na popup pe
      if (!clickedOnButton && !clickedOnPopup) {
        setOpenDropdown(null);
        setAddOpen(false);
      }
    };

    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  useEffect(() => {
    if (isDark) {
      document.body.classList.add("dark");
    } else {
      document.body.classList.remove("dark");
    }
  }, [isDark]);

  // Render
  return (
    <>
      <nav className="Navbar h-16 w-full flex items-center px-4 justify-between flex-wrap">
        <div className="flex items-center space-x-5 flex-1 min-w-0">
          {isDark ? (
            <img
              src={Lightlogo}
              alt="Logo"
              className="h-14 w-35 cursor-pointer"
            />
          ) : (
            <img
              src={Darklogo}
              alt="Logo"
              className="h-14 w-35 cursor-pointer"
            />
          )}

          <div className="relative w-80 max-w-xs md:max-w-sm lg:max-w-md">
            <input
              type="text"
              placeholder="Search"
              className="dark-surface pl-3 pr-10 py-2 rounded-md focus:outline-none w-full h-12 search"
            />

            <span className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-gray-800 SearchButton">
              <SearchIcon />
            </span>
          </div>
        </div>

        <div className="RightIcons flex items-center gap-2 flex-s">
          <div ref={containerRef} className="relative DropList">
            <button
              onClick={(e) => {
                e.stopPropagation();
                toggleDropdown();
                setOpenDropdown(
                  openDropdown === "academic" ? null : "academic"
                );
              }}
              className={`dark-surface inline-flex justify-center items-center w-58 py-2.5 rounded-md focus:outline-none cursor-pointer Academic ${
                dropdownOpen ? "bg-gray-200" : "bg-white hover:bg-gray-100"
              }`}
            >
              <span className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-800 AfterDark">
                <CalendarIcon />
              </span>
              <span className="pl-6">Academic Year : {year}</span>
            </button>

            {openDropdown === "academic" && (
              <div className="absolute mt-3.5 w-58 bg-white rounded-md shadow-md Academic">
                {YEARS.filter((y) => y !== year).map((y) => (
                  <button
                    key={y}
                    onClick={() => selectYear(y)}
                    className="w-full text-center py-3 cursor-pointer rounded-md hover:bg-gray-100 list"
                  >
                    Academic Year : {y}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Flag Button */}
          <div ref={containerRef} className="dark-surface relative DropList">
            <button
              onClick={(e) => {
                e.stopPropagation();
                setOpenDropdown(openDropdown === "flag" ? null : "flag");
              }}
              className="dark-surface inline-flex justify-center cursor-pointer items-center w-11 h-11 py-2 rounded-md bg-white hover:bg-gray-100 transition-colors focus:outline-none borders"
            >
              <div className="flex items-center">
                <img
                  src={selectedFlag.icon}
                  alt={selectedFlag.name}
                  className="h-5 w-6 rounded-xl"
                />
              </div>
            </button>
            {openDropdown === "flag" && (
              <div className="absolute Academic right-0 mt-3 w-50 bg-white rounded-xl shadow-md">
                {FLAGS.map((flag) => (
                  <button
                    key={flag.code}
                    onClick={() => {
                      setSelectedFlag(flag);
                      setFlagOpen(false);
                    }}
                    className="flex items-center gap-2 w-full px-3 py-2 rounded-md hover:bg-gray-100 cursor-pointer list"
                  >
                    <img src={flag.icon} className="h-6 w-6 rounded-xl" />
                    <span className="text-sm">{flag.name}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div ref={containerRef} className="relative DropList">
            <button
              onClick={(e) => {
                e.stopPropagation();
                setOpenDropdown(openDropdown === "plus" ? null : "plus");
              }}
              className="dark-surface inline-flex justify-center cursor-pointer items-center w-11 h-11 py-2 rounded-md bg-white hover:bg-gray-100 transition-colors focus:outline-none AfterDark borders"
            >
              <PlusIcon />
            </button>
            {openDropdown === "plus" && (
              <div className="absolute right-0 mt-3 w-85 rounded-md shadow-md border border-gray-200 popUp">
                {/* Header */}
                <div className="px-4 pt-4">
                  <h5 className="text-base font-medium text-gray-900 AddNew">
                    Add New
                  </h5>
                </div>

                {/* Divider */}
                <div className="border-b border-gray-200 w-full mt-4"></div>

                {/* Body (future content) */}
                <div className="px-4 py-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-blue-50 rounded-lg p-4 flex flex-col items-center cursor-pointer">
                      <a className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center mb-2">
                        <SchoolIcon />
                      </a>
                      Students
                    </div>

                    <div className="bg-green-50 rounded-lg p-4 flex flex-col items-center cursor-pointer">
                      <a className="w-12 h-12 rounded-full bg-green-600 text-white flex items-center justify-center mb-2">
                        <UsersIcon />
                      </a>
                      Teachers
                    </div>

                    <div className="bg-yellow-50 rounded-lg p-4 flex flex-col items-center cursor-pointer">
                      <a className="w-12 h-12 rounded-full bg-yellow-500 text-white flex items-center justify-center mb-2">
                        <UserGroupsIcon />
                      </a>
                      Staffs
                    </div>

                    <div className="bg-blue-100 rounded-lg p-4 flex flex-col items-center cursor-pointer">
                      <a className="w-12 h-12 rounded-full bg-blue-700 text-white flex items-center justify-center mb-2">
                        <InvoiceIcon />
                      </a>
                      Invoice
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="relative DropList">
            <button
              onClick={() => setIsDark((prev) => !prev)}
              className="dark-surface inline-flex justify-center items-center cursor-pointer w-11 h-11 rounded-md bg-white hover:bg-gray-100 transition-colors focus:outline-none borders AfterDark"
            >
              {isDark ? <SunIcon /> : <MoonIcon />}
            </button>
          </div>

          <div className="relative DropList">
            <button className="AfterDark dark-surface inline-flex justify-center  cursor-pointer items-center w-11 h-11 py-2 rounded-md bg-white hover:bg-gray-100 transition-colors focus:outline-none borders">
              <BellIcon />
            </button>
          </div>

          <div className="relative DropList">
            <button className="AfterDark dark-surface inline-flex justify-center  cursor-pointer items-center w-11 h-11 py-2 rounded-md bg-white hover:bg-gray-100 transition-colors focus:outline-none borders">
              <ChatIcon />
            </button>
          </div>

          <div className="relative DropList">
            <button className="AfterDark dark-surface inline-flex justify-center  cursor-pointer items-center w-11 h-11 py-2 rounded-md bg-white hover:bg-gray-100 transition-colors focus:outline-none borders">
              <ChartBarIcon />
            </button>
          </div>

          <div className="relative DropList">
            <button className="AfterDark dark-surface inline-flex justify-center  cursor-pointer items-center w-11 h-11 py-2 rounded-md bg-white hover:bg-gray-100 transition-colors focus:outline-none borders">
              <MaximizeIcon />
            </button>
          </div>

          <div className="relative" ref={profileRef}>
            {/* Profile Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                setOpenDropdown(openDropdown === "profile" ? null : "profile");
                setOpenProfile((prev) => !prev);
              }}
              className="dark-surface justify-center mr-3 cursor-pointer items-center w-9 h-9 ml-1 rounded-md"
            >
              <img
                src={Profile}
                alt="myProfile"
                className="object-cover rounded-md"
              />
            </button>

            {/* Popup Dropdown */}
            {openDropdown === "profile" && (
              <div className="absolute right-0 mt-3.5 w-60 rounded-md bg-white shadow-xl dark-surface AfterDark borders">
                {/* Top Profile Info */}
                <div className="flex items-center gap-3 px-4 py-3 borders">
                  <img
                    src={Profile}
                    className="w-9 h-9 rounded-full object-cover"
                  />
                  <div>
                    <div className="profile-header">
                      <h4 className="profile-name">Dayal Singh</h4>
                      <p className="profile-role">Administrator</p>
                    </div>
                  </div>
                </div>

                {/* Menu Items */}
                <ul className="relative border-b borders">
                  <li className="flex px-4 py-3 text-sm cursor-pointer rounded-md hover:bg-gray-100 list">
                    <button className="flex">
                      <UserCircleIcon />
                    </button>
                    <span className="ml-1">My Profile</span>
                  </li>
                  <li className="flex px-4 py-3 text-sm cursor-pointer rounded-md hover:bg-gray-100 list">
                    <button className="flex">
                      <SettingsIcon />
                    </button>
                    <span className="ml-1">Settings</span>
                  </li>
                </ul>
                <ul>
                  <li className="flex px-4 py-3 text-sm cursor-pointer rounded-md text-red-500 hover:bg-gray-100 list">
                    <button className="flex">
                      <LoginIcon />
                    </button>
                    <span className="ml-1">Logout</span>
                  </li>
                </ul>
              </div>
            )}
          </div>
        </div>
      </nav>

      <div className="BottomBorder w-full"></div>
    </>
  );
};

export default Navbar;
