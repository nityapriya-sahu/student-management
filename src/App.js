import React, { useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";

// Layout components
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import ProtectedRoute from "./components/ProtectedRoute";

// Pages
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import Students from "./pages/Students";
import Courses from "./pages/Courses";
import Teachers from "./pages/Teachers";
import Attendance from "./pages/Attendance";
import Marks from "./pages/Marks";
import Announcements from "./pages/Announcements";
import Chat from "./pages/Chat";
import NotFound from "./pages/NotFound";

import { Box, Toolbar } from "@mui/material";

function App() {
  const location = useLocation();

  const [mobileOpen, setMobileOpen] = useState(false);

  // Used to open/close sidebar in mobile view
  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  // Check if the route is one of the auth pages
  const isAuthPage =
    location.pathname === "/" || location.pathname === "/signup";

  return (
    <Box sx={{ display: "flex" }}>
      {/* Only show Header and Sidebar on protected pages */}
      {!isAuthPage && <Header />}
      {!isAuthPage && <Sidebar />}
      {/* Top App Bar */}
      {/* <Header toggleDrawer={handleDrawerToggle} />

      <Sidebar
        mobileOpen={mobileOpen}
        handleDrawerToggle={handleDrawerToggle}
      /> */}

      {/* Main content area */}
      <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
        {/* Add Toolbar only if Header is present */}
        {!isAuthPage && (
          <Box
            component="main"
            sx={{
              flexGrow: 1,
              p: 3,
              marginLeft: { sm: "240px" }, // Responsive when sidebar is present
            }}
          >
            <Toolbar />
            {/* content */}
          </Box>
        )}
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          {/* Protected Routes */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/students"
            element={
              <ProtectedRoute>
                <Students />
              </ProtectedRoute>
            }
          />
          <Route
            path="/courses"
            element={
              <ProtectedRoute>
                <Courses />
              </ProtectedRoute>
            }
          />
          <Route
            path="/teachers"
            element={
              <ProtectedRoute>
                <Teachers />
              </ProtectedRoute>
            }
          />
          <Route
            path="/attendance"
            element={
              <ProtectedRoute>
                <Attendance />
              </ProtectedRoute>
            }
          />
          <Route
            path="/marks"
            element={
              <ProtectedRoute>
                <Marks />
              </ProtectedRoute>
            }
          />
          <Route
            path="/announcements"
            element={
              <ProtectedRoute>
                <Announcements />
              </ProtectedRoute>
            }
          />
          <Route
            path="/chat"
            element={
              <ProtectedRoute>
                <Chat />
              </ProtectedRoute>
            }
          />

          {/* 404 Page */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Box>
    </Box>
  );
}

export default App;
