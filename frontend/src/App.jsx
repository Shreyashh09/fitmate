import "./App.css";
import Home from "./pages/Home";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  Outlet,
} from "react-router-dom";
import Login from "./pages/Login/Login";
import { AuthProvider, useAuth } from "./context/AuthContext";
import Signup from "./pages/SignUp/Signup";
import Navbar from "./components/Navbar";
import ForgotPassword from "./pages/ForgotPassword";
import WorkoutPage from "./pages/WorkoutPage";
import Profile from "./pages/Profile";
import DietPlan from "./pages/DietPlan";
import OnboardingForm from "./pages/OnboardingPage";
import CalorieTracker from "./pages/CalorieTracker";
import "./theme.css";

function ProtectedRoute() {
  const { currentUser } = useAuth();
  return currentUser ? <Outlet /> : <Navigate to="/login" replace />;
}
function App() {
  return (
    <>
      <Router>
        <AuthProvider>
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/login" element={<Login />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route element={<ProtectedRoute />}>
              <Route path="/profile" element={<Profile />} />
              <Route path="/workout" element={<WorkoutPage />} />
              <Route path="/dietplan" element={<DietPlan />} />
              <Route path="/onboarding" element={<OnboardingForm />} />
              <Route path="/calorie-tracker" element={<CalorieTracker />} />
            </Route>
          </Routes>
        </AuthProvider>
      </Router>
    </>
  );
}

export default App;
