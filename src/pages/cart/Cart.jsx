import React, { useContext, useEffect, useState } from "react";
import CartPrice from "./CartPrice";
import { UserContext } from "../../context/userContext";
import { Button, Modal } from "antd";
import Label from "../../common/components/Label";
import { createOrder } from "../../services/orderNow";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { removeCart } from "../../services/addToCart";

const Cart = () => {
  const { user } = useContext(UserContext);
  const [cartItems, setCartItems] = useState(user?.cart || []);
  const baseUrl = import.meta.env.VITE_DASHBOARD_BASE_URL;
  const [addAddressModal, setAddAddressModal] = useState(false);
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setCartItems(user?.cart);
  }, [user?.cart]);

  const handleQuantityChange = (product_id, increment) => {
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.product_id === product_id
          ? {
              ...item,
              quantity: increment
                ? item.quantity + 1
                : item.quantity > 1
                ? item.quantity - 1
                : item.quantity,
            }
          : item
      )
    );
  };

  const handleProductOrder = async () => {
    const total = calculateTotal();
    const savings = calculateSavings();
    const tax = calculateTax();
    const finalTotal = total - savings + tax;
    if (!deliveryAddress) return toast.error("Address is required!");

    const body = {
      items: cartItems,
      totalAmount: finalTotal,
      deliveryAddress,
    };
    // console.log(body)
    // return
    const response = await createOrder(body);
    if (response?.success) {
      toast.success(response?.message);
      navigate("/");
      setAddAddressModal(false);
    } else {
      toast.error(response?.response?.data?.message || response?.message);
    }
  };

  const calculateTotal = () => {
    return cartItems.reduce(
      (acc, item) => acc + parseFloat(item?.pizza?.price) * item.quantity,
      0
    );
  };

  const calculateSavings = () => {
    return calculateTotal() * 0.1;
  };

  const calculateTax = () => {
    return calculateTotal() * 0.1;
  };

  const removeCartHandler = async (id) => {
    setLoading(true);
    const response = await removeCart({ product_id: id });
    if (response?.success) {
      toast.success(response?.message);
      location.reload();
    } else {
      setLoading(false);
      toast.error(response?.response?.data?.message || response?.message);
    }
    setLoading(false);
  };

  return (
    <div>
      <section className="bg-white py-8 antialiased dark:bg-gray-900 md:py-16">
        <div className="mx-auto max-w-screen-xl px-4 2xl:px-0">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white sm:text-2xl">
            Shopping Cart
          </h2>
          {cartItems?.length > 0 ? (
            <div className="w-full grid grid-cols-1 md:grid-cols-1 lg:grid-cols-2 gap-2">
              <div className="flex flex-col gap-2">
                {cartItems?.map((item) => (
                  <div
                    key={item?.product_id}
                    className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-gray-800 md:p-6"
                  >
                    <div className="space-y-4 md:flex md:items-center md:justify-between md:gap-6 md:space-y-0">
                      <a
                        href="#"
                        className="w-20 shrink-0 md:order-1 rounded-lg"
                      >
                        <img
                          className="h-20 w-20 rounded-lg"
                          src={baseUrl + item?.pizza?.imageUrl}
                          alt={item?.pizza?.name}
                        />
                      </a>

                      <div className="flex items-center justify-between md:order-3 md:justify-end">
                        <div className="flex items-center">
                          <button
                            type="button"
                            onClick={() =>
                              handleQuantityChange(item.product_id, false)
                            }
                            className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md border border-gray-300 bg-gray-100 hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-100 dark:border-gray-600 dark:bg-gray-700 dark:hover:bg-gray-600 dark:focus:ring-gray-700"
                          >
                            <span>-</span>
                          </button>

                          <input
                            type="text"
                            value={item.quantity}
                            readOnly
                            className="w-10 shrink-0 border-0 bg-transparent text-center text-sm font-medium text-gray-900 focus:outline-none focus:ring-0 dark:text-white"
                          />

                          <button
                            type="button"
                            onClick={() =>
                              handleQuantityChange(item.product_id, true)
                            }
                            className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md border border-gray-300 bg-gray-100 hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-100 dark:border-gray-600 dark:bg-gray-700 dark:hover:bg-gray-600 dark:focus:ring-gray-700"
                          >
                            <span>+</span>
                          </button>
                        </div>
                        <div className="text-end md:order-4 md:w-32">
                          <p className="text-base font-bold text-gray-900 dark:text-white">
                            ${parseFloat(item?.pizza?.price) * item.quantity}
                          </p>
                        </div>
                      </div>

                      <div className="w-full min-w-0 flex-1 space-y-4 md:order-2 md:max-w-md">
                        <a
                          href="#"
                          className="text-base font-medium text-gray-900 hover:underline dark:text-white"
                        >
                          {item?.pizza?.name}
                        </a>

                        <div className="flex items-center gap-4">
                          <button
                            type="button"
                            className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-gray-900 hover:underline dark:text-gray-400 dark:hover:text-white"
                          >
                            Add to Favorites
                          </button>

                          <button
                            type="button"
                            className="inline-flex items-center text-sm font-medium text-red-600 hover:underline dark:text-red-500"
                            onClick={() => removeCartHandler(item?.product_id)}
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <CartPrice
                total={calculateTotal()}
                savings={calculateSavings()}
                tax={calculateTax()}
                setAddAddressModal={setAddAddressModal}
              />
            </div>
          ) : (
            <h1 className="text-center text-lg font-semibold">No Cart</h1>
          )}
        </div>
      </section>
      {addAddressModal && (
        <Modal
          open={addAddressModal}
          footer={null}
          title={"Add Address To Delivery"}
          onCancel={() => setAddAddressModal(false)}
        >
          <div className="flex flex-col gap-1 items-start">
            <Label
              name="deliveryAddress"
              className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
              title="Delivery address"
            />
            <textarea
              name="deliveryAddress"
              id="deliveryAddress"
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
              placeholder="Enter your business address"
              required
              value={deliveryAddress}
              onChange={(e) => setDeliveryAddress(e.target.value)}
            />
          </div>
          <button
            type="button"
            class="w-full mt-4 text-white bg-[#050708] hover:bg-[#050708]/90 focus:ring-4 focus:outline-none focus:ring-[#050708]/50 font-medium rounded-lg text-sm px-4 py-1.5 text-center inline-flex items-center dark:focus:ring-[#050708]/50 dark:hover:bg-[#050708]/30 me-2 mb-2 text-nowrap"
            onClick={handleProductOrder}
          >
            <span className="w-full ml-1 text-center">Order Now</span>
          </button>
        </Modal>
      )}
    </div>
  );
};

export default Cart;
