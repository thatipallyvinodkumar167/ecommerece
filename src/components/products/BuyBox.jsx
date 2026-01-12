import React from 'react';
import {
  Box,
  Typography,
  Button,
  IconButton,
  Divider,
  Stack
} from '@mui/material';
import {
  Add,
  Remove,
  ShoppingCart,
  FlashOn,
  Share,
  CompareArrows
} from '@mui/icons-material';

const BuyBox = ({
  price,
  quantity,
  onQuantityChange,
  onAddToCart,
  onBuyNow,
  onShare
}) => {
  return (
    <Box sx={{ border: '1px solid #d5d9d9', borderRadius: 2, p: 2.5 }}>
      <Typography variant="h5" sx={{ fontWeight: 700 }}>
        ₹{price.toFixed(2)}
      </Typography>

      <Typography sx={{ color: '#007600', mt: 1 }}>In Stock</Typography>

      <Box sx={{ mt: 2 }}>
        <Typography fontSize={13}>Quantity:</Typography>
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <IconButton onClick={() => onQuantityChange(Math.max(1, quantity - 1))}>
            <Remove />
          </IconButton>
          <Typography>{quantity}</Typography>
          <IconButton onClick={() => onQuantityChange(quantity + 1)}>
            <Add />
          </IconButton>
        </Box>
      </Box>

      <Button
  fullWidth
  startIcon={<ShoppingCart />}
  onClick={onAddToCart}
  sx={{
    mt: 2,
    bgcolor: "secondary.main",
    color: "#fff",
    "&:hover": {
      bgcolor: "secondary.dark",
    },
  }}
>
  Add to Cart
</Button>


      <Button
  fullWidth
  startIcon={<FlashOn />}
  onClick={onBuyNow}
  sx={{
    mt: 1,
    bgcolor: "primary.main",
    color: "#fff",
    "&:hover": {
      bgcolor: "primary.dark",
    },
  }}
>
  Buy Now
</Button>


      <Divider sx={{ my: 2 }} />

      <Stack direction="row" justifyContent="space-around">
        <Button startIcon={<Share />} onClick={onShare}>Share</Button>
        <Button startIcon={<CompareArrows />}>Compare</Button>
      </Stack>
    </Box>
  );
};

export default BuyBox;
