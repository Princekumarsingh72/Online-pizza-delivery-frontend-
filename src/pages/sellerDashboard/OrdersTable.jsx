import React, { useEffect, useState } from "react";
import { getOrders } from "../../services/orderNow";
import {
  DeleteOutlined,
  EditOutlined,
  EllipsisOutlined,
} from "@ant-design/icons";
import { Dropdown } from "antd";
import Loader from "../../common/components/Loader";

const OrdersTable = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const baseUrl = import.meta.env.VITE_DASHBOARD_BASE_URL;

  useEffect(() => {
    const fetchOrdersData = async () => {
      setLoading(true);
      const response = await getOrders();
      console.log(response)
      if (response?.success) {
        setOrders(response.data);
      } else {
        setOrders([]);
      }
      setLoading(false);
    };

    fetchOrdersData();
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

  const onMenuClick = (e) => {
    if (e.key === "edit") {
      console.log("Edit clicked");
    } else if (e.key === "delete") {
      console.log("Delete clicked");
    }
  };

  return (
    <div className="w-full relative overflow-x-auto">
      {loading ? (
        <Loader />
      ) : orders?.length > 0 ? (
        <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400 shadow-md sm:rounded-lg">
          <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
            <tr>
              <th scope="col" className="px-6 py-3">
                Image
              </th>
              <th scope="col" className="px-6 py-3">
                Name
              </th>
              <th scope="col" className="px-6 py-3">
                Description
              </th>
              <th scope="col" className="px-6 py-3">
                Quantity
              </th>
              <th scope="col" className="px-6 py-3">
                Price
              </th>
              <th scope="col" className="px-6 py-3">
                Created At
              </th>
              <th scope="col" className="px-6 py-3">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order, index) => (
              <tr
                key={index}
                className="bg-white border-b dark:bg-gray-800 dark:border-gray-700"
              >
                <td className="px-6 py-4">
                  <img
                    src={baseUrl + order?.pizza?.imageUrl}
                    alt={order?.pizza?.name}
                    className="w-12 h-12 object-cover rounded-full"
                  />
                </td>
                <td className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                  {order?.pizza?.name}
                </td>
                <td className="px-6 py-4">{order?.pizza?.description}</td>
                <td className="px-6 py-4">{order?.quantity}</td>
                <td className="px-6 py-4">{order?.price}</td>
                <td className="px-6 py-4">
                  {new Date(order?.createdAt).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })}
                </td>
                <td className="w-fit">
                  <Dropdown.Button
                    menu={{ items, onClick: onMenuClick }}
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
    </div>
  );
};

export default OrdersTable;
