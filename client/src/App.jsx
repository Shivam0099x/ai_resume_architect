import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import Dashboard from "./pages/Dashboard";
import Template from "./pages/Template";
import AdminPage from "./pages/AdminPage";
import JDAnalyzer from "./components/JDAnalyzer";

const App = () => {
  return (
    <BrowserRouter>

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/template" element={<Template />} />
        <Route path="/admin" element={<AdminPage/>} />
        <Route path="/jdanalyzer" element={<JDAnalyzer/>} />
      </Routes>

    </BrowserRouter>
  );
};

export default App;