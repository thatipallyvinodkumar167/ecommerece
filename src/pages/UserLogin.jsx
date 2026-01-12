import React, { useState } from "react";
import {
  Box,
  Container,
  Typography,
  TextField,
  Button,
  Alert,
  Paper,
  Link,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [forgotPasswordMode, setForgotPasswordMode] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (forgotPasswordMode) {
      // Forgot Password flow
      try {
        const res = await fetch(`https://vogstya/user-forgot-password`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email }),
        });
        const data = await res.json();

        if (res.ok) {
          setSuccess(`Password reset link sent to ${email}`);
        } else {
          setError(data.message || "Email not registered");
        }
      } catch (err) {
        console.error(err);
        setError("Something went wrong. Please try again.");
      }
      return;
    }

    // Normal login flow
    try {
      const res = await fetch(`https://vogstya/user-login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();

      if (res.ok) {
        // Login successful
        setSuccess("Login successful!");
        // Optionally store JWT or user data
        localStorage.setItem("user", JSON.stringify(data.user));

        // Redirect after 1 second
        setTimeout(() => navigate("/"), 1000);
      } else {
        setError(data.message || "Invalid credentials");
      }
    } catch (err) {
      console.error(err);
      setError("Something went wrong. Please try again.");
    }
  };

  return (
    <Container maxWidth="sm">
      <Paper sx={{ p: 4, mt: 6, borderRadius: 3, boxShadow: 5 }}>
        <Typography variant="h4" fontWeight={700} mb={3} textAlign="center">
          {forgotPasswordMode ? "Forgot Password" : "Login"}
        </Typography>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}

        <form onSubmit={handleLogin}>
          <TextField
            label="Email"
            type="email"
            fullWidth
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            sx={{ mb: 3 }}
          />

          {!forgotPasswordMode && (
            <TextField
              label="Password"
              type="password"
              fullWidth
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              sx={{ mb: 1 }}
            />
          )}

          {!forgotPasswordMode && (
            <Box sx={{ textAlign: "right", mb: 3 }}>
              <Link
                component="button"
                variant="body2"
                onClick={() => {
                  setForgotPasswordMode(true);
                  setError("");
                  setSuccess("");
                  setPassword("");
                }}
              >
                Forgot Password?
              </Link>
            </Box>
          )}

          <Button
            type="submit"
            variant="contained"
            color="primary"
            fullWidth
            sx={{ py: 1.5, fontWeight: 600, mb: 2 }}
          >
            {forgotPasswordMode ? "Send Reset Link" : "Login"}
          </Button>

          {!forgotPasswordMode && (
            <Box sx={{ textAlign: "center" }}>
              <Typography variant="body2">
                Don't have an account?{" "}
                <Link href="/user-register" underline="hover">
                  Register
                </Link>
              </Typography>
            </Box>
          )}

          {forgotPasswordMode && (
            <Box sx={{ textAlign: "center" }}>
              <Link
                component="button"
                variant="body2"
                onClick={() => {
                  setForgotPasswordMode(false);
                  setError("");
                  setSuccess("");
                }}
              >
                Back to Login
              </Link>
            </Box>
          )}
        </form>
      </Paper>
    </Container>
  );
};

export default Login;
