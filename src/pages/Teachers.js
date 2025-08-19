import React, { useContext, useState } from "react";
import {
  Typography,
  Box,
  Grid,
  TextField,
  Button,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
} from "@mui/material";

import { DataContext } from "../contexts/DataContext";

import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

/**
 * Teachers Management Page
 * - Admins and staff can view, add, and delete teachers info.
 * - Data is handled via localStorage using DataContext.
 */
const Teachers = () => {
  // Fetch teacher state and updater from context
  const { teachers, setTeachers } = useContext(DataContext);

  // Local state to handle form input
  const [form, setForm] = useState({
    name: "",
    subject: "",
    email: "",
    phone: "",
  });

  // Change handler for inputs
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  // Handle "Add Teacher"
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.subject || !form.email || !form.phone) {
      toast.error("Please fill all fields");
      return;
    }

    const newTeacher = {
      id: Date.now(),
      ...form,
    };

    const updated = [...teachers, newTeacher];
    setTeachers(updated);
    localStorage.setItem("teachers", JSON.stringify(updated));
    toast.success("Teacher added successfully");

    // Reset form
    setForm({
      name: "",
      subject: "",
      email: "",
      phone: "",
    });
  };

  // Handle "Delete Teacher"
  const handleDelete = (id) => {
    if (window.confirm("Are you sure to delete this teacher?")) {
      const updated = teachers.filter((t) => t.id !== id);
      setTeachers(updated);
      localStorage.setItem("teachers", JSON.stringify(updated));
      toast.info("Teacher deleted");
    }
  };

  return (
    <Box>
      <ToastContainer position="top-right" autoClose={3000} />
      <Typography variant="h4" gutterBottom>
        Manage Teachers
      </Typography>

      {/* Form Section */}
      <Paper elevation={3} sx={{ padding: 3, mb: 4 }}>
        <Typography variant="h6" gutterBottom>
          Add New Teacher
        </Typography>

        <Box component="form" onSubmit={handleSubmit}>
          <Grid container spacing={2}>
            {/* Name */}
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Full Name"
                name="name"
                value={form.name}
                onChange={handleChange}
              />
            </Grid>
            {/* Subject */}
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Subject"
                name="subject"
                value={form.subject}
                onChange={handleChange}
              />
            </Grid>
            {/* Email */}
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Email"
                name="email"
                value={form.email}
                onChange={handleChange}
              />
            </Grid>
            {/* Phone */}
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Phone"
                name="phone"
                value={form.phone}
                onChange={handleChange}
              />
            </Grid>

            {/* Add Button */}
            <Grid item xs={12}>
              <Button variant="contained" color="primary" type="submit">
                Add Teacher
              </Button>
            </Grid>
          </Grid>
        </Box>
      </Paper>

      {/* Teachers List Section */}
      <Paper elevation={2}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Full Name</TableCell>
              <TableCell>Subject</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Phone</TableCell>
              <TableCell align="center">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {teachers.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} align="center">
                  No teachers added.
                </TableCell>
              </TableRow>
            ) : (
              teachers.map((teacher) => (
                <TableRow key={teacher.id}>
                  <TableCell>{teacher.name}</TableCell>
                  <TableCell>{teacher.subject}</TableCell>
                  <TableCell>{teacher.email}</TableCell>
                  <TableCell>{teacher.phone}</TableCell>
                  <TableCell align="center">
                    <Button
                      variant="outlined"
                      color="error"
                      onClick={() => handleDelete(teacher.id)}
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

export default Teachers;
