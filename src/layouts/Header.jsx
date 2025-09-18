import { Bars3Icon, Cog6ToothIcon } from "@heroicons/react/24/outline";

const Header = ({ sidebarOpen, setSidebarOpen }) => {
  return (
    <header className="h-16 bg-white shadow flex items-center justify-between px-4">
      {/* Left: Sidebar Toggle */}
      <div className="flex items-center">
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="text-gray-800 p-1 rounded hover:bg-gray-200"
        >
          <Bars3Icon className="w-6 h-6" />
        </button>
      </div>

      {/* Right: Profile */}
      <div className="flex items-center space-x-4">
        <span className="hidden sm:block text-gray-700 font-medium">Nasruddin</span>
        <button className="p-1 rounded-full hover:bg-gray-200 ">
          <Cog6ToothIcon className="w-6 h-6 text-gray-700 hover: cursor-pointer" />
        </button>
        <img
          src="https://media.licdn.com/dms/image/v2/D4D03AQFJ9aH-8V9f0A/profile-displayphoto-scale_100_100/B4DZfkWktTHMAc-/0/1751882814015?e=1761177600&v=beta&t=mQo1HJQM8326_7iHTvDI644Xma_P9s9BM_t3A8bIngQ"
          alt="Profile"
          className="w-10 h-10 rounded-full border border-gray-300 hover: cursor-pointer"
        />
      </div>
    </header>
  );
};

export default Header;
