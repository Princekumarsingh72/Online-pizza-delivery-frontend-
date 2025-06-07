import React from "react";
import { Carousel } from "antd";

const contentStyle = {
  height: "160px",
  textAlign: "center",
};

const Crousel = () => (
  <Carousel autoplay className="">
    <div>
      <img
     
        src="https://img.freepik.com/free-psd/food-menu-delicious-pizza-facebook-cover-banner-template_120329-4885.jpg?ga=GA1.1.647180833.1737988586&semt=ais_hybrid"
        alt="Slide 1"
        style={{ width: "100%", height: "250px", objectFit: "cover" }}
      />
    </div>
    <div>
      <img
        src="https://api.dominos.co.in/prod-olo-api/images/Home_payzapp_20201029.jpg"
        alt="Slide 2"
        style={{ width: "100%", height: "250px", objectFit: "cover" }}
      />
    </div>
    <div>
      <img
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZTwpOW8PPErd2rUDXqSfWtjI48a8no7XlGw&s"
        alt="Slide 3"
        style={{ width: "100%", height: "250px", objectFit: "cover" }}
      />
    </div>
    <div>
      <img
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTjzI3fY7xVaDfH3yPif3skKr6XSOeD0oTM0Q&s"
        alt="Slide 4"
        style={{ width: "100%", height: "250px", objectFit: "cover" }}
      />
    </div>
  </Carousel>
);

export default Crousel;
