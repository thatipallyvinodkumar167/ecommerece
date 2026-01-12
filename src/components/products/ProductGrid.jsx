import React from "react";
import { Grid, Typography, Box } from "@mui/material";
import ProductCard from "./ProductsCard";

const ProductGrid = ({ products, title, subtitle }) => {
  return (
    <Box sx={{ py: 12 }}>
      {/* ---------- Title & Subtitle ---------- */}
      {(title || subtitle) && (
        <Box sx={{ textAlign: "center", mb: 10 }}>
          {title && (
            <Typography variant="h4" sx={{ fontWeight: 600, mb: 2 }}>
              {title}
            </Typography>
          )}
          {subtitle && (
            <Typography sx={{ color: "#777" }}>
              {subtitle}
            </Typography>
          )}
        </Box>
      )}

      {/* ---------- Product Grid ---------- */}
      <Grid
        container
        spacing={4}
        justifyContent="center" // center rows with fewer items
      >
        {products.length > 0 ? (
          products.map((product) => (
            <Grid
              item
              key={product.id}
              xs={12}
              sm={6}
              md={3}
              sx={{
                display: "flex",
                justifyContent: "center", // center the card within grid item
              }}
            >
              <ProductCard product={product} />
            </Grid>
          ))
        ) : (
          <Grid item xs={12}>
            <Box sx={{ textAlign: "center", py: 16 }}>
              <Typography variant="h6" sx={{ mb: 2 }}>
                No products found
              </Typography>
              <Typography sx={{ color: "#777" }}>
                Try adjusting your filters
              </Typography>
            </Box>
          </Grid>
        )}
      </Grid>
    </Box>
  );
};

export default ProductGrid;
