import React, { useContext, useEffect, useRef, useState } from "react";
import "../styles/avatar.css";
import { UserContext } from "../context/userContext";
import { logOut } from "../services/user";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { LogoutOutlined } from "@ant-design/icons";
import { RiLogoutCircleRFill } from "react-icons/ri";
import { IoArrowForwardCircle } from "react-icons/io5";
import { FaHouseLaptop } from "react-icons/fa6";

const AvatarMenu = () => {
  const { user } = useContext(UserContext);
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef();
  const navigate = useNavigate();

  const avatarMenuHandler = () => {
    setIsOpen((prev) => !prev);
  };

  const handleClickOutside = (event) => {
    if (menuRef.current && !menuRef.current.contains(event.target)) {
      setIsOpen(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      document.addEventListener("click", handleClickOutside);
    } else {
      document.removeEventListener("click", handleClickOutside);
    }

    return () => document.removeEventListener("click", handleClickOutside);
  }, [isOpen]);

  const logoutHandler = async () => {
    const response = await logOut();
    if (response?.success) {
      localStorage.removeItem("token");
      navigate("/login");
      window.location.reload();
    } else {
      toast.error("Somthing went wrong!");
    }
  };

  return (
    <div className="relative">
      <div
        ref={menuRef}
        className="relative w-10 h-10 overflow-hidden bg-blue-200 rounded-full dark:bg-gray-600 flex items-center justify-center cursor-pointer"
        onClick={avatarMenuHandler}
      >
        <span className="inline-block font-bold font-poppins text-2xl">
          {user?.data?.user?.name.charAt(0)}
        </span>
      </div>

      {isOpen && (
        <div className="min-w-[150px] w-fit absolute top-full mt-2 right-0 rounded-lg rounded-tr-none z-[9999] p-2 glassmorphism-menu shadow-sm shadow-gray-800 flex flex-col gap-2 border border-white/20">
          <div className="flex flex-col gap-0 items-start">
            <span className="font-semibold">{user?.data?.user?.name}</span>
            <span className="text-sm">{user?.data?.user?.email}</span>
            {user?.data?.user?.role === "seller" && (
              <button
                type="button"
                class="w-full text-white bg-[#050708] hover:bg-[#050708]/90 focus:ring-4 focus:outline-none focus:ring-[#050708]/50 font-medium rounded-lg text-sm px-4 py-1.5 text-center inline-flex items-center dark:focus:ring-[#050708]/50 dark:hover:bg-[#050708]/30 me-2 mb-2 text-nowrap"
                onClick={() => navigate("/seller-dashboard")}
              >
                <IoArrowForwardCircle color="white" size={25} />
                <span className="ml-1">Goto Dashboard</span>
              </button>
            )}
            <button
              type="button"
              class="w-full text-white bg-[#050708] hover:bg-[#050708]/90 focus:ring-4 focus:outline-none focus:ring-[#050708]/50 font-medium rounded-lg text-sm px-4 py-1.5 text-center inline-flex items-center dark:focus:ring-[#050708]/50 dark:hover:bg-[#050708]/30 me-2 mb-2 text-nowrap"
              onClick={logoutHandler}
            >
              <RiLogoutCircleRFill color="white" size={25} />
              <span className="ml-1">Log Out</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AvatarMenu;
