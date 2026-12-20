import { lazy, Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";

const AboutUs = lazy(() => import("./Pages/AboutUs/AboutUs.jsx"));
const AccountBalance = lazy(() => import("./Pages/AccountBalance/AccountBalance.jsx"));
const AccountVerification = lazy(() => import("./Pages/AccountVerification/AccountVerification.jsx"));
const AddFunds = lazy(() => import("./Pages/AddFund/AddFund.jsx"));
const CampaignDetails = lazy(() => import("./Pages/CampaignDetails/CampaignDetails.jsx"));
const ContactUs = lazy(() => import("./Pages/ContactUs/ContactUs.jsx"));
const CorporateGiveaway = lazy(() => import("./Pages/CorporateGiveaway/CorporateGiveaway.jsx"));
const CreateCampaign = lazy(() => import("./Pages/CreateCampaign/CreateCampaign.jsx"));
const DirectGiveaway = lazy(() => import("./Pages/DirectGiveaway/DirectGiveaway.jsx"));
const DistributionHistory = lazy(() => import("./Pages/DistributionHistory/DistributionHistory.jsx"));
const Faq = lazy(() => import("./Pages/Faq/Faq.jsx"));
const HelpSupport = lazy(() => import("./Pages/HelpSupport/HelpSupport.jsx"));
const HomePage = lazy(() => import("./Pages/HomePage/HomePage.jsx"));
const HowItWorks = lazy(() => import("./Pages/HowItWorks/HowItWorks.jsx"));
const Login = lazy(() => import("./Pages/Login/Login.jsx"));
const ManageCampaign = lazy(() => import("./Pages/ManageCampaign/ManageCampaign.jsx"));
const MyAllocations = lazy(() => import("./Pages/MyAllocations/MyAllocations.jsx"));
const MyCampaigns = lazy(() => import("./Pages/MyCampaigns/MyCampaigns.jsx"));
const MyGiveawayID = lazy(() => import("./Pages/MyGiveawayID/MyGiveawayID.jsx"));
const Notifications = lazy(() => import("./Pages/Notification/Notification.jsx"));
const Partnership = lazy(() => import("./Pages/Paternship/Paternship.jsx"));
const PrivacyPolicy = lazy(() => import("./Pages/PrivacyPolicy/PrivacyPolicy.jsx"));
const ProfileSettings = lazy(() => import("./Pages/ProfileSettings/ProfileSettings.jsx"));
const RandomGiveaway = lazy(() => import("./Pages/RandomGiveaway/RandomGiveaway.jsx"));
const ReceivedGiveaway = lazy(() => import("./Pages/ReceivedGiveaway/ReceivedGiveaway.jsx"));
const SavedCampaigns = lazy(() => import("./Pages/SavedCampaigns/SavedCampaigns.jsx"));
const SignUp = lazy(() => import("./Pages/SignUp/SignUp.jsx"));
const Sponsorship = lazy(() => import("./Pages/Sponsorship/Sponsorship.jsx"));
const SupportTickets = lazy(() => import("./Pages/SupportTicket/SupportTicket.jsx"));
const Terms = lazy(() => import("./Pages/Terms/Terms.jsx"));
const Transactions = lazy(() => import("./Pages/Transactions/Transactions.jsx"));
const UserDashboard = lazy(() => import("./Pages/UserDashboard/UserDashboard.jsx"));
const WithdrawFunds = lazy(() => import("./Pages/WithdrawFunds/WithdrawFunds.jsx"));

const routes = [
  ["/", HomePage],
  ["/about", AboutUs],
  ["/account-balance", AccountBalance],
  ["/account-verification", AccountVerification],
  ["/add-funds", AddFunds],
  ["/campaigns/new", CreateCampaign],
  ["/campaigns/:campaignId/manage", ManageCampaign],
  ["/campaigns/:campaignId", CampaignDetails],
  ["/contact", ContactUs],
  ["/corporate-giveaway", CorporateGiveaway],
  ["/direct-giveaway", DirectGiveaway],
  ["/distribution-history", DistributionHistory],
  ["/faq", Faq],
  ["/help", HelpSupport],
  ["/how-it-works", HowItWorks],
  ["/login", Login],
  ["/my-allocations", MyAllocations],
  ["/my-campaigns", MyCampaigns],
  ["/my-giveaway-id", MyGiveawayID],
  ["/notifications", Notifications],
  ["/partnership", Partnership],
  ["/privacy", PrivacyPolicy],
  ["/profile-settings", ProfileSettings],
  ["/random-giveaway", RandomGiveaway],
  ["/received-giveaway", ReceivedGiveaway],
  ["/saved-campaigns", SavedCampaigns],
  ["/register", SignUp],
  ["/sponsorship", Sponsorship],
  ["/support-tickets", SupportTickets],
  ["/terms", Terms],
  ["/transactions", Transactions],
  ["/user-dashboard", UserDashboard],
  ["/withdraw-funds", WithdrawFunds],
];

export default function App() {
  return (
    <Suspense fallback={<div className="page-loading" role="status">Loading page…</div>}>
      <Routes>
        {routes.map(([path, Page]) => (
          <Route key={path} path={path} element={<Page />} />
        ))}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  );
}
