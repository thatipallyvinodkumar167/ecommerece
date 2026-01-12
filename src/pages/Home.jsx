import React from "react";
import { Box } from "@mui/material";
import HeroSection from "../components/home/HeroSection";
import CategoriesSection from "../components/home/CategoriesSection";
import NewestProduct from "../components/home/NewestProduct";
import PromoBanner from "../components/home/PromoBanner";


const Home = () => {
  return (
    <Box>
      <HeroSection />
      <CategoriesSection />
      <PromoBanner />
      <NewestProduct />
    </Box>
  );
};

export default Home;
