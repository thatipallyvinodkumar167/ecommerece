import React from "react";
import { Link } from "react-router-dom";
import { Instagram, Facebook, Twitter, Mail, Phone } from "lucide-react";
import { Box, Typography, Grid, IconButton, TextField, Button, useTheme } from "@mui/material";

const Footer = () => {
  const theme = useTheme();

  return (
    <Box
      component="footer"
      sx={{
        bgcolor: theme.palette.primary[950],
        color: "#fff",
        pt: 12,
        pb: 6,
      }}
    >
      <Box sx={{ maxWidth: 1600, mx: "auto", px: 6 }}>
        <Grid container spacing={12}>

          {/* Brand + Social */}
          <Grid item xs={12} md={3}>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
              <Link to="/" style={{ textDecoration: "none" }}>
                <Typography sx={{ fontSize: 24, fontWeight: 700 }}>
                  <span style={{ color: theme.palette.secondary.main }}>V</span>
                  <span style={{ color: "#fff" }}>OGSTYA</span>
                </Typography>
              </Link>

              {/* Brand Description */}
              <Box>
                <Typography
                  sx={{
                    color: "rgba(255,255,255,0.7)",
                    fontSize: 14,
                    lineHeight: 1.8,
                    fontWeight: 400,
                    letterSpacing: 0.5,
                  }}
                >
                  Shop{" "}
                  <span style={{ color: "#fff", fontWeight: 600 }}>Vogstya</span>{" "}
                  for stunning fashion accessories, <br />
                  unique jewellery, and elegant sarees. <br />
                  Discover your perfect style with our <br />
                  exquisite online collection{" "}
                  <span style={{ color: "#fff", fontWeight: 600 }}>Vogue by Sathyabhama</span>.
                </Typography>
              </Box>

              {/* Contact Info */}
              <Box
                sx={{
                  mt: 1,
                  color: "rgba(255,255,255,0.7)",
                  fontSize: 14,
                  lineHeight: 1.6,
                  display: "flex",
                  flexDirection: "column",
                  gap: 0.5,
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <Phone size={16} /> 7989631244
                </Box>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <Mail size={16} /> info@vogstya.com
                </Box>
              </Box>

              {/* Social Icons */}
              <Box sx={{ display: "flex", gap: 1, mt: 2 }}>
                <IconButton sx={{ p: 0, color: theme.palette.secondary.main }} aria-label="Instagram">
                  <Instagram size={20} />
                </IconButton>
                <IconButton sx={{ p: 0, color: theme.palette.secondary.main }} aria-label="Facebook">
                  <Facebook size={20} />
                </IconButton>
                <IconButton sx={{ p: 0, color: theme.palette.secondary.main }} aria-label="Twitter">
                  <Twitter size={20} />
                </IconButton>
              </Box>
            </Box>
          </Grid>

          {/* Shop */}
          <Grid item xs={12} md={3}>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
              <Typography
                sx={{
                  fontWeight: 600,
                  fontSize: 16,
                  color: theme.palette.secondary.main,
                  cursor: "default",
                  transition: "color 0.3s",
                  "&:hover": { color: "#fff" }, // white on hover
                }}
              >
                Shop
              </Typography>

              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 1.5,
                  "& a": {
                    color: "rgba(255,255,255,0.7)",
                    textDecoration: "none",
                    lineHeight: 1.6,
                    transition: "color 0.3s",
                    "&:hover": { color: "#bfa238" }, // gold hover
                  },
                }}
              >
                {["Men", "Women", "Jewelry", "All Products"].map((label) => (
                  <Link key={label} to={`/products/${label.toLowerCase()}`}>
                    {label}
                  </Link>
                ))}
              </Box>
            </Box>
          </Grid>

          {/* Help */}
          <Grid item xs={12} md={3}>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
              <Typography
                sx={{
                  fontWeight: 600,
                  fontSize: 16,
                  color: theme.palette.secondary.main,
                  cursor: "default",
                  transition: "color 0.3s",
                  "&:hover": { color: "#fff" }, // white on hover
                }}
              >
                Help
              </Typography>

              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 1.5,
                  "& a": {
                    color: "rgba(255,255,255,0.7)",
                    textDecoration: "none",
                    lineHeight: 1.6,
                    transition: "color 0.3s",
                    "&:hover": { color: "#bfa238" }, // gold hover
                  },
                }}
              >
                {["FAQs", "Shipping & Returns", "Size Guide", "Contact Us"].map((item) => (
                  <a key={item} href="#">
                    {item}
                  </a>
                ))}
              </Box>
            </Box>
          </Grid>

          {/* Newsletter */}
          <Grid item xs={12} md={3}>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
              <Typography
                sx={{
                  fontWeight: 600,
                  fontSize: 16,
                  color: theme.palette.secondary.main,
                  cursor: "default",
                  transition: "color 0.3s",
                  "&:hover": { color: "#fff" }, // white on hover
                }}
              >
                Stay Updated
              </Typography>

              <Typography sx={{ color: "rgba(255,255,255,0.7)", fontSize: 14, lineHeight: 1.6 }}>
                Subscribe for exclusive offers and new arrivals.
              </Typography>

              <Box component="form" sx={{ display: "flex", maxWidth: 300 }}>
                <TextField
                  placeholder="Your email"
                  variant="outlined"
                  size="small"
                  sx={{
                    flex: 1,
                    bgcolor: theme.palette.primary[900],
                    borderRadius: "4px 0 0 4px",
                    "& .MuiOutlinedInput-input": { color: "#fff", px: 1 },
                    "& .MuiOutlinedInput-notchedOutline": { borderColor: theme.palette.primary[900] },
                    "&:focus-within .MuiOutlinedInput-notchedOutline": { borderColor: theme.palette.secondary.main },
                  }}
                />
                <Button
                  type="submit"
                  sx={{
                    bgcolor: theme.palette.secondary.main,
                    color: "#000",
                    px: 2,
                    borderRadius: "0 4px 4px 0",
                    "&:hover": { bgcolor: "#bfa238" },
                  }}
                >
                  <Mail size={18} />
                </Button>
              </Box>
            </Box>
          </Grid>
        </Grid>

        {/* Footer Bottom */}
        <Box
          sx={{
            borderTop: 1,
            borderColor: theme.palette.primary[800],
            mt: 12,
            pt: 4,
            textAlign: "center",
          }}
        >
          <Typography sx={{ color: "rgba(255,255,255,0.5)", fontSize: 12 }}>
            © 2024 Vogsta. All rights reserved.
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};

export default Footer;
