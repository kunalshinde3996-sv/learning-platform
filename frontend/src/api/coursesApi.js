import axiosClient from "./axiosClient";

export const getCourses = async () => {
  const res = await axiosClient.get("/courses");
  return res.data.data.courses;
};
