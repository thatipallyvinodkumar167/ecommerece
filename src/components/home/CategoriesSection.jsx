import React from "react";
import { Box, Typography, Grid } from "@mui/material";
import { useNavigate } from "react-router-dom";

const categories = [
  {
    label: "Men",
    path: "men",
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=800&q=80"
  },
  {
    label: "Women",
    path: "women",
    image: "https://images.unsplash.com/photo-1520975916090-3105956dac38?auto=format&fit=crop&w=800&q=80"
  },
  {
    label: "Kids",
    path: "kids",
    image: "https://images.unsplash.com/photo-1600180758895-82f355b2b1c4?auto=format&fit=crop&w=800&q=80"
  },
  {
    label: "Jewelry",
    path: "jewelry",
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80"
  }
];

const CategoriesSection = () => {
  const navigate = useNavigate();

  return (
    <Box sx={{ px: 8, py: 12, maxWidth: "1400px", mx: "auto" }}>
      {/* Section Header */}
      <Box sx={{ mb: 6 }}>
        <Typography sx={{ fontSize: 14, letterSpacing: 3, color: "#999" }}>
          COLLECTIONS
        </Typography>
        <Typography sx={{ fontSize: "40px", fontWeight: 700, mt: 1 }}>
          Curated Categories
        </Typography>
      </Box>

      <Grid container spacing={4} justifyContent="center">
        {categories.map((cat) => (
          <Grid item key={cat.label}>
            <Box
              onClick={() => navigate(`/products/${cat.path}`)} // Click navigation
              sx={{
                width: 200,      // Fixed width
                height: 280,     // Fixed height
                borderRadius: "18px",
                position: "relative",
                overflow: "hidden",
                cursor: "pointer",
                transition: "all 0.4s ease",
                "&:hover": {
                  transform: "translateY(-8px)"
                }
              }}
            >
              {/* Background Image */}
              <Box
                component="img"
                src={cat.image}
                alt={cat.label}
                sx={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  transition: "transform 0.5s ease",
                  "&:hover": {
                    transform: "scale(1.05)"
                  }
                }}
              />

              {/* Overlay */}
              <Box
                sx={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(180deg, rgba(0,0,0,0.05), rgba(0,0,0,0.6))",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  p: 3
                }}
              >
                <Typography sx={{ color: "#fff", fontSize: "22px", fontWeight: 600 }}>
                  {cat.label}
                </Typography>
                <Typography sx={{ color: "#D4AF37", fontSize: "13px", letterSpacing: "2px", opacity: 0.9 }}>
                  VIEW COLLECTION →
                </Typography>
              </Box>
            </Box>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default CategoriesSection;
