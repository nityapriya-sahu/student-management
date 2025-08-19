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
 * Students Page with Toast Notifications
 *  - Shows toast success on add and delete operations
 */
const Students = () => {
  const { students, addStudent, deleteStudent } = useContext(DataContext);

  const [form, setForm] = useState({
    name: "",
    rollNo: "",
    email: "",
    course: "",
    year: "",
  });

  // Update form input fields
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Add new student with validation & toast
  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !form.name ||
      !form.rollNo ||
      !form.email ||
      !form.course ||
      !form.year
    ) {
      toast.error("Please fill all fields");
      return;
    }

    addStudent({
      ...form,
      id: Date.now(),
      status: "active",
    });
    toast.success("Student added successfully!");

    setForm({
      name: "",
      rollNo: "",
      email: "",
      course: "",
      year: "",
    });
  };

  // Delete student with confirmation & toast
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this student?")) {
      deleteStudent(id);
      toast.info("Student deleted");
    }
  };

  return (
    <Box>
      {/* Toast Container to display all toast messages */}
      <ToastContainer position="top-right" autoClose={3000} />

      <Typography variant="h4" gutterBottom>
        Manage Students
      </Typography>

      <Paper elevation={3} sx={{ padding: 3, mb: 4 }}>
        <Typography variant="h6" gutterBottom>
          Add New Student
        </Typography>
        <Box component="form" onSubmit={handleSubmit}>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6} md={4}>
              <TextField
                fullWidth
                label="Full Name"
                name="name"
                value={form.name}
                onChange={handleChange}
              />
            </Grid>

            <Grid item xs={12} sm={6} md={4}>
              <TextField
                fullWidth
                label="Roll No"
                name="rollNo"
                value={form.rollNo}
                onChange={handleChange}
              />
            </Grid>

            <Grid item xs={12} sm={6} md={4}>
              <TextField
                fullWidth
                label="Email"
                name="email"
                value={form.email}
                onChange={handleChange}
              />
            </Grid>

            <Grid item xs={12} sm={6} md={4}>
              <TextField
                fullWidth
                label="Course"
                name="course"
                value={form.course}
                onChange={handleChange}
              />
            </Grid>

            <Grid item xs={12} sm={6} md={4}>
              <TextField
                fullWidth
                label="Year"
                name="year"
                value={form.year}
                onChange={handleChange}
              />
            </Grid>

            <Grid item xs={12} sm={6} md={4}>
              <Button
                variant="contained"
                color="primary"
                type="submit"
                fullWidth
                sx={{ height: "100%" }}
              >
                Add Student
              </Button>
            </Grid>
          </Grid>
        </Box>
      </Paper>

      <Paper elevation={2}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Name</TableCell>
              <TableCell>Roll No</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Course</TableCell>
              <TableCell>Year</TableCell>
              <TableCell>Status</TableCell>
              <TableCell align="center">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {students.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} align="center">
                  No students found.
                </TableCell>
              </TableRow>
            ) : (
              students.map((stu) => (
                <TableRow key={stu.id}>
                  <TableCell>{stu.name}</TableCell>
                  <TableCell>{stu.rollNo}</TableCell>
                  <TableCell>{stu.email}</TableCell>
                  <TableCell>{stu.course}</TableCell>
                  <TableCell>{stu.year}</TableCell>
                  <TableCell>{stu.status}</TableCell>
                  <TableCell align="center">
                    <Button color="error" onClick={() => handleDelete(stu.id)}>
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

export default Students;
