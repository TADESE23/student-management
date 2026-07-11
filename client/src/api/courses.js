import axios from "axios";

// Get course details
export const getCourse = async (id) => {
  return axios.get(
    `${process.env.REACT_APP_API || "http://localhost:5500"}/api/courses/${id}`
  );
};

// List enrolled students for a course
export const listEnrolledStudents = async (course_id) => {
  return axios.get(
    `${
      process.env.REACT_APP_API || "http://localhost:5500"
    }/api/courses/${course_id}/students`
  );
};

// Existing functions
export const createCourse = async (data) =>
  axios.post(
    `${process.env.REACT_APP_API || "http://localhost:5500"}/api/courses`,
    data
  );
export const listCourses = async () =>
  axios.get(
    `${process.env.REACT_APP_API || "http://localhost:5500"}/api/courses`
  );
export const listInstructorCourses = async (instructor_id) =>
  axios.get(
    `${
      process.env.REACT_APP_API || "http://localhost:5500"
    }/api/instructors/${instructor_id}/courses`
  );
export const updateCourse = async (id, data) =>
  axios.put(
    `${process.env.REACT_APP_API || "http://localhost:5500"}/api/courses/${id}`,
    data
  );
export const deleteCourse = async (id) =>
  axios.delete(
    `${process.env.REACT_APP_API || "http://localhost:5500"}/api/courses/${id}`
  );
export const assignInstructor = async (course_id, instructor_id) =>
  axios.post(
    `${
      process.env.REACT_APP_API || "http://localhost:5500"
    }/api/courses/${course_id}/assign`,
    { instructor_id }
  );
