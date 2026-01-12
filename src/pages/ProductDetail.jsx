import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Box,
  Container,
  CircularProgress,
  Snackbar,
  Alert,
  Breadcrumbs,
  Link,
  Typography,
} from "@mui/material";
import { Grid } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import { NavigateNext } from "@mui/icons-material";

import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

import ProductImageGallery from "../components/products/ProductImageGallery";
import ProductInfo from "../components/products/ProductInfo";
import BuyBox from "../components/products/BuyBox";
import AboutProduct from "../components/products/AboutProduct";
import ProductReviews from "../components/products/ProductReviews";
import SimilarProducts from "../components/products/SimilarProducts";

/* ✅ NEW imports (only added) */
import ProductHighlights from "../components/products/ProductHighlights";
import SoldBy from "../components/products/SoldBy";

/* Size options by category */
const categorySizes = {
  "men's clothing": ["S", "M", "L", "XL", "XXL"],
  "women's clothing": ["XS", "S", "M", "L", "XL"],
  jewelery: [],
  electronics: [],
};

/* Color options */
const colors = ["#0B1C6D", "#1A1A1A", "#FFFFFF", "#8B4513", "#2F4F4F"];

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [similarProducts, setSimilarProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState(colors[0]);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  useEffect(() => {
    setLoading(true);

    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setProduct(data);

        const sizes = categorySizes[data.category] || [];
        setSelectedSize(sizes[0] || "");

        fetch(
          `https://fakestoreapi.com/products/category/${encodeURIComponent(
            data.category
          )}`
        )
          .then((res) => res.json())
          .then((items) => {
            setSimilarProducts(
              items.filter((p) => p.id !== data.id).slice(0, 6)
            );
          });
      })
      .finally(() => setLoading(false));
  }, [id]);

  const handleAddToCart = () => {
    if (!product) return;

    addToCart(product, quantity, selectedSize, selectedColor);
    setSnackbar({
      open: true,
      message: "Added to cart successfully!",
      severity: "success",
    });
  };

  const handleBuyNow = () => {
    if (!product) return;

    addToCart(product, quantity, selectedSize, selectedColor);
    navigate("/checkout");
  };

  const handleShare = async () => {
    if (navigator.share && product) {
      try {
        await navigator.share({
          title: product.title,
          text: `Check out this product: ${product.title}`,
          url: window.location.href,
        });
      } catch {
        navigator.clipboard.writeText(window.location.href);
        setSnackbar({
          open: true,
          message: "Link copied to clipboard!",
          severity: "success",
        });
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
      setSnackbar({
        open: true,
        message: "Link copied to clipboard!",
        severity: "success",
      });
    }
  };

  if (loading) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "60vh",
        }}
      >
        <CircularProgress size={60} />
      </Box>
    );
  }

  if (!product) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Typography variant="h5">Product not found</Typography>
      </Container>
    );
  }

  const sizes = categorySizes[product.category] || [];
  const productImages = [
    product.image,
    product.image,
    product.image,
    product.image,
  ];
  const inWishlist = isInWishlist(product.id);

  return (
    <Box sx={{ bgcolor: "#fff", minHeight: "100vh" }}>
      <Container maxWidth="xl" sx={{ py: 3 }}>
        {/* Breadcrumbs */}


<Breadcrumbs
  separator={<NavigateNext fontSize="small" />}
  sx={{ mb: 3, fontSize: 13 }}
>
  {/* Home */}
  <Link
    component={RouterLink} // React Router Link
    to="/"                  // navigate to home
    underline="hover"
    color="inherit"
  >
    Home
  </Link>

  {/* Product Category */}
  <Link
    component={RouterLink}
    to={`/products/${product.category.toLowerCase()}`} // dynamic category link
    underline="hover"
    color="inherit"
  >
    {product.category}
  </Link>

  {/* Current Product */}
  <Typography color="text.primary" sx={{ fontSize: 13 }}>
    {product.title.slice(0, 40)}...
  </Typography>
</Breadcrumbs>


        {/* Main Product Section */}
        <Grid container spacing={4}>
          <Grid size={{ xs: 12, md: 5}}>
            <ProductImageGallery
              images={productImages}
              productTitle={product.title}
              inWishlist={inWishlist}
              onToggleWishlist={() => toggleWishlist(product)}
              discount={30}
            />
          </Grid>

          <Grid size={{ xs: 12, md: 4, gap:10 }}>
            <ProductInfo
              product={product}
              sizes={sizes}
              colors={colors}
              selectedSize={selectedSize}
              selectedColor={selectedColor}
              onSizeChange={setSelectedSize}
              onColorChange={setSelectedColor}
            />
          </Grid>

          <Grid size={{ xs: 12, md: 3 }}>
            <BuyBox
              price={product.price}
              quantity={quantity}
              onQuantityChange={setQuantity}
              onAddToCart={handleAddToCart}
              onBuyNow={handleBuyNow}
              onShare={handleShare}
            />
          </Grid>
        </Grid>

        {/* ✅ NEW (added without changing anything else) */}
        <Box size={{ xs: 12, md: 3 }}>
          <SoldBy/>
          </Box>

        {/* Existing */}
        <AboutProduct product={product} />
        <ProductReviews productRating={product.rating} />
        <SimilarProducts products={similarProducts} />
      </Container>

      {/* Snackbar */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert severity={snackbar.severity} sx={{ width: "100%" }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default ProductDetail;
