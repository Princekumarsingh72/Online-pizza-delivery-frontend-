import React from "react";
import ContactUs from "../../components/ContactUs";

const Footer = () => {
    return (
        <div className="">
        <div className="flex  grid grid-cols-3 gap-4 bg-gray-500 dark:bg-gray-900">
            <div className="w-200px "><ContactUs /></div>
            <div className="flex flex-col  place-items-center gap-6">
                <h6 className="mb-2 text-2xl tracking-tight font-bold text-center text-gray-900 dark:text-white">Menu</h6>
                <p>Veg Pizza</p>
                <p>Chicken Pizaa</p>
                <p>Pizza Manali</p>
                <p>Burger Pizza</p>
            </div>
            <div className="flex flex-col  place-items-center gap-6">
                <h6 className="mb-2 text-2xl tracking-tight font-bold text-center text-gray-900 dark:text-white">Pizza Resturants</h6>
                <p>Resturent Near Me</p>
                <p>Pizza Near Me</p>
                <p>Food Delivery</p>
                <p>Order Online Piza</p>
            </div>
            </div>
            <div className="flex justify-center border-t-1 border-white-900 bg-gray-500 dark:bg-gray-900 mt-0.5">All Rights Reserved. Copyright © Prince Online pizza ordering system Ltd.</div>
        </div>
    )
}
export default Footer;