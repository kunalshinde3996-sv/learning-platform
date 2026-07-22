import axiosClient from "./axiosClient";

export const getMyCertificates = async () => {
  const res = await axiosClient.get("/certificates/me");
  return res.data.data.certificates;
};

export const getCertificateById = async (id) => {
  const res = await axiosClient.get(`/certificates/${id}`);
  return res.data.data.certificate;
};
