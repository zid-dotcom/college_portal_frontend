import Base_URL from "./baseUrl";
import axios from "axios";


//
// ---------- STUDENT APIs ----------
//

// Add student
export const addstudentApi = async (data) => {
  return await axios.post(`${Base_URL}/addst`, data);
};

// Get all students
export const getallstudentsApi = async () => {
  return await axios.get(`${Base_URL}/get`);
};

// Get student by ID
export const getstudenbyIdApi = async (_id) => {
  return await axios.get(`${Base_URL}/get/${_id}`);
};

// Update student by ID
export const updatestudentbyIdApi = async (_id, updatedData) => {
  return await axios.put(`${Base_URL}/edit/${_id}`, updatedData);
};

// Delete student
export const deletestudentAPI = async (_id) => {
  return await axios.delete(`${Base_URL}/delete/${_id}`);
};


//
// ---------- TEACHER APIs ----------
//

// Add teacher
export const addteacherApi = async (data) => {
  return await axios.post(`${Base_URL}/addt`, data);
};

// Get all teachers
export const getallteachersApi = async () => {
  return await axios.get(`${Base_URL}/gett`);
};

// Get teacher by ID
export const getteacherbyIdApi = async (_id) => {
  return await axios.get(`${Base_URL}/gett/${_id}`);
};

// Update teacher
export const updateteacherbyIdApi = async (_id, updatedData) => {
  return await axios.put(`${Base_URL}/editt/${_id}`, updatedData);
};

// Delete teacher
export const deleteteacherAPI = async (_id) => {
  return await axios.delete(`${Base_URL}/deletet/${_id}`);
};