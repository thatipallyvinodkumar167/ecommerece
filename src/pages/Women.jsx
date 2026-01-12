import React, { useState, useEffect, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { Box, Typography, Container, Divider } from "@mui/material";

import ProductGrid from "../components/products/ProductGrid";
import ProductFilter from "../components/products/ProductFilter";

const Women = () => {
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get("search") || "";

  const [products, setProducts] = useState([]);

  const [filters, setFilters] = useState({
    category: "women", // default category is women
    priceRange: [0, 2000],
    rating: 0,
    sortBy: "featured",
  });

  // Fetch all products
  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error(err));
  }, []);

  // Filter products based on category, price, rating, sort, search
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Apply search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(query) ||
          p.category.toLowerCase().includes(query)
      );
    }

    // Apply category filter dynamically
    if (filters.category && filters.category !== "all") {
      result = result.filter((p) =>
        p.category.toLowerCase().includes(filters.category)
      );
    }

    // Apply price filter
    result = result.filter(
      (p) => p.price >= filters.priceRange[0] && p.price <= filters.priceRange[1]
    );

    // Apply rating filter
    if (filters.rating > 0) {
      result = result.filter((p) => p.rating?.rate >= filters.rating);
    }

    // Apply sorting
    switch (filters.sortBy) {
      case "price-low":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        result.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        result.sort((a, b) => b.rating.rate - a.rating.rate);
        break;
      default:
        break;
    }

    return result;
  }, [products, filters, searchQuery]);

  // Hero title
  const getTitle = () => {
    if (searchQuery) return `Search Results for “${searchQuery}”`;
    if (filters.category === "men") return "Men’s Collection";
    if (filters.category === "women") return "Women’s Collection";
    return "Curated Collection";
  };

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#FAF9F7" }}>
      {/* HERO */}
      <Box
        sx={{
          py: { xs: 6, md: 9 },
          textAlign: "center",
          bgcolor: "#F6F3EF",
          borderBottom: "1px solid #e6e1d8",
        }}
      >
        <Typography
          sx={{
            fontSize: { xs: "28px", md: "42px" },
            fontWeight: 500,
            letterSpacing: "1px",
            fontFamily: "'Playfair Display', serif",
            color: "#2B2B2B",
          }}
        >
          {getTitle()}
        </Typography>

        <Divider
          sx={{
            width: 80,
            mx: "auto",
            my: 2,
            borderColor: "#B8860B",
          }}
        />

        <Typography
          sx={{
            color: "#777",
            fontSize: "15px",
            maxWidth: 480,
            mx: "auto",
          }}
        >
          Thoughtfully curated pieces crafted for timeless elegance
        </Typography>
      </Box>

      {/* CONTENT */}
      <Container sx={{ py: { xs: 4, md: 6 } }}>
        <ProductFilter
          filters={filters}
          onFilterChange={setFilters}
          productCount={filteredProducts.length}
        />

        <ProductGrid products={filteredProducts} />
      </Container>
    </Box>
  );
};

export default Women;
