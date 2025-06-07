import { Rating } from "@mui/material";
import { addToCart } from "../../services/addToCart";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const ProductCard = ({ image, title, rating, reviews, price, productId }) => {
  const navigate = useNavigate();
  const onAddToCart = async () => {
    const body = {
      product_id: productId,
      quantity: 1,
    };
    const response = await addToCart(body);
    if (response?.success) {
      navigate("/cart-page");
    } else {
      toast.error(
        response?.response?.data?.message ||
          response?.message ||  
          response?.response?.error?.message
      );
    }
  };
  return (
    <div className="w-full max-w-sm flex flex-col min-h-[250px] h-full bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
      <a href="#">
        <img
          className="p-2 h-[200px] rounded-t-lg rounded-xl"
          src={image}
          alt="Product"
          width={"100%"}
        />
      </a>
      <div className="px-5 pb-5">
        <a href="#">
          <h5 className="text-xl font-semibold tracking-tight text-gray-900 dark:text-white text-left">
            {title}
          </h5>
        </a>
        <div className="flex items-center mt-2.5 mb-5">
          <div className="flex items-center space-x-1 rtl:space-x-reverse">
            <Rating
              name="half-rating-read"
              defaultValue={0}
              value={rating}
              precision={0.5}
              readOnly
            />
          </div>
          <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded dark:bg-blue-200 dark:text-blue-800 ms-3">
            {rating?.toFixed(1)}
          </span>
          {reviews && (
            <span className="text-xs text-gray-500 dark:text-gray-400 ms-2">
              ({reviews} reviews)
            </span>
          )}
        </div>
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-gray-900 dark:text-white">
            ${price}
          </span>
          <button
            onClick={onAddToCart}
            className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-3 py-2 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
          >
            Add to cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
