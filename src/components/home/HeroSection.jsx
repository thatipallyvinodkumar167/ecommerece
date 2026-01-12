import React from "react";
import { Link as RouterLink } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Box, Container, Grid, Typography, Button, Chip } from "@mui/material";
import { styled, keyframes } from "@mui/system";

// Animations
const slideUp = keyframes`
  0% { opacity: 0; transform: translateY(40px); }
  100% { opacity: 1; transform: translateY(0); }
`;

const fadeIn = keyframes`
  0% { opacity: 0; transform: scale(0.95); }
  100% { opacity: 1; transform: scale(1); }
`;

const bounce = keyframes`
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
`;

const pulse = keyframes`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.3; }
`;

const hoverScale = {
  transition: "transform 0.3s",
  cursor: "pointer",
  "&:hover": { transform: "scale(1.05)" },
};

// Styled components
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
  opacity: 0.05,
}));

const FloatingBadge = styled(Box)(({ theme }) => ({
  position: "absolute",
  bottom: "-16px",
  left: "-16px",
  backgroundColor: "#C49A51", // gold
  color: "#fff",
  padding: "12px 24px",
  borderRadius: "16px",
  boxShadow: "0px 4px 15px rgba(255, 215, 0, 0.5)",
  animation: `${fadeIn} 0.8s ease forwards`,
  textAlign: "center",
}));

const Hero = () => {
  return (
    <Box
      component="section"
      sx={{
        position: "relative",
        minHeight: "80vh",
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
        bgcolor: "#FFF8F0",
      }}
    >
      {/* Background Circles */}
      <BackgroundCircle top="0" left="0" size="384px" color="#fff" />
      <BackgroundCircle bottom="0" right="0" size="384px" color="#333333" />

      <Container sx={{ position: "relative", zIndex: 10 }}>
        <Grid container spacing={6} alignItems="center">
          {/* Left Content */}
          <Grid item xs={12} lg={6}>
            <Box sx={{ animation: `${slideUp} 1s ease forwards` }}>
              <Chip
                label="New Collection 2024"
                sx={{
                  bgcolor: "rgba(255,215,0,0.2)",
                  color: "#B8860B",
                  fontWeight: 500,
                  mb: 2,
                }}
              />
              <Typography variant="h2" component="h1" sx={{ fontWeight: "bold", lineHeight: 1.2, mt: 2 }}>
                Discover Your
                <Box component="span" sx={{ display: "block", color: "#C49A51" }}>
                  Timeless Style
                </Box>
              </Typography>
              <Typography variant="body1" sx={{ mt: 3, maxWidth: 500, color: "#555" }}>
                Explore our curated collection of premium fashion and exquisite jewelry, crafted for those
                who appreciate elegance.
              </Typography>

              <Box sx={{ mt: 4, display: "flex", gap: 2, flexWrap: "wrap" }}>
                <Button
                  component={RouterLink}
                  to="/products/men"
                  variant="contained"
                  sx={{
                    bgcolor: "#333",
                    color: "#FFF",
                    px: 4,
                    py: 1.5,
                    fontWeight: 600,
                    "&:hover": { bgcolor: "#555" },
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                  }}
                  endIcon={<ArrowRight size={18} />}
                >
                  Shop Collection
                </Button>

                <Button
                  component={RouterLink}
                  to="/products/jewelry"
                  variant="outlined"
                  sx={{
                    borderColor: "#C49A51",
                    color: "#B8860B",
                    px: 4,
                    py: 1.5,
                    fontWeight: 600,
                    "&:hover": { bgcolor: "#C49A51", color: "#333" },
                  }}
                >
                  Explore Jewelry
                </Button>
              </Box>
            </Box>
          </Grid>

          {/* Right Images */}
          <Grid item xs={12} lg={6} sx={{ display: { xs: "none", lg: "block" }, position: "relative" }}>
            <Grid container spacing={2}>
              <Grid item xs={6}>
                <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                  {/* Image 1 - Women's Collection */}
                  <Box
                    component={RouterLink}
                    to="/products/women"
                    sx={{
                      textDecoration: "none",
                      position: "relative",
                      borderRadius: 3,
                      overflow: "hidden",
                      boxShadow: 3,
                      ...hoverScale,
                      animation: `${fadeIn} 0.4s ease forwards`,
                    }}
                  >
                    <img
                      src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=400&h=500&fit=crop"
                      alt="Women's Collection"
                      style={{ width: "100%", height: 256, objectFit: "cover" }}
                    />
                    <Box
                      sx={{
                        position: "absolute",
                        bottom: 0,
                        left: 0,
                        right: 0,
                        p: 1,
                        background: "linear-gradient(to top, rgba(51,51,51,0.8), transparent)",
                        color: "#fff",
                      }}
                    >
                      Women's Collection
                    </Box>
                  </Box>

                  {/* Image 2 - Jewelry */}
                  <Box
                    component={RouterLink}
                    to="/products/jewelry"
                    sx={{
                      textDecoration: "none",
                      position: "relative",
                      borderRadius: 3,
                      overflow: "hidden",
                      boxShadow: 3,
                      ...hoverScale,
                      animation: `${fadeIn} 0.6s ease forwards`,
                    }}
                  >
                    <img
                      src="https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=400&h=300&fit=crop"
                      alt="Jewelry"
                      style={{ width: "100%", height: 192, objectFit: "cover" }}
                    />
                    <Box
                      sx={{
                        position: "absolute",
                        bottom: 0,
                        left: 0,
                        right: 0,
                        p: 1,
                        background: "linear-gradient(to top, rgba(51,51,51,0.8), transparent)",
                        color: "#fff",
                      }}
                    >
                      Luxury Jewelry
                    </Box>
                  </Box>
                </Box>
              </Grid>

              <Grid item xs={6}>
                <Box sx={{ pt: 4, display: "flex", flexDirection: "column", gap: 2 }}>
                  {/* Image 3 - Men's Style */}
                  <Box
                    component={RouterLink}
                    to="/products/men"
                    sx={{
                      textDecoration: "none",
                      position: "relative",
                      borderRadius: 3,
                      overflow: "hidden",
                      boxShadow: 3,
                      ...hoverScale,
                      animation: `${fadeIn} 0.5s ease forwards`,
                    }}
                  >
                    <img
                      src="https://images.unsplash.com/photo-1617137968427-85924c800a22?w=400&h=400&fit=crop"
                      alt="Men's Style"
                      style={{ width: "100%", height: 224, objectFit: "cover" }}
                    />
                    <Box
                      sx={{
                        position: "absolute",
                        bottom: 0,
                        left: 0,
                        right: 0,
                        p: 1,
                        background: "linear-gradient(to top, rgba(51,51,51,0.8), transparent)",
                        color: "#fff",
                      }}
                    >
                      Men's Style
                    </Box>
                  </Box>

                  {/* Image 4 - Accessories */}
                  <Box
                    component={RouterLink}
                    to="/products/accessories"
                    sx={{
                      textDecoration: "none",
                      position: "relative",
                      borderRadius: 3,
                      overflow: "hidden",
                      boxShadow: 3,
                      ...hoverScale,
                      animation: `${fadeIn} 0.7s ease forwards`,
                    }}
                  >
                    <img
                      src="https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?w=400&h=300&fit=crop"
                      alt="Accessories"
                      style={{ width: "100%", height: 176, objectFit: "cover" }}
                    />
                    <Box
                      sx={{
                        position: "absolute",
                        bottom: 0,
                        left: 0,
                        right: 0,
                        p: 1,
                        background: "linear-gradient(to top, rgba(51,51,51,0.8), transparent)",
                        color: "#fff",
                      }}
                    >
                      Accessories
                    </Box>
                  </Box>
                </Box>
              </Grid>
            </Grid>

            <FloatingBadge>
              <Typography variant="h5" sx={{ fontWeight: "bold", color: "#fff" }}>
                30%
              </Typography>
              <Typography variant="body2">Off New Arrivals</Typography>
            </FloatingBadge>
          </Grid>
        </Grid>
      </Container>

      {/* Scroll Indicator */}
      <Box
        sx={{
          position: "absolute",
          bottom: 32,
          left: "50%",
          transform: "translateX(-50%)",
          animation: `${bounce} 2s infinite`,
        }}
      >
        <Box
          sx={{
            width: 24,
            height: 40,
            border: "2px solid rgba(51,51,51,0.3)",
            borderRadius: "9999px",
            display: "flex",
            justifyContent: "center",
          }}
        >
          <Box
            sx={{
              width: 4,
              height: 8,
              backgroundColor: "rgba(51,51,51,0.5)",
              borderRadius: "9999px",
              mt: 2,
              animation: `${pulse} 1s infinite`,
            }}
          />
        </Box>
      </Box>
    </Box>
  );
};

export default Hero;
