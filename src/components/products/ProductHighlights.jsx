import React from "react";
import {
  Box,
  Typography,
  Grid,
  Divider,
  IconButton,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

const ProductHighlights = ({ product }) => {
  if (!product) return null;

  return (
    <Box sx={{ p: 3, border: "1px solid #eee", borderRadius: 2, mb: 3 }}>
      <Box display="flex" justifyContent="space-between" mb={2}>
        <Typography variant="h6" fontWeight={600}>
          Product Highlights
        </Typography>
        
      </Box>

      <Grid container spacing={2}>
        <Grid item xs={6}>
          <Typography color="text.secondary">Category</Typography>
          <Typography>{product.category}</Typography>
        </Grid>

        <Grid item xs={6}>
          <Typography color="text.secondary">Rating</Typography>
          <Typography>
            {product.rating?.rate} ⭐ ({product.rating?.count})
          </Typography>
        </Grid>

        <Grid item xs={6}>
          <Typography color="text.secondary">Price</Typography>
          <Typography>₹{Math.round(product.price * 83)}</Typography>
        </Grid>

        <Grid item xs={6}>
          <Typography color="text.secondary">Availability</Typography>
          <Typography>In Stock</Typography>
        </Grid>
      </Grid>

      <Divider sx={{ my: 2 }} />

     
    </Box>
  );
};

export default ProductHighlights;
