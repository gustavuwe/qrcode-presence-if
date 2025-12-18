import { Routes, Route } from "react-router-dom";
import { Dashboard } from "./components/Dashboard";
import { SignIn } from "./components/SignIn";
import { SignUp } from "./components/SignUp";
import { AuthWrapper } from "./components/AuthWrapper";
import { AttendancePage } from "./components/AttendancePage";
import { ProfilePage } from "./components/ProfilePage";
import { SettingsPage } from "./components/SettingsPage";

function App() {
  return (
    <Routes>
      <Route path="/signin" element={<SignIn />} />
      <Route path="/signup" element={<SignUp />} />
      <Route path="/presenca/:qrcodeId" element={<AttendancePage />} />
      <Route
        path="/"
        element={
          <AuthWrapper>
            <Dashboard />
          </AuthWrapper>
        }
      />
      <Route
        path="/profile"
        element={
          <AuthWrapper>
            <ProfilePage />
          </AuthWrapper>
        }
      />
      <Route
        path="/settings"
        element={
          <AuthWrapper>
            <SettingsPage />
          </AuthWrapper>
        }
      />
    </Routes>
  );
}

export default App;
