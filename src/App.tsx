import { Routes, Route } from 'react-router-dom'
import MarketplaceHome from './pages/MarketplaceHome'
import ChooseNeighbourhood from './pages/ChooseNeighbourhood'
import DescribeRepair from './pages/DescribeRepair'
import CompareMatches from './pages/CompareMatches'
import EntryHub from './pages/artisan/EntryHub'
import AccountDetails from './pages/artisan/AccountDetails'
import VerifyContact from './pages/artisan/VerifyContact'
import VerificationHub from './pages/artisan/VerificationHub'
import Tier1Evidence from './pages/artisan/Tier1Evidence'
import Tier1Review from './pages/artisan/Tier1Review'
import Tier1Status from './pages/artisan/Tier1Status'
import Tier1Approved from './pages/artisan/Tier1Approved'
import Tier1Location from './pages/artisan/Tier1Location'
import Tier2Credentials from './pages/artisan/Tier2Credentials'
import Tier2Status from './pages/artisan/Tier2Status'
import Tier3Hub from './pages/artisan/Tier3Hub'
import Tier3InApp from './pages/artisan/Tier3InApp'
import Tier3OniseAssessment from './pages/artisan/Tier3OniseAssessment'
import Tier3Status from './pages/artisan/Tier3Status'
import Chat from './pages/job/Chat'
import Consultation from './pages/job/Consultation'
import ConsultationPaid from './pages/job/ConsultationPaid'
import Quote from './pages/job/Quote'
import QuoteDeclined from './pages/job/QuoteDeclined'
import Materials from './pages/job/Materials'
import MaterialsChat from './pages/job/MaterialsChat'
import MaterialsConfirm from './pages/job/MaterialsConfirm'
import Escrow from './pages/job/Escrow'
import InProgress from './pages/job/InProgress'
import Review from './pages/job/Review'
import PaidOut from './pages/job/PaidOut'
import WriteReview from './pages/job/WriteReview'
import MyJobs from './pages/MyJobs'
import MyReviews from './pages/reviews/MyReviews'
import SavedReview from './pages/reviews/SavedReview'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<MarketplaceHome />} />
      <Route path="/neighbourhood" element={<ChooseNeighbourhood />} />
      <Route path="/describe-repair" element={<DescribeRepair />} />
      <Route path="/compare-matches" element={<CompareMatches />} />
      <Route path="/artisan" element={<EntryHub />} />
      <Route path="/artisan/signup" element={<AccountDetails />} />
      <Route path="/artisan/verify" element={<VerifyContact />} />
      <Route path="/artisan/verification" element={<VerificationHub />} />
      <Route path="/artisan/tier1" element={<Tier1Evidence />} />
      <Route path="/artisan/tier1/review" element={<Tier1Review />} />
      <Route path="/artisan/tier1/status" element={<Tier1Status />} />
      <Route path="/artisan/tier1/approved" element={<Tier1Approved />} />
      <Route path="/artisan/tier1/location" element={<Tier1Location />} />
      <Route path="/artisan/tier2" element={<Tier2Credentials />} />
      <Route path="/artisan/tier2/status" element={<Tier2Status />} />
      <Route path="/artisan/tier3" element={<Tier3Hub />} />
      <Route path="/artisan/tier3/in-app" element={<Tier3InApp />} />
      <Route path="/artisan/tier3/onise-assessment" element={<Tier3OniseAssessment />} />
      <Route path="/artisan/tier3/status" element={<Tier3Status />} />
      <Route path="/jobs" element={<MyJobs />} />
      <Route path="/job/chat" element={<Chat />} />
      <Route path="/job/consultation" element={<Consultation />} />
      <Route path="/job/consultation-paid" element={<ConsultationPaid />} />
      <Route path="/job/quote" element={<Quote />} />
      <Route path="/job/quote-declined" element={<QuoteDeclined />} />
      <Route path="/job/materials" element={<Materials />} />
      <Route path="/job/materials-chat" element={<MaterialsChat />} />
      <Route path="/job/materials-confirm" element={<MaterialsConfirm />} />
      <Route path="/job/escrow" element={<Escrow />} />
      <Route path="/job/in-progress" element={<InProgress />} />
      <Route path="/job/review" element={<Review />} />
      <Route path="/job/paid-out" element={<PaidOut />} />
      <Route path="/job/write-review" element={<WriteReview />} />
      <Route path="/reviews" element={<MyReviews />} />
      <Route path="/reviews/kitchen-tap-repair" element={<SavedReview />} />
    </Routes>
  )
}
