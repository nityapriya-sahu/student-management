import React, { createContext, useEffect, useState } from "react";
import { getData, setData, removeData } from "../utils/storage";

// Create AuthContext for global access
export const AuthContext = createContext();

/**
 * AuthProvider
 * Provides authentication logic to the app
 */
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); // Logged-in user

  // On component mount, check if user session exists
  useEffect(() => {
    const sessionUser = getData("sessionUser");
    if (sessionUser) {
      setUser(sessionUser);
    }
  }, []);

  /**
   * Login mechanism
   * Checks localStorage for user credentials
   */
  const login = ({ email, password }) => {
    const users = getData("users", []);
    const matchedUser = users.find(
      (u) =>
        (u.email === email || u.username === email) && u.password === password
    );

    if (matchedUser) {
      setUser(matchedUser);
      setData("sessionUser", matchedUser);
      return true;
    }

    return false;
  };

  /**
   * Logout user and clear session
   */
  const logout = () => {
    setUser(null);
    removeData("sessionUser");
  };

  /**
   * Register/Signup new user
   * Adds user to localStorage
   */
  const signUp = (newUser) => {
    const users = getData("users", []);
    const exists = users.find(
      (u) => u.email === newUser.email || u.username === newUser.username
    );

    if (exists) {
      return false; // Prevent duplicate
    }

    const newUserList = [...users, newUser];
    setData("users", newUserList);
    return true;
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, signUp }}>
      {children}
    </AuthContext.Provider>
  );
};
