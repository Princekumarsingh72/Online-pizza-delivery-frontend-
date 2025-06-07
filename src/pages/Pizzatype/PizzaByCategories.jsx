import React, { useEffect, useState } from "react";
import ProductCard from "../../common/components/ProductCard";
import { getPizzaByCategory } from "../../services/pizza";
import { useParams } from "react-router-dom";
import Loader from "../../common/components/Loader";

const PizzaByCategories = () => {
  const { isVeg } = useParams();
  const baseUrl = import.meta.env.VITE_DASHBOARD_BASE_URL;
  const [pizzas, setPizzas] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchAllPizzas = async () => {
    setLoading(true);
    const response = await getPizzaByCategory(isVeg);
    if (response?.success) {
      setPizzas(response?.data);
    } else {
      setLoading(false);
      setPizzas([]);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchAllPizzas();
  }, [isVeg]);

  return (
    <div className="mt-20">
      {pizzas.length > 0 ? (
        <div className="w-full grid grid-cols-3 justify-items-center gap-2">
          {pizzas.map((data) => (
            <ProductCard
              key={data?.id}
              image={baseUrl + data?.imageUrl}
              title={data?.name}
              rating={data?.ratings?.length / 5 || 3}
              reviews={data?.ratings?.length}
              price={data?.price}
              productId={data?.id}
            />
          ))}
        </div>
      ) : (
        <div className="text-center mt-10">
          <p>No data available</p>
        </div>
      )}

      {loading && <Loader />}
    </div>
  );
};

export default PizzaByCategories;
