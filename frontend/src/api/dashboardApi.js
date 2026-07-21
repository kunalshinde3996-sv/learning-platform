import axiosClient from "./axiosClient";

export const getStudentDashboard = async () => {
  const res = await axiosClient.get("/dashboard/student");
  return res.data.data;
};

export const getInstructorDashboard = async () => {
  const res = await axiosClient.get("/dashboard/instructor");
  return res.data.data;
};