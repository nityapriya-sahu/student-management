import React, { createContext, useEffect, useState } from "react";
import { getData, setData } from "../utils/storage";

// Create DataContext to manage system-wide data
export const DataContext = createContext();

/**
 * DataProvider
 * Provides global access to student, teacher, and course data.
 */
export const DataProvider = ({ children }) => {
  // 👨‍🎓 Student State
  const [students, setStudents] = useState([]);

  // 📘 Courses State
  const [courses, setCourses] = useState([]);

  // 👩‍🏫 Teachers State
  const [teachers, setTeachers] = useState([]);

  /**
   * Load persistent data from localStorage on mount
   */
  useEffect(() => {
    setStudents(getData("students", []));
    setCourses(getData("courses", []));
    setTeachers(getData("teachers", []));
  }, []);

  // ----------------------
  // 👨‍🎓 STUDENT METHODS
  // ----------------------

  /**
   * Add new student
   * @param {object} student
   */
  const addStudent = (student) => {
    const updated = [...students, student];
    setStudents(updated);
    setData("students", updated);
  };

  /**
   * Update student by ID
   * @param {string|number} id
   * @param {object} updatedStudent
   */
  const updateStudent = (id, updatedStudent) => {
    const updated = students.map((s) => (s.id === id ? updatedStudent : s));
    setStudents(updated);
    setData("students", updated);
  };

  /**
   * Delete student by ID
   * @param {string|number} id
   */
  const deleteStudent = (id) => {
    const updated = students.filter((s) => s.id !== id);
    setStudents(updated);
    setData("students", updated);
  };

  // ----------------------
  // 👩‍🏫 TEACHER METHODS
  // ----------------------

  /**
   * Add teacher
   * @param {object} teacher
   */
  const addTeacher = (teacher) => {
    const updated = [...teachers, teacher];
    setTeachers(updated);
    setData("teachers", updated);
  };

  /**
   * Delete teacher
   * @param {string|number} id
   */
  const deleteTeacher = (id) => {
    const updated = teachers.filter((t) => t.id !== id);
    setTeachers(updated);
    setData("teachers", updated);
  };

  // ----------------------
  // 📘 COURSE METHODS
  // ----------------------

  /**
   * Add course
   * @param {object} course
   */
  const addCourse = (course) => {
    const updated = [...courses, course];
    setCourses(updated);
    setData("courses", updated);
  };

  /**
   * Delete course
   * @param {string|number} id
   */
  const deleteCourse = (id) => {
    const updated = courses.filter((c) => c.id !== id);
    setCourses(updated);
    setData("courses", updated);
  };

  return (
    <DataContext.Provider
      value={{
        // Students
        students,
        addStudent,
        updateStudent,
        deleteStudent,

        // Courses
        courses,
        setCourses,
        addCourse,
        deleteCourse,

        // Teachers
        teachers,
        setTeachers,
        addTeacher,
        deleteTeacher,
      }}
    >
      {children}
    </DataContext.Provider>
  );
};
