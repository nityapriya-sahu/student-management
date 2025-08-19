import React, { useState, useEffect, useContext, useRef } from "react";
import {
  Box,
  Typography,
  Paper,
  TextField,
  Button,
  List,
  ListItem,
  ListItemText,
  Divider,
} from "@mui/material";

import { AuthContext } from "../contexts/AuthContext";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

/**
 * Chat Page
 * A simple internal chat system stored in localStorage.
 * Messages are tagged with user name and timestamp.
 */
const Chat = () => {
  const { user } = useContext(AuthContext);

  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const messageEndRef = useRef(null);

  // Load messages on mount from localStorage
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("chat-messages")) || [];
    setMessages(saved);
  }, []);

  // Auto-scroll to bottom on new message
  useEffect(() => {
    messageEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Handle sending a message
  const handleSend = () => {
    if (!message.trim()) {
      toast.error("Cannot send empty message");
      return;
    }

    const newMessage = {
      id: Date.now(),
      sender: user?.name || "Anonymous",
      role: user?.role || "user",
      content: message.trim(),
      timestamp: new Date().toLocaleString(),
    };

    const updated = [...messages, newMessage];
    setMessages(updated);
    localStorage.setItem("chat-messages", JSON.stringify(updated));
    setMessage("");
  };

  return (
    <Box>
      <ToastContainer />
      <Typography variant="h4" gutterBottom>
        Internal Chat & Support
      </Typography>

      {/* Chat Box */}
      <Paper
        elevation={3}
        sx={{
          padding: 2,
          minHeight: 400,
          maxHeight: 500,
          overflowY: "auto",
          mb: 2,
        }}
      >
        {messages.length === 0 ? (
          <Typography>No messages yet. Start a conversation!</Typography>
        ) : (
          <List>
            {messages.map((msg) => (
              <Box key={msg.id}>
                <ListItem alignItems="flex-start">
                  <ListItemText
                    primary={
                      <>
                        <strong>{msg.sender}</strong> ({msg.role}) —{" "}
                        {msg.timestamp}
                      </>
                    }
                    secondary={msg.content}
                  />
                </ListItem>
                <Divider />
              </Box>
            ))}
            {/* Auto-scroll anchor */}
            <div ref={messageEndRef}></div>
          </List>
        )}
      </Paper>

      {/* Message Input */}
      <Box display="flex" gap={2}>
        <TextField
          fullWidth
          label="Type your message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
        />
        <Button variant="contained" color="primary" onClick={handleSend}>
          Send
        </Button>
      </Box>
    </Box>
  );
};

export default Chat;
