import React from "react";
import { X, Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "../context/CartContext";
import { Box, Typography, Button, IconButton } from "@mui/material";

const CartSidebar = () => {
  const {
    items,
    isCartOpen,
    setIsCartOpen,
    removeFromCart,
    updateQuantity,
    totalPrice,
    totalItems,
  } = useCart();

  if (!isCartOpen) return null;

  return (
    <>
      {/* Overlay */}
      <Box
        onClick={() => setIsCartOpen(false)}
        sx={{
          position: "fixed",
          inset: 0,
          bgcolor: "rgba(0,0,0,0.45)",
          zIndex: 1200,
        }}
      />

      {/* Sidebar */}
      <Box
        sx={{
          position: "fixed",
          top: 0,
          right: 0,
          width: { xs: "100%", sm: 420 },
          height: "100%",
          bgcolor: "background.paper",
          zIndex: 1300,
          display: "flex",
          flexDirection: "column",
          p: 2.5,
        }}
      >
        {/* Header */}
        <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <ShoppingBag size={22} color="#D4AF37" />
            <Typography variant="h6">
              Your Cart ({totalItems})
            </Typography>
          </Box>
          <IconButton onClick={() => setIsCartOpen(false)}>
            <X size={20} />
          </IconButton>
        </Box>

        {/* Cart Items */}
        <Box sx={{ flex: 1, overflowY: "auto" }}>
          {items.length === 0 ? (
            <Box textAlign="center" mt={8} color="text.secondary">
              <ShoppingBag size={64} />
              <Typography variant="h6" mt={2}>
                Your cart is empty
              </Typography>
              <Typography>Add products to get started</Typography>
            </Box>
          ) : (
            items.map((item) => (
              <Box
                key={`${item.id}-${item.selectedSize}-${item.selectedColor}`}
                sx={{
                  display: "flex",
                  gap: 2,
                  mb: 2,
                  p: 1,
                  border: "1px solid",
                  borderColor: "divider",
                  borderRadius: 1,
                }}
              >
                <Box
                  component="img"
                  src={item.image}
                  sx={{ width: 80, height: 100, objectFit: "cover" }}
                />

                <Box flex={1}>
                  <Typography fontWeight={600}>
                    {item.title || item.name}
                  </Typography>
                  <Typography color="text.secondary">
                    ₹{item.price}
                  </Typography>

                  <Box display="flex" alignItems="center" mt={1} gap={1}>
                    <Button
                      size="small"
                      onClick={() =>
                        updateQuantity(
                          item.id,
                          item.quantity - 1,
                          item.selectedSize,
                          item.selectedColor
                        )
                      }
                    >
                      <Minus size={14} />
                    </Button>

                    <Typography>{item.quantity}</Typography>

                    <Button
                      size="small"
                      onClick={() =>
                        updateQuantity(
                          item.id,
                          item.quantity + 1,
                          item.selectedSize,
                          item.selectedColor
                        )
                      }
                    >
                      <Plus size={14} />
                    </Button>

                    <IconButton
                      color="error"
                      onClick={() =>
                        removeFromCart(
                          item.id,
                          item.selectedSize,
                          item.selectedColor
                        )
                      }
                    >
                      <Trash2 size={16} />
                    </IconButton>
                  </Box>
                </Box>
              </Box>
            ))
          )}
        </Box>

        {/* Footer */}
        {items.length > 0 && (
          <Box borderTop="1px solid #eee" pt={2}>
            <Box display="flex" justifyContent="space-between" mb={1}>
              <Typography>Subtotal</Typography>
              <Typography fontWeight={600}>
                ₹{totalPrice.toFixed(2)}
              </Typography>
            </Box>

            <Button fullWidth variant="contained" sx={{ mb: 1 }}>
              Checkout
            </Button>

            <Button
              fullWidth
              variant="outlined"
              onClick={() => setIsCartOpen(false)}
            >
              Continue Shopping
            </Button>
          </Box>
        )}
      </Box>
    </>
  );
};

export default CartSidebar;
