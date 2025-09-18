import { Outlet , useLocation } from "react-router-dom";
import { useEffect, useState  } from "react";
import Header from "./Header";
import Sidebar from "./Sidebar";
import Loader from "../components/loader/Loader";

const MainLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [loading, setLoading] = useState(false);

  const location = useLocation();
useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 300); // simulate loading
    return () => clearTimeout(timer);
  }, [location.pathname]);
  return (
    <div className="min-h-screen flex flex-col">
      <Header sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

      <div className="flex flex-1">
        <Sidebar sidebarOpen={sidebarOpen} />
        <main className="flex-1 p-2 bg-gray-100">
                  {loading && <Loader />}

          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
