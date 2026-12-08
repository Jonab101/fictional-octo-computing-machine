import { Navigate, Route, Routes } from "react-router-dom";
import AboutUs from "./Pages/AboutUs/AboutUs.jsx";
import ContactUs from "./Pages/ContactUs/ContactUs.jsx";
import Faq from "./Pages/Faq/Faq.jsx";
import HomePage from "./Pages/HomePage/HomePage.jsx";
import HowItWorks from "./Pages/HowItWorks/HowItWorks.jsx";
import Login from "./Pages/Login/Login.jsx";
import Notification from "./Pages/Notification/Notification.jsx";
import PrivacyPolicy from "./Pages/PrivacyPolicy/PrivacyPolicy.jsx";
import ProfileSettings from "./Pages/ProfileSettings/ProfileSettings.jsx";
import SignUp from "./Pages/SignUp/SignUp.jsx";
import Terms from "./Pages/Terms/Terms.jsx";

const routes = [
  ["/", HomePage],
  ["/about", AboutUs],
  ["/contact", ContactUs],
  ["/faq", Faq],
  ["/how-it-works", HowItWorks],
  ["/login", Login],
  ["/notifications", Notification],
  ["/privacy", PrivacyPolicy],
  ["/profile-settings", ProfileSettings],
  ["/register", SignUp],
  ["/terms", Terms],
];

export default function App() {
  return (
    <Routes>
      {routes.map(([path, Page]) => (
        <Route key={path} path={path} element={<Page />} />
      ))}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
