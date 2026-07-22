import axiosClient from "./axiosClient";

export const getQuizByCourse = async (courseId) => {
  const res = await axiosClient.get(`/quiz/${courseId}`);
  return res.data.data.quiz;
};

export const submitQuiz = async (quizId, answers) => {
  const res = await axiosClient.post(`/quiz/${quizId}/submit`, { answers });
  return res.data.data;
};
