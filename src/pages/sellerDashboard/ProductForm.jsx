import { useState } from "react";
import Label from "../../common/components/Label";
import Input from "../../common/components/Input";
import { createrPizza } from "../../services/pizza";
import toast from "react-hot-toast";
import Loader from "../../common/components/Loader";
import { useNavigate } from "react-router-dom";

const ProductForm = () => {
  const [productData, setproductData] = useState({
    name: "",
    imageUrl: "",
    description: "",
    size: [],
    price: "",
    ingredients: "",
    isAvailable: "",
    isVegetarian: "",
  });
  const [message, setMessage] = useState("");
  const [loader, setLoader] = useState(false);
  const navigate = useNavigate();

  const productHandler = async () => {
    if (
      !productData?.name ||
      !productData?.imageUrl ||
      productData?.size.length === 0 ||
      !productData?.price
    ) {
      setMessage("Name, image, size, and price fields are required!");
    } else {
      // setLoader(true);
      const formData = new FormData();
      formData.append("name", productData?.name);
      formData.append("description", productData?.description);
      formData.append("price", productData?.price);
      formData.append("isAvailable", productData?.isAvailable);
      formData.append("isVegetarian", productData?.isVegetarian);
      formData.append("imageUrl", productData?.imageUrl);
      formData.append("ingredients",productData?.ingredients)

      productData.size.forEach((size) => {
        formData.append("size[]", size);
      });
// for(const value of formData.values()){
//   console.log(value)
// }
// return
      try {
        const response = await createrPizza(formData);
        if (response?.success) {
          toast.success(response?.message);
          navigate("/");
        } else {
          toast.error(response?.message || response?.response?.data?.message);
          setLoader(false);
        }
        setLoader(false);
      } catch (error) {
        setLoader(false);
        toast.error("Error:", error);
      }
    }
  };

  const onChangeHandler = (event) => {
    const { name, value, checked, files } = event.target;

    if (name === "imageUrl" && files) {
      setproductData({ ...productData, [name]: files[0] });
    } else if (name === "size") {
      const updatedSizes = checked
        ? [...productData.size, value]
        : productData.size.filter((size) => size !== value);

      setproductData({ ...productData, size: updatedSizes });
    } else {
      setproductData({ ...productData, [name]: value });
    }
  };

  return (
    <div className="w-full flex flex-col items-center justify-center px-6 m-auto lg:py-0">
      <div className="w-full bg-white rounded-lg shadow dark:border md:mt-0 sm:max-w-md xl:p-0 dark:bg-gray-800 dark:border-gray-700">
        <div className="p-6 space-y-4 md:space-y-6 sm:p-8">
          <h1 className="text-xl font-bold leading-tight tracking-tight text-gray-900 md:text-2xl dark:text-white">
            Product Table
          </h1>
          <form className="space-y-4 md:space-y-6">
            <div className="flex flex-col gap-1 items-start">
              <Label
                name="name"
                className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                title="Pruduct name"
              />
              <Input
                type="text"
                name="name"
                id="name"
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                placeholder="name"
                required
                value={productData?.name}
                onChange={onChangeHandler}
              />
            </div>
            <div className="flex flex-row gap-1 items-start">
              <Label title="Choose file : " />
              <input
                type="file"
                name="imageUrl"
                id="photo"
                required
                onChange={onChangeHandler}
              />
            </div>
            <div className="flex flex-col gap-1 items-start">
              <Label
                name="description"
                className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                title="description"
              />
              <Input
                type="text"
                name="description"
                id="description"
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                placeholder="description"
                required
                value={productData?.description}
                onChange={onChangeHandler}
              />
            </div>
            <div className="flex flex-row gap-1">
              <Label title="Size : " />
              <div className="flex items-center gap-2">
                <label>
                  <input
                    type="checkbox"
                    name="size"
                    value="Small"
                    id="Small"
                    onChange={onChangeHandler}
                    checked={productData.size.includes("Small")}
                  />
                  Small
                </label>
                <label>
                  <input
                    type="checkbox"
                    name="size"
                    value="Medium"
                    id="Medium"
                    onChange={onChangeHandler}
                    checked={productData.size.includes("Medium")}
                  />
                  Medium
                </label>
                <label>
                  <input
                    type="checkbox"
                    name="size"
                    value="Large"
                    id="Large"
                    onChange={onChangeHandler}
                    checked={productData.size.includes("Large")}
                  />
                  Large
                </label>
              </div>
            </div>

            <div className="flex flex-col gap-1 items-start">
              <Label
                title={"price"}
                className={
                  "block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                }
                name={"price"}
              />
              <Input
                name={"price"}
                id="price"
                className={
                  "bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                }
                value={productData?.price}
                onChange={onChangeHandler}
                placeholder={"Price"}
                type={"text"}
                required={true}
              />
            </div>

            <div className="flex flex-col gap-1 items-start">
              <Label
                title="ingredients"
                className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                name="ingredients"
              />

              <Input
                type="ingredients"
                name="ingredients"
                id="ingredients"
                placeholder="ingredients"
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                required
                value={productData?.ingredients}
                onChange={onChangeHandler}
              />
            </div>
            <div className="flex flex-row gap-1">
              <Label title="Available : " />
              <div className="flex items-center gap-2">
                <label>
                  <input
                    type="radio"
                    name="isAvailable"
                    value="Yes"
                    id="yes"
                    onChange={onChangeHandler}
                    checked={productData.isAvailable === "Yes"}
                  />
                  Yes
                </label>
                <label>
                  <input
                    type="radio"
                    name="isAvailable"
                    value="No"
                    id="no"
                    onChange={onChangeHandler}
                    checked={productData.isAvailable === "No"}
                  />
                  No
                </label>
              </div>
            </div>
            <div className="flex flex-row gap-1">
              <Label title="isVegetarian : " />
              <div className="flex items-center gap-2">
                <label>
                  <input
                    type="radio"
                    name="isVegetarian"
                    value="Yes"
                    id="yes"
                    onChange={onChangeHandler}
                    checked={productData.isVegetarian === "Yes"}
                  />
                  Yes
                </label>
                <label>
                  <input
                    type="radio"
                    name="isVegetarian"
                    value="No"
                    id="no"
                    onChange={onChangeHandler}
                    checked={productData.isVegetarian === "No"}
                  />
                  No
                </label>
              </div>
            </div>

            <span className="block mb-2 text-sm font-medium text-red-500">
              {message}
            </span>
            <button
              type="button"
              className="w-full text-white bg-primary-600 hover:bg-primary-700 focus:ring-4 focus:outline-none focus:ring-primary-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-primary-600 dark:hover:bg-primary-700 dark:focus:ring-primary-800"
              onClick={productHandler}
            >
              Add Product
            </button>
            <p className="text-sm font-light text-gray-500 dark:text-gray-400">
              Already have an account?{" "}
              <a
                href="/login"
                className="font-medium text-primary-600 hover:underline dark:text-primary-500"
              >
                Login here
              </a>
            </p>
          </form>
        </div>
      </div>
      {loader && <Loader />}
    </div>
  );
};

export default ProductForm;
