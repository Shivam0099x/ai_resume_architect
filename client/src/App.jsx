import { BrowserRouter, Routes, Route } from "react-router";
import LoginPage from "./features/auth/pages/LoginPage";
import RegisterPage from "./features/auth/pages/RegisterPage";
import Protected from "./features/auth/components/Protected";
import Home from "./features/interview/pages/Home";
import { AuthProvider } from "./features/auth/auth.context";
import Interview from "./features/interview/pages/Interview";
import { InterviewProvider } from "./features/interview/interview.context";

const App = () => {
  return (
    <AuthProvider>
      <InterviewProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<RegisterPage />} />
            <Route
              path="/"
              element={
                <Protected>
                  <Home />
                </Protected>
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
          </Routes>
        </BrowserRouter>
      </InterviewProvider>
    </AuthProvider>
  );
};

export default App;
