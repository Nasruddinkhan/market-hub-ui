import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import {
  HomeIcon,
  CubeIcon,
  ClipboardDocumentListIcon,
  DocumentTextIcon,
  ArrowRightIcon,
  ChevronDownIcon,
} from "@heroicons/react/24/outline";

const menuItems = [
  { name: "Dashboard", path: "/", icon: HomeIcon },
  {
    name: "E-commerce",
    icon: CubeIcon,
    dropdown: [
      { name: "Products", path: "/products", icon: ClipboardDocumentListIcon },
      { name: "Billing", path: "/billing", icon: DocumentTextIcon },
      {
        name: "Invoice",
        icon: DocumentTextIcon,
        dropdown: [
          { name: "Invoice List", path: "/invoice/list", icon: ClipboardDocumentListIcon },
          { name: "Create Invoice", path: "/invoice/create", icon: DocumentTextIcon },
        ],
      },
    ],
  },
  { name: "Kanban", path: "/kanban", icon: ClipboardDocumentListIcon },
  { name: "Login", path: "/login", icon: ArrowRightIcon },
];

const Sidebar = ({ sidebarOpen }) => {
  const location = useLocation();
  const [openDropdowns, setOpenDropdowns] = useState({});

  const toggleDropdown = (key) => {
    setOpenDropdowns((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const renderMenu = (items, parentKey = "") =>
    items.map((item, index) => {
      const key = parentKey ? `${parentKey}-${index}` : `${index}`;
      const isOpen = openDropdowns[key] || false;

      if (item.dropdown) {
        return (
          <li key={key} className="w-full relative">
            <div className="relative group w-full">
              {/* Dropdown Button */}
              <button
                type="button"
                onClick={() => toggleDropdown(key)}
                className={`flex items-center justify-between w-full p-2 rounded hover:bg-gray-700 transition-all duration-300 ${
                  !sidebarOpen ? "justify-center" : ""
                }`}
              >
                <div className="flex items-center">
                  <item.icon className="w-6 h-6" />
                  {sidebarOpen && <span className="ml-3">{item.name}</span>}
                </div>
                {sidebarOpen && (
                  <ChevronDownIcon
                    className={`w-4 h-4 transition-transform duration-300 ${
                      isOpen ? "rotate-180 transform" : ""
                    }`}
                  />
                )}
              </button>

              {/* Tooltip */}
              {!sidebarOpen && (
                <span className="absolute left-full top-1/2 -translate-y-1/2 ml-2 px-2 py-1 rounded bg-gray-900 text-white text-sm opacity-0 transition-opacity whitespace-nowrap z-50 pointer-events-none group-hover:opacity-100">
                  {item.name}
                </span>
              )}
            </div>

            {/* Nested Menu */}
            <ul
              className={`mt-2 space-y-1 transition-all duration-300 ease-in-out ${
                isOpen
                  ? "max-h-[1000px] opacity-100 scale-100 pointer-events-auto"
                  : "max-h-0 opacity-0 scale-95 pointer-events-none"
              } ${sidebarOpen ? "pl-6" : "pl-0 flex flex-col items-center"}`}
            >
              {renderMenu(item.dropdown, key)}
            </ul>
          </li>
        );
      }

      // Normal Link
      return (
        <li key={key} className="relative">
          <div className="relative group w-full">
            <Link
              to={item.path}
              className={`flex items-center p-2 rounded hover:bg-gray-700 transition-all duration-300 ${
                location.pathname === item.path ? "bg-gray-700" : ""
              } ${!sidebarOpen ? "justify-center" : ""}`}
            >
              <item.icon className="w-6 h-6" />
              {sidebarOpen && <span className="ml-3">{item.name}</span>}
            </Link>

            {/* Tooltip */}
            {!sidebarOpen && (
              <span className="absolute left-full top-1/2 -translate-y-1/2 ml-2 px-2 py-1 rounded bg-gray-900 text-white text-sm opacity-0 transition-opacity whitespace-nowrap z-50 pointer-events-none group-hover:opacity-100">
                {item.name}
              </span>
            )}
          </div>
        </li>
      );
    });

  return (
    <aside
      className={`bg-gray-800 text-white flex flex-col transition-all duration-500 ease-in-out ${
        sidebarOpen ? "w-64" : "w-16 items-center"
      }`}
    >
      <nav className="flex-1 mt-4 w-full">
        <ul className="space-y-2 font-medium w-full">{renderMenu(menuItems)}</ul>
      </nav>
    </aside>
  );
};

export default Sidebar;
