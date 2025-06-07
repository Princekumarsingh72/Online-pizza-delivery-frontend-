import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import Navbar from "./components/Navbar.jsx";
import Home from "./pages/home/Home.jsx";
import Login from "./pages/auth/Login.jsx";
import Signup from "./pages/auth/Signup.jsx";
import ProductInterTAble from "./pages/sellerDashboard/ProductForm.jsx";
import ContactUs from "./components/ContactUs.jsx";
import UserProvider from "./context/userContext.jsx";
import Dashboard from "./pages/sellerDashboard/DashBoard.jsx";
import SellerForm from "./pages/sellerDashboard/SellerForm.jsx";
import PizzaByCategories from "./pages/Pizzatype/PizzaByCategories.jsx";
import Cart from "./pages/cart/Cart.jsx";


function App() {
  return (
    <UserProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/become-seller" element={<ProductInterTAble />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/contactus" element={<ContactUs />} />
          <Route path="/pizza-categories/:isVeg" element={<PizzaByCategories />} />
          <Route path="/seller-dashboard" element={<Dashboard />} />
          <Route path="/seller-form" element={<SellerForm />} />
          <Route path="/cart-page" element={<Cart />} />
          
        </Routes>
      </BrowserRouter>
    </UserProvider>
  );
}

export default App;
