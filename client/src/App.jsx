import { BrowserRouter, Routes, Route } from "react-router";
import LoginPage from "./features/auth/pages/LoginPage";
import RegisterPage from "./features/auth/pages/RegisterPage";
import Protected from "./features/auth/components/Protected";
import Home from "./features/interview/pages/Home";
import { AuthProvider } from "./features/auth/auth.context";
import Interview from "./features/interview/pages/Interview";
import { InterviewProvider } from "./features/interview/interview.context";
import Navbar from "./features/auth/components/Navbar"; 
import LandingPage from "./features/auth/components/LandingPage"
import Pricing from "./features/auth/components/Pricing"; 
import ResumeTemplate from "./features/auth/components/ResumeTemplate"; 
import About from "./features/auth/components/About"; 

const App = () => {
  return (
    <AuthProvider>
      <InterviewProvider>
        <BrowserRouter>
          <Navbar /> 
          <main className="pt-16">
            <Routes>
              <Route path="/login" element={<LoginPage />} />
              <Route path="/signup" element={<RegisterPage />} />
              <Route 
                path="/" 
                element={
                  <>
                    <LandingPage />
                    <div id="main-content">
                      <Home />
                    </div>
                  </>
                } 
              />
              
              <Route
                path="/interview/:interviewId"
                element={
                  <Protected>
                    <Interview />
                  </Protected>
                }
              />
              
              {/* Public Pages */}
              <Route path="/pricing" element={<Pricing />} />
              <Route path="/resume-template" element={<ResumeTemplate />} />
              <Route path="/about" element={<About />} />
            </Routes>
          </main>
        </BrowserRouter>
      </InterviewProvider>
    </AuthProvider>
  );
};

export default App;