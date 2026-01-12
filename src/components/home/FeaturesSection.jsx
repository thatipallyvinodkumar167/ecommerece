import React, { useState } from "react";
import { Send, Check } from "lucide-react";
import { Box, Container, Typography, TextField, Button, Chip } from "@mui/material";
import { styled, keyframes } from "@mui/system";
import ProductGrid from "./product/ProductGrid"; // make sure the path is correct

// Slide-up animation for content
const slideUp = keyframes`
  0% { opacity: 0; transform: translateY(40px); }
  100% { opacity: 1; transform: translateY(0); }
`;

// Styled background circle component
const BackgroundCircle = styled(Box)(({ top, bottom, left, right, size, color }) => ({
  position: "absolute",
  top: top || "auto",
  bottom: bottom || "auto",
  left: left || "auto",
  right: right || "auto",
  width: size,
  height: size,
  borderRadius: "50%",
  backgroundColor: color,
  filter: "blur(80px)",
  opacity: 0.1,
}));

// Hover/scale effect for the button
const hoverScale = {
  transition: "transform 0.3s",
  "&:hover": { transform: "scale(1.03)" },
};

const Newsletter = ({ products }) => {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setTimeout(() => {
        setIsSubscribed(false);
        setEmail("");
      }, 3000);
    }
  };

  return (
    <Box
      component="section"
      sx={{
        position: "relative",
        py: { xs: 12, md: 24 },
        bgcolor: "#333333",
        color: "#fff",
        overflow: "hidden",
      }}
    >
      {/* Background Circles */}
      <BackgroundCircle top="0" right="0" size="288px" color="#FFD700" />
      <BackgroundCircle bottom="0" left="0" size="288px" color="#FFD700" />

      <Container sx={{ position: "relative", zIndex: 10 }}>
        <Box
          sx={{
            maxWidth: 600,
            mx: "auto",
            textAlign: "center",
            animation: `${slideUp} 1s ease forwards`,
          }}
        >
          {/* Label */}
          <Chip
            label="Join Our Community"
            sx={{
              bgcolor: "rgba(255,215,0,0.2)",
              color: "#FFD700",
              fontWeight: 500,
              mb: 3,
              px: 2,
              py: 0.5,
              borderRadius: 2,
              fontSize: "0.8rem",
            }}
          />

          {/* Heading */}
          <Typography
            variant="h4"
            component="h2"
            sx={{ fontWeight: "bold", mb: 2, lineHeight: 1.3 }}
          >
            Get Exclusive Access
          </Typography>

          {/* Description */}
          <Typography
            variant="body1"
            sx={{ color: "rgba(255,255,255,0.7)", mb: 4 }}
          >
            Subscribe to receive early access to new collections, exclusive offers,
            and styling tips from our fashion experts.
          </Typography>

          {/* Subscription Form */}
          <Box
            component="form"
            onSubmit={handleSubmit}
            sx={{
              display: "flex",
              flexDirection: { xs: "column", sm: "row" },
              gap: 2,
              maxWidth: 500,
              mx: "auto",
            }}
          >
            <TextField
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              fullWidth
              variant="outlined"
              InputProps={{
                sx: {
                  bgcolor: "#444",
                  color: "#fff",
                  "& .MuiOutlinedInput-notchedOutline": { borderColor: "#444" },
                  "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: "#FFD700" },
                  "&.Mui-focused .MuiOutlinedInput-notchedOutline": { borderColor: "#FFD700" },
                  px: 2,
                  py: 1.5,
                  fontSize: "0.95rem",
                },
              }}
            />

            <Button
              type="submit"
              disabled={isSubscribed}
              variant="contained"
              sx={{
                bgcolor: "#FFD700",
                color: "#333",
                fontWeight: 600,
                px: 4,
                py: 1.5,
                display: "flex",
                alignItems: "center",
                gap: 1,
                ...hoverScale,
                "&:hover": { bgcolor: "#FFC107" },
                "&.Mui-disabled": { opacity: 0.5 },
              }}
            >
              {isSubscribed ? (
                <>
                  <Check size={18} />
                  Subscribed!
                </>
              ) : (
                <>
                  <Send size={18} />
                  Subscribe
                </>
              )}
            </Button>
          </Box>

          {/* Privacy Note */}
          <Typography
            variant="caption"
            sx={{ color: "rgba(255,255,255,0.5)", mt: 2, display: "block" }}
          >
            By subscribing, you agree to our Privacy Policy and consent to receive updates.
          </Typography>
        </Box>
      </Container>

      {/* Product Grid (Optional) */}
      {products && products.length > 0 && (
        <Box sx={{ mt: 12 }}>
          <ProductGrid products={products} title="Featured Products" />
        </Box>
      )}
    </Box>
  );
};

export default Newsletter;
