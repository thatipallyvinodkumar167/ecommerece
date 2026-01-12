import React, { useState } from "react";
import {
  Box,
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Typography,
  Stack,
  IconButton,
  Drawer,
} from "@mui/material";
import { SlidersHorizontal, ChevronDown, X } from "lucide-react";

const categories = [
  { value: "all", label: "All Products" },
  { value: "men", label: "Men" },
  { value: "women", label: "Women" },
  { value: "jewelry", label: "Jewelry" },
];

const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "price-low", label: "Price: Low to High" },
  { value: "price-high", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
  { value: "newest", label: "Newest" },
];

const priceRanges = [
  { label: "All", range: [0, 2000] },
  { label: "Under ₹100", range: [0, 100] },
  { label: "₹100 - ₹300", range: [100, 300] },
  { label: "₹300 - ₹500", range: [300, 500] },
  { label: "₹500+", range: [500, 2000] },
];

const ProductFilter = ({ filters, onFilterChange, productCount }) => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const handleCategoryChange = (category) => {
    onFilterChange({ ...filters, category });
  };

  const handleSortChange = (sortBy) => {
    onFilterChange({ ...filters, sortBy });
  };

  const handlePriceChange = (range) => {
    onFilterChange({ ...filters, priceRange: range });
  };

  const handleRatingChange = (rating) => {
    onFilterChange({ ...filters, rating });
  };

  const clearFilters = () => {
    onFilterChange({
      category: "all",
      priceRange: [0, 2000],
      rating: 0,
      sortBy: "featured",
    });
  };

  const hasActiveFilters =
    filters.category !== "all" ||
    filters.priceRange[0] !== 0 ||
    filters.priceRange[1] !== 2000 ||
    filters.rating > 0;

  return (
    <Box mb={4}>
      {/* Mobile Toggle */}
      <Box display={{ xs: "flex", md: "none" }} justifyContent="space-between" mb={2}>
        <Button
          startIcon={<SlidersHorizontal size={18} />}
          variant="outlined"
          onClick={() => setIsMobileOpen(true)}
          sx={{ textTransform: "none", position: "relative" }}
        >
          Filters
          {hasActiveFilters && (
            <Box
              component="span"
              sx={{
                width: 8,
                height: 8,
                bgcolor: "#B8860B",
                borderRadius: "50%",
                position: "absolute",
                top: 8,
                right: 8,
              }}
            />
          )}
        </Button>
        <Typography variant="body2" color="text.secondary">
          {productCount} products
        </Typography>
      </Box>

      {/* Desktop Filters */}
      <Box
        sx={{
          border: "1px solid #ccc",
          borderRadius: 2,
          p: { xs: 2, md: 3 },
          display: { xs: "none", md: "block" },
        }}
      >
        <Stack
          direction={{ xs: "column", md: "row" }}
          spacing={2}
          alignItems="center"
          justifyContent="space-between"
        >
          {/* Categories */}
          <Stack direction="row" spacing={1} flexWrap="wrap">
            {categories.map((cat) => (
              <Button
                key={cat.value}
                onClick={() => handleCategoryChange(cat.value)}
                variant={filters.category === cat.value ? "contained" : "outlined"}
                size="small"
                sx={{
                  textTransform: "none",
                  "&:hover": { bgcolor: "#B8860B", color: "#000" },
                }}
              >
                {cat.label}
              </Button>
            ))}
          </Stack>

          {/* Sort */}
          <FormControl size="small" sx={{ minWidth: 160 }}>
            <InputLabel>Sort By</InputLabel>
            <Select
              value={filters.sortBy}
              label="Sort By"
              onChange={(e) => handleSortChange(e.target.value)}
            >
              {sortOptions.map((option) => (
                <MenuItem key={option.value} value={option.value}>
                  {option.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Stack>

        {/* Price & Rating */}
        <Stack
          direction={{ xs: "column", md: "row" }}
          spacing={2}
          alignItems="center"
          justifyContent="space-between"
          mt={2}
          borderTop="1px solid #ccc"
          pt={2}
        >
          <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap">
            <Typography variant="body2" color="text.secondary">
              Price:
            </Typography>
            {priceRanges.map((price) => (
              <Button
                key={price.label}
                size="small"
                variant={
                  filters.priceRange[0] === price.range[0] &&
                  filters.priceRange[1] === price.range[1]
                    ? "contained"
                    : "outlined"
                }
                onClick={() => handlePriceChange(price.range)}
                sx={{ textTransform: "none", "&:hover": { bgcolor: "#B8860B", color: "#000" } }}
              >
                {price.label}
              </Button>
            ))}
          </Stack>

          <Stack direction="row" spacing={1} alignItems="center">
            <Typography variant="body2" color="text.secondary">
              Rating:
            </Typography>
            {[0, 4, 4.5].map((rating) => (
              <Button
                key={rating}
                size="small"
                variant={filters.rating === rating ? "contained" : "outlined"}
                onClick={() => handleRatingChange(rating)}
                sx={{ textTransform: "none", "&:hover": { bgcolor: "#B8860B", color: "#000" } }}
              >
                {rating === 0 ? "All" : `${rating}+ ★`}
              </Button>
            ))}
          </Stack>

          {hasActiveFilters && (
            <Button
              startIcon={<X size={14} />}
              size="small"
              variant="outlined"
              color="error"
              onClick={clearFilters}
              sx={{ textTransform: "none" }}
            >
              Clear Filters
            </Button>
          )}

          <Box display={{ xs: "none", md: "block" }}>
            <Typography variant="body2" color="text.secondary">
              {productCount} products
            </Typography>
          </Box>
        </Stack>
      </Box>

      {/* Mobile Drawer */}
      <Drawer anchor="left" open={isMobileOpen} onClose={() => setIsMobileOpen(false)}>
        <Box sx={{ width: 280, p: 3 }}>
          <Stack direction="row" justifyContent="space-between" mb={2}>
            <Typography variant="h6">Filters</Typography>
            <IconButton onClick={() => setIsMobileOpen(false)}>
              <X />
            </IconButton>
          </Stack>

          {/* Categories */}
          <Stack direction="column" spacing={1} mb={2}>
            {categories.map((cat) => (
              <Button
                key={cat.value}
                onClick={() => handleCategoryChange(cat.value)}
                variant={filters.category === cat.value ? "contained" : "outlined"}
                size="small"
                sx={{ textTransform: "none" }}
              >
                {cat.label}
              </Button>
            ))}
          </Stack>

          {/* Price */}
          <Typography variant="subtitle2" mb={1}>
            Price
          </Typography>
          <Stack direction="row" spacing={1} flexWrap="wrap" mb={2}>
            {priceRanges.map((price) => (
              <Button
                key={price.label}
                size="small"
                variant={
                  filters.priceRange[0] === price.range[0] &&
                  filters.priceRange[1] === price.range[1]
                    ? "contained"
                    : "outlined"
                }
                onClick={() => handlePriceChange(price.range)}
                sx={{ textTransform: "none", "&:hover": { bgcolor: "#B8860B", color: "#000" } }}
              >
                {price.label}
              </Button>
            ))}
          </Stack>

          {/* Rating */}
          <Typography variant="subtitle2" mb={1}>
            Rating
          </Typography>
          <Stack direction="row" spacing={1} flexWrap="wrap" mb={2}>
            {[0, 4, 4.5].map((rating) => (
              <Button
                key={rating}
                size="small"
                variant={filters.rating === rating ? "contained" : "outlined"}
                onClick={() => handleRatingChange(rating)}
                sx={{ textTransform: "none", "&:hover": { bgcolor: "#B8860B", color: "#000" } }}
              >
                {rating === 0 ? "All" : `${rating}+ ★`}
              </Button>
            ))}
          </Stack>

          {/* Sort */}
          <FormControl size="small" fullWidth sx={{ mb: 2 }}>
            <InputLabel>Sort By</InputLabel>
            <Select
              value={filters.sortBy}
              label="Sort By"
              onChange={(e) => handleSortChange(e.target.value)}
            >
              {sortOptions.map((option) => (
                <MenuItem key={option.value} value={option.value}>
                  {option.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          {hasActiveFilters && (
            <Button
              startIcon={<X size={14} />}
              variant="outlined"
              color="error"
              fullWidth
              onClick={clearFilters}
              sx={{ textTransform: "none" }}
            >
              Clear Filters
            </Button>
          )}
        </Box>
      </Drawer>
    </Box>
  );
};

export default ProductFilter;
