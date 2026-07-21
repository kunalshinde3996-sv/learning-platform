import StudentDashboard from "./pages/StudentDashboard/StudentDashboard.jsx";
import InstructorDashboard from "./pages/InstructorDashboard/InstructorDashboard.jsx";

function getRoleFromToken() {
  const token = localStorage.getItem("token");
  if (!token) return null;

  try {
    const payload = token.split(".")[1];
    const decoded = JSON.parse(atob(payload.replace(/-/g, "+").replace(/_/g, "/")));
    return decoded.role || null;
  } catch (error) {
    console.error("Failed to decode token:", error);
    return null;
  }
}

function App() {
  const role = getRoleFromToken();
  return role === "instructor" ? <InstructorDashboard /> : <StudentDashboard />;
}

export default App;
