import { useState } from "react";

import InstructorSidebar from "./InstructorSidebar";
import Navbar from "./Navbar";
import InstructorMainContent from "./InstructorMainContent";

function ComingSoon({ label }) {
  return (
    <main className="main-content">
      <section className="welcome-section">
        <h1>{label}</h1>
        <p>This section is coming soon.</p>
      </section>
    </main>
  );
}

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
          name="Instructor"
          roleLabel="Instructor"
        />

        {activePage === "dashboard" && <InstructorMainContent />}

        {activePage === "courses" && <ComingSoon label="📚 Courses" />}

        {activePage === "settings" && <ComingSoon label="⚙️ Settings" />}

      </div>

    </div>
  );
}

export default InstructorDashboardLayout;
