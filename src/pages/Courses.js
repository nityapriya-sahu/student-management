import React, { useContext, useState } from "react";
import {
  Typography,
  Box,
  Grid,
  TextField,
  Button,
  Paper,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
} from "@mui/material";

import { DataContext } from "../contexts/DataContext";

import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

/**
 * Courses Page
 * Allows admin/staff to add, delete, and view courses.
 * Data is stored in localStorage using DataContext.
 */
const Courses = () => {
  // Grab course data and update methods from context
  const { courses, setCourses } = useContext(DataContext);

  // Initial form state for adding a course
  const [form, setForm] = useState({
    name: "",
    code: "",
    description: "",
  });

  // Handle input changes for the form fields
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Add new course
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.code || !form.description) {
      toast.error("Please fill all fields");
      return;
    }

    const updatedCourses = [
      ...courses,
      {
        id: Date.now(),
        ...form,
      },
    ];

    setCourses(updatedCourses);
    localStorage.setItem("courses", JSON.stringify(updatedCourses)); // Also store in localStorage
    toast.success("Course added successfully!");

    // Reset form
    setForm({ name: "", code: "", description: "" });
  };

  // Delete course by ID
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this course?")) {
      const updated = courses.filter((course) => course.id !== id);
      setCourses(updated);
      localStorage.setItem("courses", JSON.stringify(updated));
      toast.info("Course deleted");
    }
  };

  return (
    <Box>
      {/* Toast Popup Container */}
      <ToastContainer position="top-right" autoClose={3000} />

      {/* Page Title */}
      <Typography variant="h4" gutterBottom>
        Manage Courses
      </Typography>

      {/* Course Form */}
      <Paper elevation={3} sx={{ padding: 3, mb: 4 }}>
        <Typography variant="h6" gutterBottom>
          Add New Course
        </Typography>
        <Box component="form" onSubmit={handleSubmit}>
          <Grid container spacing={2}>
            {/* Course Name */}
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Course Name"
                name="name"
                value={form.name}
                onChange={handleChange}
              />
            </Grid>

            {/* Course Code */}
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Course Code"
                name="code"
                value={form.code}
                onChange={handleChange}
              />
            </Grid>

            {/* Course Description */}
            <Grid item xs={12}>
              <TextField
                fullWidth
                multiline
                minRows={3}
                label="Description"
                name="description"
                value={form.description}
                onChange={handleChange}
              />
            </Grid>

            {/* Submit Button */}
            <Grid item xs={12} sm={6}>
              <Button
                variant="contained"
                color="primary"
                type="submit"
                fullWidth
              >
                Add Course
              </Button>
            </Grid>
          </Grid>
        </Box>
      </Paper>

      {/* List of Courses */}
      <Paper elevation={2}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Course Name</TableCell>
              <TableCell>Course Code</TableCell>
              <TableCell>Description</TableCell>
              <TableCell align="center">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {courses.length === 0 ? (
              <TableRow>
                <TableCell colSpan={4} align="center">
                  No courses available.
                </TableCell>
              </TableRow>
            ) : (
              courses.map((course) => (
                <TableRow key={course.id}>
                  <TableCell>{course.name}</TableCell>
                  <TableCell>{course.code}</TableCell>
                  <TableCell>{course.description}</TableCell>
                  <TableCell align="center">
                    <Button
                      color="error"
                      onClick={() => handleDelete(course.id)}
                    >
                      Delete
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </Paper>
    </Box>
  );
};

export default Courses;
