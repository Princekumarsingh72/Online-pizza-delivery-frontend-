import React, { useEffect, useState } from "react";
import { deletePizzaHandler, getPizzaBySeller } from "../../services/pizza";
import toast from "react-hot-toast";
import {
  DeleteOutlined,
  EditOutlined,
  EllipsisOutlined,
  PlusOutlined,
} from "@ant-design/icons";
import AddProduct from "./AddProduct";
import { Button, Dropdown } from "antd";
import Loader from "../../common/components/Loader";

const MembersTable = () => {
  const [pizzas, setPizzas] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState({
    iEdit: false,
    isAdd: false,
  });
  const [loading, setLoading] = useState(false);
  const fetchPizzaData = async () => {
    setLoading(true);
    const response = await getPizzaBySeller();
    if (response?.success) {
      setPizzas(response.data);
    } else {
      setLoading(false);
      setPizzas([]);
    }
    setLoading(false);
  };
  useEffect(() => {

    fetchPizzaData();
  }, []);

  const items = [
    {
      key: "edit",
      label: "Edit",
      icon: <EditOutlined />,
    },
    {
      key: "delete",
      label: "Delete",
      icon: <DeleteOutlined />,
    },
  ];

  const onMenuClick = async (e, id) => {
    if (e.key === "edit") {
      console.log("Edit clicked");
    } else if (e.key === "delete") {
      const response = await deletePizzaHandler(id);
      if(response?.success){
        fetchPizzaData();
      }else{
        toast.error("Somthing Went Wrong!");
      }
    }
  };

  return (
    <div className="w-full relative overflow-x-auto">
      <div className="my-2">
        <Button
          type="dashed"
          onClick={() => setIsModalOpen({ ...isModalOpen, isAdd: true })}
          icon={<PlusOutlined />}
        >
          Add Product
        </Button>
      </div>
      {pizzas?.length > 0 ? (
        <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400 shadow-md sm:rounded-lg">
          <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
            <tr>
              <th scope="col" className="px-6 py-3">
                Name
              </th>
              <th scope="col" className="px-6 py-3">
                Description
              </th>
              <th scope="col" className="px-6 py-3">
                Size
              </th>
              <th scope="col" className="px-6 py-3">
                Price
              </th>
              <th scope="col" className="px-6 py-3">
                Is_Available
              </th>
              <th scope="col" className="px-6 py-3">
                Is_Vegetarian
              </th>
              <th scope="col" className="px-6 py-3">
                Edit
              </th>
            </tr>
          </thead>
          <tbody>
            {pizzas?.map((pizza, index) => (
              <tr
                key={index}
                className="bg-white border-b dark:bg-gray-800 dark:border-gray-700"
              >
                <td className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                  {pizza?.name}
                </td>
                <td className="px-6 py-4">{pizza?.description}</td>
                <td className="px-6 py-4">
                  {pizza?.size && pizza?.size?.join(", ")}{" "}
                </td>
                <td className="px-6 py-4">{pizza?.price}</td>

                <td className="px-6 py-4">
                  <label className="inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={pizza?.isAvailable}
                      onChange={() => handleAvailabilityChange(pizza.id)}
                      className="form-checkbox"
                    />
                  </label>
                </td>

                <td className="px-6 py-4">
                  {pizza?.isVegetarian ? "Yes" : "No"}
                </td>
                <td className="w-fit">
                  <Dropdown.Button
                    menu={{
                      items,
                      onClick: (e) => onMenuClick(e, pizza.id),
                    }}
                    className="custom-dropdown-button"
                    icon={<EllipsisOutlined />}
                  >
                    Action
                  </Dropdown.Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <div className="text-center mt-10">
          <p>No data available</p>
        </div>
      )}
      {isModalOpen?.isAdd && (
        <AddProduct isModalOpen={isModalOpen} setIsModalOpen={setIsModalOpen} />
      )}

      {
        loading && <Loader />
      }
    </div>
  );
};

export default MembersTable;
