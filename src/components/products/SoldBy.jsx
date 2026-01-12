import React from "react";
import {
  Box,
  Typography,
  Button,
  Stack,
  Avatar,
} from "@mui/material";
import StorefrontIcon from "@mui/icons-material/Storefront";
import StarIcon from "@mui/icons-material/Star";
import { useNavigate } from "react-router-dom";

const SoldBy = () => {
  const navigate = useNavigate();

  return (
    <Box sx={{ p: 3, border: "1px solid #eee", borderRadius: 2, mb: 3 }}>
      <Typography variant="h6" fontWeight={600} mb={2}>
        Sold By
      </Typography>

      <Stack direction="row" justifyContent="space-between">
        <Stack direction="row" spacing={2} alignItems="center">
          <Avatar sx={{ bgcolor: "#f0f4ff", width: 56, height: 56 }}>
            <StorefrontIcon color="primary" />
          </Avatar>

          <Box>
            <Typography fontWeight={600}>Birde</Typography>
            <Stack direction="row" spacing={1} alignItems="center">
              <Box
                sx={{
                  bgcolor: "#e8f5e9",
                  px: 1,
                  borderRadius: 1,
                  display: "flex",
                  alignItems: "center",
                }}
              >
                <Typography color="success.main" fontWeight={600}>
                  3.9
                </Typography>
                <StarIcon fontSize="small" color="success" />
              </Box>
              <Typography color="text.secondary">
                408,406 Ratings
              </Typography>
            </Stack>
          </Box>
        </Stack>

        <Button
          variant="outlined"
          onClick={() => navigate("/store/:name")}
        >
          View Shop
        </Button>
      </Stack>

      <Stack direction="row" spacing={6} mt={3}>
        <Box>
          <Typography fontWeight={600}>12,247</Typography>
          <Typography color="text.secondary">Followers</Typography>
        </Box>
        <Box>
          <Typography fontWeight={600}>1,081</Typography>
          <Typography color="text.secondary">Products</Typography>
        </Box>
      </Stack>
    </Box>
  );
};

export default SoldBy;
