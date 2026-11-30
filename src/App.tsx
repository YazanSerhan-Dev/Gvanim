import { Route, Routes } from 'react-router'
import Layout from './components/Layout'
import AdminPage from './pages/AdminPage'
import ComparePage from './pages/ComparePage'
import FamilyColorPage from './pages/FamilyColorPage'
import HomePage from './pages/HomePage'
import MatchPage from './pages/MatchPage'
import NotFoundPage from './pages/NotFoundPage'
import ProDashboardPage from './pages/ProDashboardPage'
import QuestionnairePage from './pages/QuestionnairePage'
import SettlementPage from './pages/SettlementPage'
import WelcomeRequestPage from './pages/WelcomeRequestPage'
import ProfileProvider from './profile/ProfileProvider'

export default function App() {
  return (
    // Every page can read and update the family's answers through useProfile()
    <ProfileProvider>
      <Routes>
        {/* Every page below is shown inside Layout (header + footer) */}
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/questionnaire" element={<QuestionnairePage />} />
          <Route path="/result" element={<FamilyColorPage />} />
          <Route path="/match" element={<MatchPage />} />
          <Route path="/settlements/:id" element={<SettlementPage />} />
          <Route path="/compare" element={<ComparePage />} />
          <Route path="/welcome" element={<WelcomeRequestPage />} />
          <Route path="/pro" element={<ProDashboardPage />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </ProfileProvider>
  )
}
