import React, { useContext } from "react";
import { AuthContext } from "../contexts/AuthContext";
import { DataContext } from "../contexts/DataContext";
import { Typography, Grid, Paper, Box } from "@mui/material";

// Optional: You can use chart libraries here like Recharts or Chart.js
// import { LineChart, PieChart } from 'recharts';

/**
 * Dashboard Component
 * This is the main dashboard view after login.
 * It welcomes the user and shows basic statistics like total students and courses.
 */
const Dashboard = () => {
  const { user } = useContext(AuthContext); // Get the logged-in user from context
  const { students } = useContext(DataContext); // Get students list from DataContext (you can pull courses, attendance, etc.)

  const totalStudents = students.length;

  // Optional: You can add additional stats based on stored course/attendance/teacher data.
  // Example placeholder statistics:
  const totalCourses = 8;
  const totalTeachers = 5;
  const attendanceToday = 23;

  return (
    <Box>
      {/* Welcome Header */}
      <Typography variant="h4" gutterBottom>
        Welcome back, {user?.name} 👋
      </Typography>

      <Grid container spacing={2}>
        {/* Summary Cards */}
        <Grid container spacing={2}>
          {/* Total Students */}
          <Grid item xs={12} sm={6} md={3}>
            <Paper elevation={3} sx={{ padding: 3 }}>
              <Typography variant="subtitle1">Total Students</Typography>
              <Typography variant="h5" fontWeight="bold">
                {totalStudents}
              </Typography>
            </Paper>
          </Grid>

          {/* Total Courses */}
          <Grid item xs={12} sm={6} md={3}>
            <Paper elevation={3} sx={{ padding: 3 }}>
              <Typography variant="subtitle1">Total Courses</Typography>
              <Typography variant="h5" fontWeight="bold">
                {totalCourses}
              </Typography>
            </Paper>
          </Grid>

          {/* Total Teachers */}
          <Grid item xs={12} sm={6} md={3}>
            <Paper elevation={3} sx={{ padding: 3 }}>
              <Typography variant="subtitle1">Total Teachers</Typography>
              <Typography variant="h5" fontWeight="bold">
                {totalTeachers}
              </Typography>
            </Paper>
          </Grid>

          {/* Attendance Today */}
          <Grid item xs={12} sm={6} md={3}>
            <Paper elevation={3} sx={{ padding: 3 }}>
              <Typography variant="subtitle1">Attendance Today</Typography>
              <Typography variant="h5" fontWeight="bold">
                {attendanceToday}
              </Typography>
            </Paper>
          </Grid>
        </Grid>
      </Grid>

      {/* Charts (Optional Section) */}
      {/* 
        You can add Recharts or Chart.js to show visual trends.
        Example:
        - Attendance over time (Line Chart)
        - Grade performance (Bar Chart)
        - Fee collection (Pie Chart)
      */}
    </Box>
  );
};

export default Dashboard;
