import React from "react";
import { Box, Typography, Button, Grid } from "@mui/material";
import { Heart, ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";
import { useWishlist } from "../context/WishlistContext";
import { useCart } from "../context/CartContext";
import ProductCard from "../components/products/ProductsCard"; // ✅ fixed name

const Wishlist = () => {
  const { wishlist, totalItems } = useWishlist();
  const { addToCart } = useCart();

  const handleAddAllToCart = () => {
    wishlist.forEach((item) =>
      addToCart(item, 1) // ✅ Fake API doesn't have sizes/colors
    );
  };

  /* ---------------- Empty Wishlist ---------------- */
  if (totalItems === 0) {
    return (
      <Box
        sx={{
          minHeight: "80vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          py: 10,
          px: 2,
          textAlign: "center",
        }}
      >
        <Box
          sx={{
            width: 120,
            height: 120,
            borderRadius: "50%",
            bgcolor: "#f5f5f5",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            mb: 4,
          }}
        >
          <Heart size={60} color="#b8860b" />
        </Box>

        <Typography variant="h4" sx={{ fontWeight: 700, mb: 2 }}>
          Your Wishlist is Empty
        </Typography>

        <Typography sx={{ color: "#777", mb: 4, maxWidth: 400 }}>
          Save items you love by clicking the heart icon on any product.
        </Typography>

        <Button
          component={Link}
          to="/"
          variant="contained"
          sx={{
            bgcolor: "#b8860b",
            px: 5,
            py: 1.5,
            fontWeight: 600,
            "&:hover": { bgcolor: "#9c6f0a" },
          }}
        >
          Start Shopping
        </Button>
      </Box>
    );
  }

  /* ---------------- Wishlist with Products ---------------- */
  return (
    <Box sx={{ py: 8, px: 6 }}>
      {/* Header */}
      <Box
        sx={{
          bgcolor: "#fef8f3",
          py: 6,
          px: 3,
          mb: 6,
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          justifyContent: "space-between",
          alignItems: "center",
          gap: 3,
        }}
      >
        <Box>
          <Typography variant="h3" fontWeight={700}>
            My Wishlist
          </Typography>
          <Typography sx={{ color: "#777", mt: 1 }}>
            {totalItems} {totalItems === 1 ? "item" : "items"} saved
          </Typography>
        </Box>

        <Button
          onClick={handleAddAllToCart}
          startIcon={<ShoppingBag size={18} />}
          sx={{
            bgcolor: "#b8860b",
            color: "#fff",
            px: 4,
            py: 1.5,
            fontWeight: 600,
            "&:hover": { bgcolor: "#9c6f0a" },
          }}
        >
          Add All to Cart
        </Button>
      </Box>

      {/* Product Grid */}
      <Grid container spacing={4}>
        {wishlist.map((item) => (
          <Grid item xs={12} sm={6} md={3} key={item.id}>
            <ProductCard product={item} />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default Wishlist;
