import React, { useContext, useState, useEffect } from "react";
import {
  Typography,
  Box,
  Grid,
  TextField,
  Button,
  Paper,
  Checkbox,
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
 * Attendance Page
 * Allows marking present students on a given date,
 * saves attendance in localStorage based on date.
 */
const Attendance = () => {
  const { students } = useContext(DataContext); // All students
  const [date, setDate] = useState(""); // Attendance date
  const [presentIds, setPresentIds] = useState([]); // IDs of present students

  // Load existing attendance for selected date (if any)
  useEffect(() => {
    if (date) {
      const saved =
        JSON.parse(localStorage.getItem(`attendance-${date}`)) || [];
      setPresentIds(saved);
    } else {
      setPresentIds([]);
    }
  }, [date]);

  // Toggle checkbox on student row
  const toggleAttendance = (studentId) => {
    setPresentIds((prevIds) =>
      prevIds.includes(studentId)
        ? prevIds.filter((id) => id !== studentId)
        : [...prevIds, studentId]
    );
  };

  // Save attendance to localStorage
  const saveAttendance = () => {
    if (!date) {
      toast.error("Please select a date");
      return;
    }
    localStorage.setItem(`attendance-${date}`, JSON.stringify(presentIds));
    toast.success("Attendance saved successfully!");
  };

  return (
    <Box>
      <ToastContainer />
      <Typography variant="h4" gutterBottom>
        Attendance Management
      </Typography>

      {/* Attendance Date Picker and Save Button */}
      <Paper elevation={3} sx={{ padding: 3, mb: 4 }}>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <TextField
              label="Select Date"
              type="date"
              fullWidth
              InputLabelProps={{
                shrink: true,
              }}
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <Button
              variant="contained"
              color="primary"
              sx={{ mt: { xs: 2, sm: 0 } }}
              fullWidth
              onClick={saveAttendance}
            >
              Save Attendance
            </Button>
          </Grid>
        </Grid>
      </Paper>

      {/* Table of Students */}
      <Paper elevation={2}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Present</TableCell>
              <TableCell>Name</TableCell>
              <TableCell>Roll No</TableCell>
              <TableCell>Course</TableCell>
              <TableCell>Year</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {students.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} align="center">
                  No students found
                </TableCell>
              </TableRow>
            ) : (
              students.map((student) => (
                <TableRow key={student.id}>
                  <TableCell>
                    <Checkbox
                      checked={presentIds.includes(student.id)}
                      onChange={() => toggleAttendance(student.id)}
                    />
                  </TableCell>
                  <TableCell>{student.name}</TableCell>
                  <TableCell>{student.rollNo}</TableCell>
                  <TableCell>{student.course}</TableCell>
                  <TableCell>{student.year}</TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </Paper>
    </Box>
  );
};

export default Attendance;
