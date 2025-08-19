import React, { useContext } from "react";
import {
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  MenuItem,
  Box,
} from "@mui/material";
import { useFormik } from "formik";
import * as Yup from "yup";
import { AuthContext } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Signup = () => {
  const { signUp } = useContext(AuthContext);
  const navigate = useNavigate();

  // Validation Schema
  const validationSchema = Yup.object({
    name: Yup.string().required("Name is required"),
    email: Yup.string()
      .email("Enter a valid email")
      .required("Email is required"),
    password: Yup.string()
      .min(4, "Minimum 4 characters")
      .required("Password is required"),
    role: Yup.string()
      .oneOf(["admin", "staff", "student"])
      .required("Select a role"),
  });

  // Formik instance
  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      password: "",
      role: "student",
    },
    validationSchema,
    onSubmit: (values) => {
      const newUser = {
        ...values,
        id: Date.now(),
      };

      signUp(newUser);
      toast.success("Account created successfully!", { autoClose: 1500 });
      setTimeout(() => navigate("/"), 1800);
    },
  });

  return (
    <Container maxWidth="sm">
      <ToastContainer />
      <Paper elevation={3} sx={{ padding: 4, mt: 10 }}>
        <Typography variant="h5" align="center" gutterBottom>
          Create Account
        </Typography>

        <form onSubmit={formik.handleSubmit}>
          <TextField
            fullWidth
            margin="normal"
            label="Full Name"
            name="name"
            value={formik.values.name}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={!!formik.touched.name && !!formik.errors.name}
            helperText={formik.touched.name && formik.errors.name}
          />

          <TextField
            fullWidth
            margin="normal"
            label="Email Address"
            name="email"
            value={formik.values.email}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={!!formik.touched.email && !!formik.errors.email}
            helperText={formik.touched.email && formik.errors.email}
          />

          <TextField
            fullWidth
            margin="normal"
            type="password"
            label="Password"
            name="password"
            value={formik.values.password}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={!!formik.touched.password && !!formik.errors.password}
            helperText={formik.touched.password && formik.errors.password}
          />

          <TextField
            fullWidth
            select
            margin="normal"
            label="Role"
            name="role"
            value={formik.values.role}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={!!formik.touched.role && !!formik.errors.role}
            helperText={formik.touched.role && formik.errors.role}
          >
            <MenuItem value="student">Student</MenuItem>
            <MenuItem value="staff">Staff</MenuItem>
            <MenuItem value="admin">Admin</MenuItem>
          </TextField>

          <Box sx={{ mt: 2, display: "flex", flexDirection: "column", gap: 1 }}>
            <Button type="submit" variant="contained" fullWidth>
              Sign Up
            </Button>
            <Button
              variant="text"
              color="secondary"
              onClick={() => navigate("/")}
            >
              Already have an account? Log In
            </Button>
          </Box>
        </form>
      </Paper>
    </Container>
  );
};

export default Signup;
