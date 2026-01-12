import React, { useState, useEffect, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { Box, Typography, Container, Divider } from "@mui/material";

import ProductGrid from "../components/products/ProductGrid";
import ProductFilter from "../components/products/ProductFilter";

const Jewelry = () => {
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get("search") || "";

  const [products, setProducts] = useState([]);

  const [filters, setFilters] = useState({
    category: "jewelery", // default category
    priceRange: [0, 2000],
    rating: 0,
    sortBy: "featured",
  });

  // Fetch products from API
  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error(err));
  }, []);

  // Filter products dynamically based on filters and search
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(query) ||
          p.category.toLowerCase().includes(query)
      );
    }

    // Category filter (dynamic, works with ProductFilter dropdown)
    if (filters.category && filters.category !== "all") {
      result = result.filter((p) =>
        p.category.toLowerCase().includes(filters.category)
      );
    }

    // Price filter
    result = result.filter(
      (p) => p.price >= filters.priceRange[0] && p.price <= filters.priceRange[1]
    );

    // Rating filter
    if (filters.rating > 0) {
      result = result.filter((p) => p.rating?.rate >= filters.rating);
    }

    // Sorting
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
    if (filters.category === "jewelery") return "Jewelry Collection";
    if (filters.category === "men") return "Men’s Collection";
    if (filters.category === "women") return "Women’s Collection";
    return "Curated Collection";
  };

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#FAF9F7" }}>
      {/* HERO SECTION */}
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
          Exquisite jewelry pieces to elevate your style and elegance
        </Typography>
      </Box>

      {/* CONTENT */}
      <Container sx={{ py: { xs: 4, md: 6 } }}>
        <ProductFilter
          filters={filters}
          onFilterChange={setFilters}
          productCount={filteredProducts.length}
        />

        {/* ProductGrid with ₹ symbol */}
        <ProductGrid
          products={filteredProducts.map((p) => ({
            ...p,
            priceDisplay: `₹${p.price.toFixed(2)}`, // added ₹ symbol
          }))}
        />
      </Container>
    </Box>
  );
};

export default Jewelry;
