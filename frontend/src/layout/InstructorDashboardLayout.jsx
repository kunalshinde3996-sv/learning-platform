import { useState } from "react";

import InstructorSidebar from "./InstructorSidebar";
import Navbar from "./Navbar";
import InstructorMainContent from "./InstructorMainContent";
import InstructorCourses from "../pages/InstructorCourses";
import Settings from "../pages/Settings";

function InstructorDashboardLayout() {

  const [activePage, setActivePage] = useState("dashboard");

  return (
    <div className="dashboard">

      <InstructorSidebar
        activePage={activePage}
        setActivePage={setActivePage}
      />

      <div className="content">

        <Navbar
          title="Instructor Dashboard"
          roleLabel="Instructor"
        />

        {activePage === "dashboard" && <InstructorMainContent />}

        {activePage === "courses" && <InstructorCourses />}

        {activePage === "settings" && <Settings />}

      </div>

    </div>
  );
}

export default InstructorDashboardLayout;
