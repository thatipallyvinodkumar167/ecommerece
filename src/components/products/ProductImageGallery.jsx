import React, { useState } from "react";
import { Box, IconButton, Chip } from "@mui/material";
import { Favorite, FavoriteBorder } from "@mui/icons-material";

const ProductImageGallery = ({
  images = [],
  productTitle,
  inWishlist,
  onToggleWishlist,
  discount,
}) => {
  const [mainImage, setMainImage] = useState(images[0]);
  const [zoom, setZoom] = useState({ active: false, x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoom({ active: true, x, y });
  };

  const handleMouseLeave = () => setZoom({ active: false, x: 0, y: 0 });

  const handleThumbnailClick = (img) => {
    setMainImage(img);
    setZoom({ active: false, x: 0, y: 0 }); // Reset zoom when switching
  };

  return (
    <Box sx={{ display: "flex", gap: 2 }}>
      {/* Thumbnails */}
      <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
        {images.map((img, index) => (
          <Box
            key={index}
            onClick={() => handleThumbnailClick(img)}
            sx={{
              border: mainImage === img ? "2px solid #1976d2" : "1px solid #e0e0e0",
              cursor: "pointer",
              p: 0.5,
              transition: "border 0.2s",
            }}
          >
            <img src={img} alt="" width={70} style={{ display: "block" }} />
          </Box>
        ))}
      </Box>

      {/* Main Image */}
      <Box
        sx={{
          position: "relative",
          border: "1px solid #eee",
          p: 2,
          minWidth: 420,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        {/* Discount badge */}
        {discount && (
          <Chip 
            label={`${discount}% OFF`}
            color="success"
            size="small"
            sx={{ position: "absolute", top: 12, left: 12, zIndex: 2 }}
          />
        )}

        {/* Wishlist */}
        <IconButton
          onClick={onToggleWishlist}
          sx={{
            position: "absolute",
            top: 8,
            right: 8,
            bgcolor: "#fff",
            boxShadow: 1,
            zIndex: 2,
          }}
        >
          {inWishlist ? <Favorite color="error" /> : <FavoriteBorder />}
        </IconButton>

        {/* Image with zoom */}
        <Box
          sx={{
            width: "100%",
            maxWidth: 380,
            height: 380,
            overflow: "hidden",
            cursor: "zoom-in",
          }}
        >
          <img
            key={mainImage} // ✅ key ensures React re-renders new image
            src={mainImage}
            alt={productTitle}
            style={{
              width: zoom.active ? "200%" : "100%",
              height: zoom.active ? "200%" : "100%",
              transform: zoom.active
                ? `translate(-${zoom.x}%, -${zoom.y}%)`
                : "translate(0,0)",
              objectFit: "contain",
              transition: zoom.active ? "none" : "transform 0.3s ease",
            }}
          />
        </Box>
      </Box>
    </Box>
  );
};

export default ProductImageGallery;
