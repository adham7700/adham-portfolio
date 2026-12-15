import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import HiddenAnalytics from "./components/HiddenAnalytics";
import HomePage from "./pages/HomePage";
import ProjectsPage from "./pages/ProjectsPage";

function App() {
  return (
    <>
      <Navbar />
      <HiddenAnalytics />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

export default App;
