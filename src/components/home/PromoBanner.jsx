import React from "react";
import { Box, Typography, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";

const PromoBanner = () => {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        position: "relative",
        my: 8,
        mx: { xs: 2, md: 6 },
        height: { xs: 260, md: 320 },
        borderRadius: "16px",
        overflow: "hidden",
        backgroundImage:
          "url(https://images.unsplash.com/photo-1512436991641-6745cdb1723f)",
        backgroundSize: "cover",
        backgroundPosition: "center"
      }}
    >
      {/* Dark Overlay */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(90deg, rgba(0,0,0,0.85), rgba(0,0,0,0.3))"
        }}
      />

      {/* Content */}
      <Box
        sx={{
          position: "relative",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          px: { xs: 3, md: 6 }
        }}
      >
        <Typography
          sx={{
            color: "#D4AF37",
            letterSpacing: "3px",
            fontSize: "14px",
            fontWeight: 600
          }}
        >
          LIMITED OFFER
        </Typography>

        <Typography
          sx={{
            fontSize: { xs: "28px", md: "36px" },
            fontWeight: 700,
            color: "#fff",
            mt: 1,
            maxWidth: 500
          }}
        >
          Flat 30% Off on Luxury Collections
        </Typography>

        <Typography sx={{ color: "#ddd", mt: 1, maxWidth: 450 }}>
          Elevate your wardrobe with premium fashion essentials.
        </Typography>

        <Button
          onClick={() => navigate("/products/women")}
          sx={{
            mt: 3,
            width: "fit-content",
            backgroundColor: "#D4AF37",
            color: "#000",
            fontWeight: 600,
            px: 4,
            "&:hover": { backgroundColor: "#c9a634" }
          }}
        >
          Shop Offer
        </Button>
      </Box>
    </Box>
  );
};

export default PromoBanner;
