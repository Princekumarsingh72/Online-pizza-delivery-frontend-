"use client";
import React, { useEffect, useState } from "react";
import MembersTable from "./MembersTable";
import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  XOutlined,
} from "@ant-design/icons";
import OrdersTable from "./OrdersTable";

const Sidebar = () => {
  const [isEcommerceOpen, setIsEcommerceOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [windowWidth, setWindowWidth] = useState(0);
  const [activeTab, setActiveTab] = useState("productTable");

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  useEffect(() => {
    if (windowWidth < 1024) {
      setIsSidebarOpen(false);
    } else {
      setIsSidebarOpen(true);
    }
  }, [windowWidth]);

  const toggleEcommerce = () => {
    setIsEcommerceOpen(!isEcommerceOpen);
  };

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const handleCloseSider = () => {
    setIsSidebarOpen(false);
  };

  const renderContent = () => {
    switch (activeTab) {
      case "productTable":
        return <MembersTable />;
      case "orders":
        return <OrdersTable />;
      default:
        return <h1>Dashboard Content</h1>;
    }
  };

  return (
    <div className="w-full relative">
      <div className="block md:block lg:hidden mt-20 ml-2">
        <span onClick={toggleSidebar} className="text-2xl cursor-pointer">
          <MenuUnfoldOutlined />
        </span>
      </div>
      <div className="w-full flex relative">
        <aside
          id="sidebar-multi-level-sidebar"
          className={`h-screen w-[250px] fixed md:fixed lg:static left-0 z-40 ${
            isSidebarOpen
              ? "left-0 top-0"
              : "left-[-300px] sm:left-[-300px] md:left-[-300px] lg:left-0"
          } transition-transform overflow-hidden transition-all duration-300 bg-gray-400 mt-0 md:mt-0 lg:mt-5 rounded-lg shadow-lg shadow-gray-300`}
          aria-label="Sidebar"
        >
          <div className="h-full px-3 p-4 overflow-y-auto bg-gray-50 dark:bg-gray-800">
            <div className="w-full flex md:flex lg:hidden items-center justify-between">
              <h2 className="text-xl font-semibold font-poppins">Pizza</h2>
              <div onClick={toggleSidebar} className="text-2xl cursor-pointer">
                <XOutlined color="red" />
              </div>
            </div>
            <ul className="space-y-2 font-medium mt-0 md:mt-10 lg:mt-0">
              <li>
                <button
                  onClick={() => setActiveTab("productTable")}
                  className={`w-full flex items-center p-2 text-gray-900 rounded-lg dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 group ${
                    activeTab === "productTable" ? "bg-gray-200" : ""
                  }`}
                >
                  <span className="ms-3">Dashboard</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveTab("orders")}
                  className={`w-full flex items-center p-2 text-gray-900 rounded-lg dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 group ${
                    activeTab === "orders" ? "bg-gray-200" : ""
                  }`}
                >
                  <span className="ms-3">Orders</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveTab("cart")}
                  className={`w-full flex items-center p-2 text-gray-900 rounded-lg dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 group ${
                    activeTab === "cart" ? "bg-gray-200" : ""
                  }`}
                >
                  <span className="ms-3">Cart</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveTab("profile")}
                  className={`w-full flex items-center p-2 text-gray-900 rounded-lg dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 group ${
                    activeTab === "profile" ? "bg-gray-200" : ""
                  }`}
                >
                  <span className="ms-3">Profile</span>
                </button>
              </li>
            </ul>
          </div>
        </aside>

        <div className="w-full p-2 mt-10">
          <div className="w-full p-0 md:p-0 lg:p-4 border-2 border-gray-200 border-dashed rounded-lg dark:border-gray-700">
            {renderContent()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
