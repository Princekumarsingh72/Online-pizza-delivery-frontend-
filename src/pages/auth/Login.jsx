import { useState } from "react";
import Label from "../../common/components/Label";
import Input from "../../common/components/Input";
import { LoginUser } from "../../services/user";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import Loader from "../../common/components/Loader";

const Login = () => {
  // const [isEmail, setIsEmail] = useState(false)
  //   const changeEmailTextRef = useRef();
  const [loginData, setLoginData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const isProduction = import.meta.env.VITE_ENVIRONMENT === "development";

  const loginHandler = async () => {
    if (!loginData.email || !loginData.password) {
      return setError("All field are required!");
    } else {
      setLoading(true);
      const body = {
        email: loginData?.email,
        password: loginData?.password,
      };
      const response = await LoginUser(body);
      if (response?.success) {
        !isProduction && localStorage.setItem("token", response?.data?.token);
        toast.success(response?.message);
        navigate("/");
        window.location.reload();

      } else {
        setLoading(false);

        toast.error(
          response?.response?.data?.message ||
            response?.message ||
            response?.response?.error?.message
        );
      }
      setLoading(false);
    }
    handleSubmit();
  };
  const onChnageHandler = (event) => {
    if (error) {
      setError("");
    }
    const { name, value } = event.target;
    setLoginData({ ...loginData, [name]: value });
  };
  const handleSubmit = (e) => {
    setLoginData({
      email: "",
      password: "",
    });
  };

  return (
    <section className="bg-gray-50 dark:bg-gray-900 mt-10">
      <div className="flex flex-col items-center justify-center px-6 py-8 mx-auto md:h-screen lg:py-0">
        <div className="w-full bg-white rounded-lg shadow dark:border md:mt-0 sm:max-w-md xl:p-0 dark:bg-gray-800 dark:border-gray-700">
          <div className="p-6 space-y-4 md:space-y-6 sm:p-8">
            <h1 className="text-xl font-bold leading-tight tracking-tight text-gray-900 md:text-2xl dark:text-white">
              Sign in to your account
            </h1>
            <form className="space-y-4 md:space-y-6">
              <div className="flex flex-col gap-1 items-start">
            
                <Label
                  title={"Email"}
                  className={
                    "block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                  }
                  name={"email"}
                />
                <Input
                  name={"email"}
                  className={
                    "bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                  }
                  value={loginData?.email}
                  onChange={onChnageHandler}
                  placeholder={"Enter your email"}
                  type={"email"}
                  required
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
                  value={loginData?.password}
                  onChange={onChnageHandler}
                  placeholder={"•••••••• "}
                  type={"password"}
                  required
                  
                />
                
              </div>
              <div className="flex items-center justify-between">
                <a
                  href="#"
                  className="text-sm font-medium text-primary-600 hover:underline dark:text-primary-500"
                >
                  Forgot password?
                </a>
              </div>
              <span className="font-medium text-red-500">{error}</span>
              <button
                type="button"
                onClick={loginHandler}
                className="w-full text-white bg-primary-600 hover:bg-primary-700 focus:ring-4 focus:outline-none focus:ring-primary-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-primary-600 dark:hover:bg-primary-700 dark:focus:ring-primary-800"
              >
                Sign in
              </button>
              <p className="text-sm font-light text-gray-500 dark:text-gray-400">
                Don’t have an account yet?{" "}
                <a
                  href="/signup"
                  className="font-medium text-primary-600 hover:underline dark:text-primary-500"
                >
                  Sign up
                </a>
              </p>
            </form>
          </div>
        </div>
      </div>
      {loading && <Loader />}
    </section>
  );
};

export default Login;
// <!-- Form Group -->
// <div class="max-w-sm">
//   <label class="block text-sm mb-2">Password</label>
  // <div class="relative">
  //   <input id="hs-toggle-password" type="password" class="py-3 ps-4 pe-10 block w-full border-gray-200 rounded-lg text-sm focus:border-blue-500 focus:ring-blue-500 disabled:opacity-50 disabled:pointer-events-none" placeholder="Enter password" value="12345qwerty">
  //   <button type="button" data-hs-toggle-password='{
  //       "target": "#hs-toggle-password"
  //     }' class="absolute inset-y-0 end-0 flex items-center z-20 px-3 cursor-pointer text-gray-400 rounded-e-md focus:outline-none focus:text-blue-600">
  //     <svg class="shrink-0 size-3.5" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  //       <path class="hs-password-active:hidden" d="M9.88 9.88a3 3 0 1 0 4.24 4.24"></path>
  //       <path class="hs-password-active:hidden" d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"></path>
  //       <path class="hs-password-active:hidden" d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"></path>
  //       <line class="hs-password-active:hidden" x1="2" x2="22" y1="2" y2="22"></line>
  //       <path class="hidden hs-password-active:block" d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"></path>
  //       <circle class="hidden hs-password-active:block" cx="12" cy="12" r="3"></circle>
  //     </svg>
  //   </button>
  // </div>
// </div>
// <!-- End Form Group -->