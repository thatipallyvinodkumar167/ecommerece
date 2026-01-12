import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Heart, ShoppingBag, Star } from "lucide-react";
import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  Box,
  IconButton,
  Stack,
} from "@mui/material";
import { styled } from "@mui/system";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";

/* ---------- Styled Components ---------- */
const Overlay = styled(Box)(({ show }) => ({
  position: "absolute",
  inset: 0,
  backgroundColor: "rgba(51,51,51,0.25)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  opacity: show ? 1 : 0,
  transition: "opacity 0.3s",
  pointerEvents: show ? "auto" : "none",
  zIndex: 1,
}));

const Badge = styled(Box)(({ bgcolor, color }) => ({
  padding: "2px 6px",
  borderRadius: 4,
  fontSize: "0.65rem",
  fontWeight: 600,
  backgroundColor: bgcolor,
  color: color,
  zIndex: 2,
}));

/* ---------- ProductCard ---------- */
const ProductCard = ({ product, cardWidth = 240, cardHeight = 380 }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isAdding, setIsAdding] = useState(false);

  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const inWishlist = isInWishlist(product.id);

  const discount = product.originalPrice
    ? Math.round(
        ((product.originalPrice - product.price) / product.originalPrice) * 100
      )
    : 0;

  const handleAddToCart = (e) => {
    e.stopPropagation();
    setIsAdding(true);
    addToCart(product, 1);
    setTimeout(() => {
      setIsAdding(false);
    }, 1500);
  };

  const handleToggleWishlist = (e) => {
    e.stopPropagation();
    toggleWishlist(product);
    // Removed message state and Snackbar
  };

  return (
    <Card
      sx={{
        width: cardWidth,
        height: cardHeight,
        borderRadius: 3,
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        position: "relative",
        transition: "transform 0.3s, box-shadow 0.3s",
        "&:hover": {
          transform: "scale(1.03)",
          boxShadow: "0px 12px 30px rgba(0,0,0,0.25)",
        },
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* ---------- Image ---------- */}
      <Box sx={{ position: "relative" }}>
        <CardMedia
          component="img"
          height="250"
          image={product.image}
          alt={product.title || product.name}
          sx={{
            objectFit: "contain", // fully visible
            bgcolor: "#fafafa",
          }}
        />

        {/* Badges */}
        <Box
          sx={{
            position: "absolute",
            top: 8,
            left: 8,
            display: "flex",
            gap: 1,
            zIndex: 2,
          }}
        >
          {product.isNew && <Badge bgcolor="#333" color="#fff">NEW</Badge>}
          {discount > 0 && <Badge bgcolor="#FF4D4F" color="#fff">-{discount}%</Badge>}
        </Box>

        {/* Wishlist Icon */}
<IconButton
  onClick={handleToggleWishlist}
  sx={{
    position: "absolute",
    top: 8,
    right: 8,
    zIndex: 3,
    bgcolor: "#fff",
    boxShadow: 1,
    "&:hover": {
      bgcolor: "#f5f5f5",
    },
  }}
>
  <Heart
    size={18}
    color={inWishlist ? "#d32f2f" : "#000"}
    fill={inWishlist ? "#d32f2f" : "none"}
  />
</IconButton>


        {/* Add to Cart Overlay */}
        <Overlay show={isHovered}>
          <Box
            onClick={handleAddToCart}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              px: 2,
              py: 1,
              borderRadius: 999,
              bgcolor: isAdding ? "#B8860B" : "#fff",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            <ShoppingBag size={16} />
            {isAdding ? "Added!" : "Add to Cart"}
          </Box>
        </Overlay>
      </Box>

      {/* ---------- Content ---------- */}
      <CardContent sx={{ flexGrow: 1 }}>
        <Stack direction="row" spacing={0.5} mb={0.5}>
          <Star size={14} fill="#B8860B" />
          <Typography variant="caption">
            {product.rating?.rate} ({product.rating?.count})
          </Typography>
        </Stack>

        <Link to={`/product/${product.id}`} style={{ textDecoration: "none" }}>
          <Typography
            variant="h6"
            fontWeight={600}
            sx={{
              color: "#333",
              "&:hover": { color: "#B8860B" },
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {product.title || product.name}
          </Typography>
        </Link>

        <Typography fontWeight={700} sx={{ mt: 0.5 }}>
          ₹{product.price}
        </Typography>
      </CardContent>
    </Card>
  );
};

export default ProductCard;
