import React from "react";
import { Box, Typography, Grid } from "@mui/material";
import ProductsCard from "./ProductsCard";

const SimilarProducts = ({ products }) => {
  if (!products || products.length === 0) return null;

  return (
    <Box mt={6}>
      <Typography variant="h6" fontWeight={600} mb={3}>
        Similar Products
      </Typography>

      <Grid container spacing={3}>
        {products.map((product) => (
          <Grid
            item
            key={product.id}
            xs={6}
            sm={4}
            md={3}
            lg={2}
          >
            <ProductsCard product={product} />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default SimilarProducts;
