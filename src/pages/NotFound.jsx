import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Box, Typography, Link } from "@mui/material";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        bgcolor: "background.paper", // equivalent to bg-muted
      }}
    >
      <Box sx={{ textAlign: "center" }}>
        <Typography
          variant="h1"
          sx={{ mb: 2, fontSize: "4rem", fontWeight: "bold" }}
        >
          404
        </Typography>
        <Typography
          variant="h5"
          sx={{ mb: 2, color: "text.secondary" }} // equivalent to text-muted-foreground
        >
          Oops! Page not found
        </Typography>
        <Link
          href="/"
          sx={{
            color: "primary.main",
            textDecoration: "underline",
            "&:hover": { color: "primary.dark" }, // hover:text-primary/90
          }}
        >
          Return to Home
        </Link>
      </Box>
    </Box>
  );
};

export default NotFound;
