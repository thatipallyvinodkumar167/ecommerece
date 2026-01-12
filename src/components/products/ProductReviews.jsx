import React from "react";
import { Box, Typography, Rating, Divider } from "@mui/material";

const ProductReviews = ({ productRating }) => {
  if (!productRating) return null;

  return (
    <Box sx={{ mt: 6 }}>
      <Divider sx={{ mb: 3 }} />
      <Typography variant="h6" gutterBottom>
        Ratings & Reviews
      </Typography>

      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
        <Rating value={productRating.rate} precision={0.1} readOnly />
        <Typography variant="body2">
          {productRating.rate} ({productRating.count} reviews)
        </Typography>
      </Box>
    </Box>
  );
};

export default ProductReviews;
