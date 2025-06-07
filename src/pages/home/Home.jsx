import React from "react";
import { useNavigate } from "react-router-dom";
import Crousel from "../../common/components/Crousel";
import Footer from "../footer/Footer"
const Home = () => {
  const navigate = useNavigate();
  return (
    <div className="w-full mx-auto flex flex-col gap-4 mt-14 ">
      <div className="w-full h-[250px]">
        <Crousel />
      </div>

      <div className="flex justify-around ">
        <div className="max-w-xs  bg-gray-400 border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
          <img
            className="rounded-t-lg h-50"
           
            height={200}
            src="https://images.dominos.co.in/nextgen-catalog/media/prod/Dominos/WebHomeProductV1/8abd61ff-024b-45fe-a221-6b72d601cb49_indi_paneer_side_full.webp?ver=V0.0.1"
            alt=""
          />
          <div className="p-5">
            <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
              Vage Pizza
            </h5>
            <button
              onClick={() => navigate("/pizza-categories/true")}
              className="inline-flex items-center px-3 py-2 text-sm font-medium text-center text-white bg-blue-700 rounded-lg hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
            >
              View All
            </button>
          </div>
        </div>

        <div className="max-w-xs bg-gray-400 border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
          <img
            className="rounded-t-lg"
            src="https://images.dominos.co.in/nextgen-catalog/media/prod/Dominos/WebHomeProductV1/8c1680fd-73fe-4b3e-a69b-60f44ae00369_FullSizeCheeseVolcanoChickenDelight.jpg?ver=V0.0.1"
            alt=""
          />

          <div className="p-5">
            <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
              Nonvage Pizza
            </h5>

            <button
              onClick={() => navigate("/pizza-categories/false")}
              className="inline-flex items-center px-3 py-2 text-sm font-medium text-center text-white bg-blue-700 rounded-lg hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
            >
              View All
            </button>
          </div>
        </div>
      </div>
<div><Footer/></div>
    </div>
  );
};

export default Home;
