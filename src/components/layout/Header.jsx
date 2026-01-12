import React, { useState } from "react";
import {
  Box,
  Typography,
  IconButton,
  Paper,
  InputBase,
  Grid,
  Badge,
  useTheme,
} from "@mui/material";
import {
  Menu,
  Close,
  Search,
  ShoppingBag,
  Favorite,
  AccountCircle,
} from "@mui/icons-material";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";
import { useAuth } from "../../context/AuthContext"; // <-- added

const Header = () => {
  const theme = useTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const navigate = useNavigate();

  const { totalItems: cartCount, setIsCartOpen } = useCart();
  const { totalItems: wishlistCount } = useWishlist();
  const { user } = useAuth(); // <-- added

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Men", href: "/products/men" },
    { label: "Women", href: "/products/women" },
    { label: "Jewelry", href: "/products/jewelry" },
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products/all?search=${encodeURIComponent(searchQuery)}`);
      setIsSearchOpen(false);
      setSearchQuery("");
    }
  };

  return (
    <Box
      position="sticky"
      top={0}
      zIndex={50}
      sx={{
        backdropFilter: "blur(8px)",
        borderBottom: 1,
        borderColor: theme.palette.primary[200],
        bgcolor: theme.palette.background.paper,
      }}
    >
      {/* Announcement Bar */}
      <Box
        bgcolor={theme.palette.primary[900]}
        color={theme.palette.secondary.main}
        py={0.5}
        textAlign="center"
        fontSize={12}
      >
        <span style={{ color: theme.palette.secondary.main }}>✦</span> Free
        Shipping on Orders Over $200{" "}
        <span style={{ color: theme.palette.secondary.main }}>✦</span>
      </Box>

      {/* Main Header */}
      <Box px={{ xs: 2, md: 6 }} py={2}>
        <Grid container alignItems="center" justifyContent="space-between">
          {/* Mobile Menu Icon */}
          <IconButton
            sx={{ display: { md: "none" }, color: theme.palette.primary[700] }}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <Close /> : <Menu />}
          </IconButton>

          {/* Logo */}
          <Link
            to="/"
            style={{
              display: "flex",
              alignItems: "center",
              textDecoration: "none",
              gap: 1,
            }}
          >
            <Box
              component="img"
              src="https://vogstya.com//storage/logo/yiHKYfO7Fx5S0Dr29gAkFi3j4smeCVjMLJLmNowD.png"
              sx={{ height: 40, width: "auto" }}
            />
            <Typography
              variant="h4"
              fontWeight={700}
              sx={{ color: theme.palette.primary[700] }}
            >
              <span style={{ color: theme.palette.secondary.main }}>V</span>
              OGSTYA
            </Typography>
          </Link>

          {/* Desktop Nav Links */}
          <Box sx={{ display: { xs: "none", md: "flex" }, gap: 4 }}>
            {navLinks.map((link) => (
              <Link key={link.href} to={link.href} style={{ textDecoration: "none" }}>
                <Typography
                  sx={{
                    color: theme.palette.primary[700],
                    fontWeight: 500,
                    position: "relative",
                    cursor: "pointer",
                    "&::after": {
                      content: '""',
                      position: "absolute",
                      width: 0,
                      height: 2,
                      bottom: -2,
                      left: 0,
                      bgcolor: theme.palette.secondary.main,
                      transition: "width 0.3s",
                    },
                    "&:hover::after": {
                      width: "100%",
                    },
                  }}
                >
                  {link.label}
                </Typography>
              </Link>
            ))}
          </Box>

          {/* Right Icons */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
            {/* Search */}
            <IconButton
              sx={{ color: theme.palette.primary[700] }}
              onClick={() => setIsSearchOpen(!isSearchOpen)}
            >
              <Search />
            </IconButton>

            {/* Account */}
            <IconButton
              onClick={() => navigate(user ? "/profile" : "/user-login")} // <-- updated
              sx={{ display: { xs: "none", md: "flex" }, color: theme.palette.primary[700] }}
            >
              <AccountCircle />
            </IconButton>

            {/* Wishlist */}
            <IconButton onClick={() => navigate("/wishlist")} sx={{ color: theme.palette.primary[700] }}>
              <Badge badgeContent={wishlistCount} color="warning">
                <Favorite />
              </Badge>
            </IconButton>

            {/* Cart */}
            <IconButton onClick={() => setIsCartOpen(true)} sx={{ color: theme.palette.primary[700] }}>
              <Badge badgeContent={cartCount} color="warning">
                <ShoppingBag />
              </Badge>
            </IconButton>
          </Box>
        </Grid>

        {/* Search Box */}
        {isSearchOpen && (
          <Paper sx={{ mt: 2, p: 1 }}>
            <form onSubmit={handleSearch}>
              <InputBase
                placeholder="Search for products..."
                fullWidth
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                autoFocus
              />
            </form>
          </Paper>
        )}

        {/* Mobile Menu */}
        {isMenuOpen && (
          <Box sx={{ display: { md: "none" }, mt: 2 }}>
            {navLinks.map((link) => (
              <Link key={link.href} to={link.href} onClick={() => setIsMenuOpen(false)} style={{ textDecoration: "none" }}>
                <Typography
                  sx={{
                    display: "block",
                    fontSize: 18,
                    fontWeight: 600,
                    marginBottom: 1.5,
                    color: theme.palette.primary[700],
                    cursor: "pointer",
                    position: "relative",
                    "&::after": {
                      content: '""',
                      position: "absolute",
                      width: 0,
                      height: 2,
                      bottom: -2,
                      left: 0,
                      bgcolor: theme.palette.secondary.main,
                      transition: "width 0.3s",
                    },
                    "&:hover::after": {
                      width: "100%",
                    },
                  }}
                >
                  {link.label}
                </Typography>
              </Link>
            ))}
          </Box>
        )}
      </Box>
    </Box>
  );
};

export default Header;
