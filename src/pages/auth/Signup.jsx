import { useState } from "react";
import { RegisterUser } from "../../services/user";
import Label from "../../common/components/Label";
import Input from "../../common/components/Input";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const [registerData, setRegisterData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirm_password: "",
  });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const registerHandler = async (event) => {
    event.preventDefault();
    if (registerData?.password !== registerData?.confirm_password) {
      setMessage("Password must should be matched exact!");
    } else {
      if (!registerData?.email || !registerData?.phone || !registerData?.name) {
        setMessage("all fields are required!");
      } else {
        const body = {
          email: registerData?.email,
          phone: registerData?.phone,
          password: registerData?.password,
          name: registerData?.name,
        };
        const response = await RegisterUser(body);
        if (response?.success) {
          toast.success(response?.message);
          navigate("/login");
        } else {
          toast.error(
            response?.response?.data?.message ||
              response?.message ||
              response?.response?.error?.message
          );
        }
      }
    }
  };
  const onChnageHandler = (event) => {
    const { name, value } = event.target;
    setRegisterData({ ...registerData, [name]: value });
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    setRegisterData({
      name: "",
      email: "",
      phone: "",
      password: "",
      confirm_password: "",
    });
  };
  return (
    <div className="flex flex-col items-center justify-center px-6 m-auto lg:py-0 mt-10">
      <div className="w-full bg-white rounded-lg shadow dark:border md:mt-0 sm:max-w-md xl:p-0 dark:bg-gray-800 dark:border-gray-700">
        <div className="p-6 space-y-4 md:space-y-6 sm:p-8">
          <h1 className="text-xl font-bold leading-tight tracking-tight text-gray-900 md:text-2xl dark:text-white">
            Create an account
          </h1>
          <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6">
            <div className="flex flex-col gap-1 items-start">
              <Label
                name="email"
                className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                title="Your name"
              />
              <Input
                type="text"
                name="name"
                id="name"
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                placeholder="name@company.com"
                required
                value={registerData?.name}
                onChange={onChnageHandler}
              />
            </div>
            <div className="flex flex-col gap-1 items-start">
              <Label
                name="email"
                className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                title="Your email"
              />
              <Input
                type="email"
                name="email"
                id="email"
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                placeholder="name@company.com"
                required
                value={registerData?.email}
                onChange={onChnageHandler}
              />
            </div>
            <div className="flex flex-col gap-1 items-start">
              <Label
                title={"phone"}
                className={
                  "block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                }
                type={"tel"}
              />
              <Input
                name={"phone"}
                className={
                  "bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                }
                value={registerData?.phone}
                onChange={onChnageHandler}
                placeholder={"+91000000000"}
                type={"tel"}
                required={true}
              />
            </div>
            <div className="flex flex-col gap-1 items-start">
              <Label
                title={"password"}
                className={
                  "block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                }
                name={"password"}
              />
              <Input
                name={"password"}
                className={
                  "bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                }
                value={registerData?.password}
                onChange={onChnageHandler}
                placeholder={"••••••••"}
                type={"password"}
                required={true}
              />
            </div>

            <div className="flex flex-col gap-1 items-start">
              <Label
                title="Confirm password"
                className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                name="confirm-password"
              />

              <Input
                type="password"
                name="confirm_password"
                id="confirm-password"
                placeholder="••••••••"
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                required
                value={registerData?.confirm_password}
                onChange={onChnageHandler}
              />
            </div>
            <span className="block mb-2 text-sm font-medium text-red-500">
              {message}
            </span>
            <button
              type="button"
              className="w-full text-white bg-primary-600 hover:bg-primary-700 focus:ring-4 focus:outline-none focus:ring-primary-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-primary-600 dark:hover:bg-primary-700 dark:focus:ring-primary-800"
              onClick={registerHandler}
            >
              Create an account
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
    </div>
  );
};

export default Signup;
