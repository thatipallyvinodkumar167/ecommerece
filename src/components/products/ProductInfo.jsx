import React from "react";
import { Box, Typography, Button, Stack, Divider } from "@mui/material";
import { Star, Check } from "lucide-react";

const ProductInfo = ({
  product,
  sizes,
  colors,
  selectedSize,
  selectedColor,
  onSizeChange,
  onColorChange,
}) => {
  const originalPrice = product.price * 1.3;

  return (
    <Stack spacing={4}>
      {/* Category */}
      <Typography variant="caption" sx={{ letterSpacing: "0.2em", textTransform: "uppercase", color: "text.secondary" }}>
        {product.category}
      </Typography>

      {/* Title */}
      <Typography variant="h4" component="h1" sx={{ fontWeight: 700, lineHeight: 1.2 }}>
        {product.title}
      </Typography>

      {/* Rating */}
      <Stack direction="row" alignItems="center" spacing={1}>
        <Stack direction="row" spacing={0.5}>
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              size={18}
              style={{
                fill: i < Math.floor(product.rating.rate) ? "#FFD700" : "none",
                color: i < Math.floor(product.rating.rate) ? "#FFD700" : "#ccc",
              }}
            />
          ))}
        </Stack>
        <Typography variant="body2" color="text.secondary">
          {product.rating.rate} ({product.rating.count} reviews)
        </Typography>
      </Stack>

      {/* Price */}
      <Stack direction="row" alignItems="baseline" spacing={1}>
        <Typography variant="h5" sx={{ fontFamily: "serif", fontWeight: 600, color: "primary.main" }}>
          ₹{Math.round(product.price * 83).toLocaleString("en-IN")}
        </Typography>
        <Typography variant="body2" sx={{ textDecoration: "line-through", color: "text.secondary" }}>
          ₹{Math.round(originalPrice * 83).toLocaleString("en-IN")}
        </Typography>
        <Typography variant="body2" sx={{ fontWeight: 500, color: "#FFD700" }}>
          Save 30%
        </Typography>
      </Stack>

      {/* Description */}
      <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.5 }}>
        {product.description}
      </Typography>

      <Divider />

      {/* Color Selection */}
      <Box>
        <Typography variant="subtitle2" sx={{ mb: 1 }}>Color</Typography>
        <Stack direction="row" spacing={1}>
          {colors.map((color) => (
            <Button
              key={color}
              onClick={() => onColorChange(color)}
              sx={{
                minWidth: 32,
                height: 32,
                borderRadius: "50%",
                border: selectedColor === color ? "2px solid #1B5E20" : "1px solid #ccc",
                backgroundColor: color,
                transition: "all 0.3s",
                "&:hover": { transform: "scale(1.05)" },
              }}
            />
          ))}
        </Stack>
      </Box>

      {/* Size Selection */}
      {sizes.length > 0 && (
        <Box>
          <Typography variant="subtitle2" sx={{ mb: 1 }}>Size</Typography>
          <Stack direction="row" spacing={1} flexWrap="wrap">
            {sizes.map((size) => (
              <Button
                key={size}
                onClick={() => onSizeChange(size)}
                sx={{
                  minWidth: 48,
                  height: 40,
                  px: 2,
                  borderRadius: 2,
                  border: "1px solid",
                  borderColor: selectedSize === size ? "#1B5E20" : "#ccc",
                  backgroundColor: selectedSize === size ? "#1B5E20" : "#fff",
                  color: selectedSize === size ? "#fff" : "text.primary",
                  fontSize: 14,
                  fontWeight: 500,
                  textTransform: "none",
                  transition: "all 0.3s",
                  "&:hover": {
                    backgroundColor: selectedSize === size ? "#1B5E20" : "#f5f5f5",
                  },
                }}
              >
                {size}
              </Button>
            ))}
          </Stack>
        </Box>
      )}

      {/* Product Features */}
      <Stack spacing={1}>
        <Stack direction="row" alignItems="center" spacing={1} color="text.secondary">
          <Check size={16} style={{ color: "#FFD700" }} />
          <Typography variant="body2">Free shipping on orders over $100</Typography>
        </Stack>
        <Stack direction="row" alignItems="center" spacing={1} color="text.secondary">
          <Check size={16} style={{ color: "#FFD700" }} />
          <Typography variant="body2">30-day return policy</Typography>
        </Stack>
        <Stack direction="row" alignItems="center" spacing={1} color="text.secondary">
          <Check size={16} style={{ color: "#FFD700" }} />
          <Typography variant="body2">Authenticity guaranteed</Typography>
        </Stack>
      </Stack>
    </Stack>
  );
};

export default ProductInfo;
