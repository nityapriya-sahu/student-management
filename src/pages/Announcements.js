import React, { useState, useEffect } from "react";
import {
  Typography,
  Box,
  Paper,
  TextField,
  Button,
  List,
  ListItem,
  ListItemText,
  Divider,
} from "@mui/material";

import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

/**
 * Announcements Page
 * Admins can add announcements/title + message.
 * Stored using localStorage.
 */
const Announcements = () => {
  // State to hold announcement input
  const [announcement, setAnnouncement] = useState({ title: "", message: "" });

  // List of all announcements
  const [list, setList] = useState([]);

  // Load announcements from localStorage on component mount
  useEffect(() => {
    const savedData = JSON.parse(localStorage.getItem("announcements")) || [];
    setList(savedData);
  }, []);

  // Handle input change for title or message
  const handleChange = (e) => {
    const { name, value } = e.target;
    setAnnouncement((prev) => ({ ...prev, [name]: value }));
  };

  // Handle form submission to add new announcement
  const handlePost = () => {
    const { title, message } = announcement;

    // Validate input
    if (!title || !message) {
      toast.error("Both title and message are required");
      return;
    }

    const newPost = {
      id: Date.now(),
      title,
      message,
      date: new Date().toLocaleString(),
    };

    const updated = [newPost, ...list];
    setList(updated);
    localStorage.setItem("announcements", JSON.stringify(updated));
    toast.success("Announcement posted");

    // Clear form
    setAnnouncement({ title: "", message: "" });
  };

  return (
    <Box>
      <ToastContainer />
      {/* Page Header */}
      <Typography variant="h4" gutterBottom>
        Announcements & Notices
      </Typography>

      {/* Form Section */}
      <Paper elevation={3} sx={{ padding: 3, mb: 4 }}>
        <Typography variant="h6" gutterBottom>
          Post New Announcement
        </Typography>
        <TextField
          name="title"
          label="Title"
          fullWidth
          margin="normal"
          value={announcement.title}
          onChange={handleChange}
        />
        <TextField
          name="message"
          label="Message"
          fullWidth
          multiline
          rows={4}
          margin="normal"
          value={announcement.message}
          onChange={handleChange}
        />
        <Button
          variant="contained"
          color="primary"
          onClick={handlePost}
          sx={{ mt: 2 }}
        >
          Post
        </Button>
      </Paper>

      {/* Announcements List */}
      <Paper elevation={2} sx={{ padding: 2 }}>
        <Typography variant="h6" gutterBottom>
          Recent Announcements
        </Typography>

        {list.length === 0 ? (
          <Typography>No announcements posted yet.</Typography>
        ) : (
          <List>
            {list.map((item) => (
              <Box key={item.id}>
                <ListItem alignItems="flex-start">
                  <ListItemText
                    primary={<strong>{item.title}</strong>}
                    secondary={
                      <>
                        <Typography variant="body2" color="text.secondary">
                          {item.message}
                        </Typography>
                        <Typography
                          variant="caption"
                          display="block"
                          sx={{ mt: 1 }}
                        >
                          Posted on: {item.date}
                        </Typography>
                      </>
                    }
                  />
                </ListItem>
                <Divider variant="inset" component="li" />
              </Box>
            ))}
          </List>
        )}
      </Paper>
    </Box>
  );
};

export default Announcements;
