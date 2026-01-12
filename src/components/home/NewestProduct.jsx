import React from "react";
import { Box, Typography, Grid } from "@mui/material";
import ProductCard from "../products/ProductsCard";

const NewestProducts = () => {
  const products = [
    {
      id: 1,
      name: "Luxury Watch",
      price: "49999",
      image: "https://images.unsplash.com/photo-1539887558056-8b1fda0b6f22?auto=format&fit=crop&w=400&q=80",
      colors: ["#000", "#D4AF37", "#fff"]
    },
    {
      id: 2,
      name: "Designer Handbag",
      price: "79999",
      image: "https://images.unsplash.com/photo-1562158076-1a61c40d115e?auto=format&fit=crop&w=400&q=80",
      colors: ["#000", "#8B0000"]
    },
    {
      id: 3,
      name: "Premium Sunglasses",
      price: "19999",
      image: "https://images.unsplash.com/photo-1600180758895-7e6e8d6d51b1?auto=format&fit=crop&w=400&q=80",
      colors: ["#000", "#FFD700", "#fff"]
    },
    {
      id: 4,
      name: "Luxury Perfume",
      price: "29999",
      image: "https://images.unsplash.com/photo-1585386959984-a415522c66e7?auto=format&fit=crop&w=400&q=80",
      colors: ["#D4AF37", "#fff"]
    }
  ];

  return (
    <Box sx={{ p: { xs: 4, md: 6 }, backgroundColor: "#f8f8f8" }}>
      <Typography
        sx={{
          fontSize: { xs: "26px", md: "32px" },
          fontWeight: 700,
          mb: { xs: 4, md: 6 },
          letterSpacing: "1px",
          textAlign: "center",
          color: "#222"
        }}
      >
        Newest Luxury Picks
      </Typography>

      <Grid container spacing={4}>
        {products.map((product) => (
          <Grid item xs={12} sm={6} md={3} key={product.id}>
            <ProductCard product={product} />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default NewestProducts;
