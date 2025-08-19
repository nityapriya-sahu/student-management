import React from "react";
import { Box, Typography, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";

/**
 * NotFound Page (404)
 * Renders when a route does not match any defined page.
 * Displays a message with a back button.
 */
const NotFound = () => {
  const navigate = useNavigate();

  // Handle redirection to dashboard/login
  const handleBack = () => {
    const isLoggedIn = localStorage.getItem("sessionUser");
    navigate(isLoggedIn ? "/dashboard" : "/");
  };

  return (
    <Box
      display="flex"
      flexDirection="column"
      alignItems="center"
      justifyContent="center"
      minHeight="100vh"
      textAlign="center"
      px={2}
    >
      <Typography variant="h3" color="primary" gutterBottom>
        404
      </Typography>
      <Typography variant="h5" gutterBottom>
        Page Not Found
      </Typography>
      <Typography variant="body1" color="text.secondary" mb={4}>
        The page you're looking for doesn't exist or has been moved.
      </Typography>

      <Button variant="contained" size="large" onClick={handleBack}>
        Go Back
      </Button>
    </Box>
  );
};

export default NotFound;
