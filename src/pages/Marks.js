import React, { useContext, useState, useEffect } from "react";
import {
  Box,
  Typography,
  Paper,
  Grid,
  TextField,
  Button,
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
 * Marks Management Page
 * Allows admins/staff to select a subject, enter marks for each student,
 * and save them to localStorage.
 */
const Marks = () => {
  const { students } = useContext(DataContext); // Get student data
  const [subject, setSubject] = useState(""); // Subject selected by user
  const [marks, setMarks] = useState({}); // { studentId: mark }

  // Load existing marks for the selected subject if any
  useEffect(() => {
    if (subject) {
      const stored = JSON.parse(localStorage.getItem(`marks-${subject}`)) || {};
      setMarks(stored);
    } else {
      setMarks({});
    }
  }, [subject]);

  // Update mark for a student
  const handleMarkChange = (studentId, value) => {
    setMarks((prev) => ({
      ...prev,
      [studentId]: value,
    }));
  };

  // Save data in localStorage
  const handleSave = () => {
    if (!subject) {
      toast.error("Please enter a subject first");
      return;
    }

    localStorage.setItem(`marks-${subject}`, JSON.stringify(marks));
    toast.success("Marks saved successfully!");
  };

  return (
    <Box>
      <ToastContainer />
      <Typography variant="h4" gutterBottom>
        Marks & Grades Entry
      </Typography>

      {/* Subject Selection */}
      <Paper elevation={3} sx={{ padding: 3, mb: 4 }}>
        <Grid container spacing={2}>
          <Grid item xs={12} md={8}>
            <TextField
              label="Subject Name (e.g. Math, Science)"
              fullWidth
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <Button
              variant="contained"
              color="primary"
              fullWidth
              sx={{ height: "100%" }}
              onClick={handleSave}
            >
              Save Marks
            </Button>
          </Grid>
        </Grid>
      </Paper>

      {/* Student Marks Table */}
      <Paper elevation={2}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Student Name</TableCell>
              <TableCell>Roll No</TableCell>
              <TableCell>Course</TableCell>
              <TableCell>Marks ({subject || "..."})</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {students.length === 0 ? (
              <TableRow>
                <TableCell colSpan={4} align="center">
                  No students found.
                </TableCell>
              </TableRow>
            ) : (
              students.map((student) => (
                <TableRow key={student.id}>
                  <TableCell>{student.name}</TableCell>
                  <TableCell>{student.rollNo}</TableCell>
                  <TableCell>{student.course}</TableCell>
                  <TableCell>
                    <TextField
                      type="number"
                      value={marks[student.id] || ""}
                      onChange={(e) =>
                        handleMarkChange(student.id, e.target.value)
                      }
                      inputProps={{ min: 0, max: 100 }}
                      placeholder="Enter marks"
                    />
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

export default Marks;
