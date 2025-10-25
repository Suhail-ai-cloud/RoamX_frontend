
// App.js
import { useState, Suspense, lazy } from "react";
import { BrowserRouter as Router, Routes, Route, Outlet } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";

// Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Sidebar from "./components/dashboard/Sidebar";
import PrivateRoute from "./routes/PrivateRoute";

// Loader Skeleton
const Loader = () => (
  <div style={{ textAlign: "center", marginTop: "2rem" }}>
    <p>Loading...</p>
  </div>
);

// Lazy-loaded Pages
const Home = lazy(() => import("./pages/Home"));
const Packages = lazy(() => import("./pages/Packages"));
const PackageDetail = lazy(() => import("./pages/PackageDetail"));
const MyBookings = lazy(() => import("./pages/Bookings"));
const Profile = lazy(() => import("./pages/Profile"));
const SOS = lazy(() => import("./pages/SOS"));
const Payments = lazy(() => import("./pages/Payments"));
const Insurance = lazy(() => import("./pages/Insurance"));
const Login = lazy(() => import("./pages/Login"));
const Register = lazy(() => import("./pages/Register"));
const RefundPage = lazy(() => import("./components/dashboard/RefundPage"));
const GlobalSearch = lazy(() => import("./pages/GlobalSearch"));
const SearchResults = lazy(() => import("./pages/SearchResults"));
const Notification = lazy(() => import("./pages/Notification"));
const Wishlist = lazy(() => import("./pages/Wishlist"));
const ChatList = lazy(() => import("./pages/ChatList"));
const ChatDetail = lazy(() => import("./pages/ChatDetail"));

// Dashboard Pages
const Promotions = lazy(() => import("./components/dashboard/Promotions"));
const Overview = lazy(() => import("./components/dashboard/Overview"));
const HostPackages = lazy(() => import("./components/dashboard/Packages"));
const HostPackageDetail = lazy(() => import("./components/dashboard/PackageDetail"));
const HostBookings = lazy(() => import("./components/dashboard/Bookings"));
const Earnings = lazy(() => import("./components/dashboard/Earnings"));

function App() {
  const [user, setUser] = useState(null);

  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Navbar />
          <main style={{ minHeight: "80vh" }}>
            <Suspense fallback={<Loader />}>
              <Routes>
                {/* Public Routes */}
                <Route path="/" element={<Home />} />
                <Route path="/packages" element={<Packages />} />
                <Route path="/packages/:id" element={<PackageDetail />} />
                <Route path="/bookings" element={<MyBookings />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/sos" element={<SOS />} />
                <Route path="/payments" element={<Payments />} />
                <Route path="/insurance" element={<Insurance />} />
                <Route path="/RefundPage" element={<RefundPage />} />
                <Route path="/GlobalSearch" element={<GlobalSearch />} />
                <Route path="/search-results" element={<SearchResults />} />
                <Route path="/notifications" element={<Notification />} />
                <Route path="/Wishlist" element={<Wishlist />} />
                <Route path="Promotions" element={<Promotions />} />
               

                {/* Chat Routes */}
                <Route path="/chats" element={<ChatList />} />
                <Route path="/chat/:receiverId" element={<ChatDetail />} />

                {/* Auth Routes */}
                <Route path="/login" element={<Login setUser={setUser} />} />
                <Route path="/register" element={<Register />} />

                {/* Host Dashboard Routes */}
                <Route
                  path="/host-dashboard"
                  element={
                    <PrivateRoute>
                      <div className="app-container" style={{ display: "flex" }}>
                        <Sidebar />
                        <Outlet />
                      </div>
                    </PrivateRoute>
                  }
                >
                  <Route path="overview" element={<Overview />} />
                  <Route path="packages" element={<HostPackages />} />
                  <Route path="packages/:id/:tab?" element={<HostPackageDetail />} />
                  <Route path="bookings" element={<HostBookings />} />
                  <Route path="earnings" element={<Earnings />} />
                 
                </Route>
              </Routes>
            </Suspense>
          </main>
          <Footer />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
