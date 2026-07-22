import { useState } from "react";

import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

import MainContent from "./Maincontent";

/* We will create these pages next */
import Courses from "../pages/Courses";
import Progress from "../pages/Progress";
import Quiz from "../pages/Quiz";
import Certificates from "../pages/Certificates";
import Profile from "../pages/Profile";
import Settings from "../pages/Settings";

function DashboardLayout() {

  const [activePage, setActivePage] = useState("dashboard");

  return (
    <div className="dashboard">

      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
      />

      <div className="content">

        <Navbar />

        {activePage === "dashboard" && <MainContent />}

        {activePage === "courses" && <Courses />}

        {activePage === "progress" && <Progress />}

        {activePage === "quiz" && (
          <Quiz onViewCertificates={() => setActivePage("certificate")} />
        )}

        {activePage === "certificate" && <Certificates />}

        {activePage === "profile" && <Profile />}

        {activePage === "settings" && <Settings />}

      </div>

    </div>
  );
}

export default DashboardLayout;