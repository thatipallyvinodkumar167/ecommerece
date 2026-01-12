import React from "react";
import { Routes, Route } from "react-router-dom";
import { Box } from "@mui/material";

import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";

import Home from "./pages/Home";
import Men from "./pages/Men";
import Women from "./pages/Women";
import Jewelry from "./pages/Jewelry";
import Wishlist from "./pages/Wishlist";


import CartSidebar from "./pages/CartSidebar";
import ProductDetail from "./pages/ProductDetail";
import StorePage from "./pages/StorePage";
import UserLogin from "./pages/UserLogin";
import UserRegisteration from "./pages/UserRegistration";

const App = () => {
  return (
    <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <Header />

      <Box component="main" sx={{ flex: 1, py: 4 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products/men" element={<Men />} />
          <Route path="/products/women" element={<Women />} />
          <Route path="/products/jewelry" element={<Jewelry />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/product/:id" element={<ProductDetail />} />

          <Route path="/store/:name" element={<StorePage />} />

          <Route path="/user-login" element={<UserLogin />}/>
          <Route path="/user-register" element={<UserRegisteration />}/>
          
        </Routes>
      </Box>

      <Footer />

      {/* Cart is UI overlay, NOT a route */}
      <CartSidebar />
    </Box>
  );
};

export default App;
