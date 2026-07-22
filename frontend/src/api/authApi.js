import axiosClient from "./axiosClient";

export const changePassword = async (currentPassword, newPassword) => {
  const res = await axiosClient.patch("/auth/change-password", {
    currentPassword,
    newPassword,
  });
  return res.data;
};

export const updateProfile = async ({ name, email }) => {
  const res = await axiosClient.patch("/auth/profile", { name, email });
  return res.data.data.user;
};
