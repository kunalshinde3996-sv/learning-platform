import { Suspense, lazy } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { getToken, getRoleFromToken } from "../utils/auth";

const StudentDashboard = lazy(() => import("../pages/StudentDashboard/StudentDashboard.jsx"));
const InstructorDashboard = lazy(() => import("../pages/InstructorDashboard/InstructorDashboard.jsx"));

function ProtectedRoute({ children }) {
  const location = useLocation();
  const token = getToken();

  if (!token) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  if (children) {
    return <Suspense fallback={null}>{children}</Suspense>;
  }

  const role = getRoleFromToken();
  return (
    <Suspense fallback={null}>
      {role === "instructor" ? <InstructorDashboard /> : <StudentDashboard />}
    </Suspense>
  );
}

export default ProtectedRoute;
