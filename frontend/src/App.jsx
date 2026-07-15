import { Routes, Route } from 'react-router-dom';

function Home() {
  return (
    <div>
      <h1>Online Learning Platform</h1>
      <p>
        Frontend scaffold. Each team member should build their assigned pages
        under <code>src/pages</code> and shared UI under{' '}
        <code>src/components</code>.
      </p>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      {/* Teammates: add your routes here, e.g.
          <Route path="/courses/:id" element={<CoursePage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
      */}
    </Routes>
  );
}

export default App;
