import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  Home, Users, Bell, DollarSign, Star, Package, CheckCircle, Clock,
  MapPin, Calendar, Heart, MessageSquare, AlertTriangle, ChevronRight, Settings, Loader
} from 'lucide-react';

// --- PRODUCTION SETUP PLACEHOLDERS (UPDATE THESE) ---
// You will replace this with your actual 'api.js' import and your CONFIG.
const API_BASE_URL = "http://localhost:8000/api/"; // <-- Replace with your real API URL
const api = axios.create({ baseURL: API_BASE_URL });

// This must be the ID of the currently logged-in Host User.
// In production, this would come from your Authentication Context.
const AUTH_HOST_ID = 'host_001_example'; 
// ---------------------------------------------------


// --- HOST DATA FETCHING HOOK (Production Logic) ---
const useHostApi = (hostId) => {
  const [data, setData] = useState({
    profile: {},
    packages: [],
    requests: [],
    bookings: [],
    reviews: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    if (!hostId || hostId === 'host_001_example') {
        console.warn("Using placeholder HOST_ID. Data fetching will likely fail or return mock data if not properly configured.");
    }
    
    try {
      // 1. Fetch Host Profile and Packages in parallel
      const [profileResponse, packagesResponse] = await Promise.all([
        api.get(`/hosts/${hostId}/`), // Fetch profile using the User's ID
        api.get(`/travel-packages/`, { params: { host: hostId } }), // Fetch packages owned by this host
      ]);

      const packages = packagesResponse.data || [];
      const packageIds = packages.map(p => p.id).join(',');
      
      // 2. Fetch Requests, Bookings, and Reviews in parallel (based on Host/Package IDs)
      const [requestsResponse, bookingsResponse, reviewsResponse] = await Promise.all([
        // Special Arrangement Requests: Filter by packages belonging to this host and needing approval (approved=false)
        api.get(`/special-arrangement-requests/`, { params: { package_ids: packageIds, approved: false } }),
        
        // Bookings: Filter confirmed/pending bookings for this host's packages
        api.get(`/bookings/`, { params: { package_ids: packageIds, status__in: 'Confirmed,Pending' } }),
        
        // Reviews: Reviews left for this host (based on reviewed_user)
        api.get(`/reviews/`, { params: { reviewed_user: hostId } }),
      ]);

      setData({
        profile: profileResponse.data,
        packages: packages,
        requests: requestsResponse.data,
        bookings: bookingsResponse.data,
        reviews: reviewsResponse.data,
      });

    } catch (err) {
      console.error("API Fetch Error:", err);
      setError("Failed to load data. Check API configuration and network.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [hostId]); // Re-run on hostId change

  // Function to handle the approval action
  const handleApproveRequest = async (requestId) => {
    try {
      // REAL API CALL: POST action to approve the special arrangement request
      // Assuming your viewset has a custom action: /special-arrangement-requests/{id}/approve/
      await api.post(`/special-arrangement-requests/${requestId}/approve/`);
      
      // After success, re-fetch all data to update the dashboard immediately
      alert(`Special arrangement request ${requestId} approved successfully!`);
      fetchData(); 

    } catch (err) {
      console.error(`Error approving request ${requestId}:`, err.response?.data || err.message);
      alert('Approval failed. Check server logs.');
    }
  };

  return { ...data, loading, error, refetchData: fetchData, handleApproveRequest };
};


// --- PRESENTATIONAL COMPONENTS (Reusable Structure) ---

const KPI_Card = ({ title, value, icon: Icon, colorClass, desc }) => (
  <div className={`bg-white p-6 rounded-xl shadow-lg border-b-4 ${colorClass} transition hover:shadow-xl`}>
    <div className="flex items-center justify-between">
      <h3 className="text-sm font-semibold text-gray-500 uppercase">{title}</h3>
      <Icon className={`w-6 h-6 ${colorClass.replace('border-b-4', 'text')}`} />
    </div>
    <div className="mt-1">
      <p className="text-3xl font-bold text-gray-900">{value}</p>
      {desc && <p className="text-xs text-gray-500 mt-1">{desc}</p>}
    </div>
  </div>
);

const SectionContainer = ({ title, children, icon: Icon, actionText, onAction }) => (
  <div className="bg-white p-6 rounded-xl shadow-lg mb-8">
    <div className="flex justify-between items-center border-b pb-3 mb-4">
      <h2 className="text-xl font-bold text-gray-800 flex items-center">
        <Icon className="w-5 h-5 mr-2 text-indigo-600" />
        {title}
      </h2>
      {actionText && (
        <button
          onClick={onAction}
          className="text-sm text-indigo-600 font-medium hover:underline flex items-center"
        >
          {actionText} <ChevronRight className='w-4 h-4 ml-1'/>
        </button>
      )}
    </div>
    {children}
  </div>
);

const RequestCard = ({ request, onApprove }) => (
  <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center space-y-3 md:space-y-0">
    <div className='flex-1 min-w-0'>
      {/* Access nested fields as defined in your SpecialArrangementRequestSerializer and TravelPackageSerializer */}
      <p className="font-bold text-yellow-800 truncate">
        {request.guest?.email || 'Guest Unknown'} ({request.guests_count} Guests)
      </p>
      <p className="text-sm text-gray-600">
        Slot: <span className="font-medium">{request.slot?.start_date} - {request.slot?.end_date}</span>
      </p>
      <p className="text-xs text-gray-500 mt-1">
        <MessageSquare className='w-3 h-3 inline mr-1'/> Note: {request.note}
      </p>
    </div>
    <div className='flex items-center space-x-3'>
        <button
            onClick={() => onApprove(request.id)}
            className="bg-green-600 text-white px-3 py-1 rounded-lg text-sm font-semibold hover:bg-green-700 transition shadow-md flex items-center"
        >
            <CheckCircle className='w-4 h-4 mr-1'/> Approve
        </button>
        <button
            onClick={() => console.log(`Rejecting ${request.id}`)}
            className="bg-red-500 text-white px-3 py-1 rounded-lg text-sm font-semibold hover:bg-red-600 transition shadow-md"
        >
            Reject
        </button>
    </div>
  </div>
);


// --- MAIN DASHBOARD COMPONENT ---

const HostDashboard = () => {
  const { profile, packages, requests, bookings, reviews, loading, error, handleApproveRequest } = useHostApi(AUTH_HOST_ID);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen bg-gray-50">
        <Loader className="animate-spin w-8 h-8 mr-3 text-indigo-600"/>
        <p className="text-lg font-semibold text-indigo-600">Loading live data from backend...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-10 bg-red-100 text-red-800 border-l-4 border-red-500 m-8 rounded-lg">
        <h2 className="font-bold text-xl">Connection Error</h2>
        <p className="mt-2">{error}</p>
        <p className="mt-4 text-sm">Please ensure your Django backend is running and the API_BASE_URL is correct.</p>
      </div>
    );
  }

  // Calculated Metrics (using real fetched data structure)
  const upcomingGuests = bookings.filter(b => b.status === 'Confirmed').reduce((sum, b) => sum + b.guests_count, 0);
  const totalPackages = packages.length;
  // Note: profile.total_reviews comes from HostProfileSerializer
  const totalReviews = profile.total_reviews || 0; 
  const averageRating = profile.rating ? profile.rating.toFixed(1) : 0;
  
  const hostDisplayName = profile.user?.email.split('@')[0] || "Your Profile";

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8 font-inter">
      <header className="mb-8 border-b pb-4 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 flex items-center">
            <Home className='w-6 h-6 mr-3 text-indigo-600'/> My Village Operations
          </h1>
          <p className="text-gray-500 mt-1">Welcome back, **{hostDisplayName}**. Manage your bookings and capacity.</p>
        </div>
        <div className='bg-indigo-100 text-indigo-700 px-4 py-2 rounded-full text-sm font-semibold flex items-center'>
            <Star className='w-4 h-4 mr-2 fill-indigo-700'/> {profile.verified ? 'Verified' : 'Unverified'} Host ({averageRating})
        </div>
      </header>

      {/* --- KPI SECTION --- */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <KPI_Card
          title="Upcoming Guests"
          value={upcomingGuests}
          icon={Users}
          colorClass="border-b-4 border-indigo-500"
          desc="Confirmed guests expected soon."
        />
        <KPI_Card
          title="Pending Requests"
          value={requests.length}
          icon={Bell}
          colorClass="border-b-4 border-yellow-500 text-yellow-700"
          desc="Overflow/Special arrangements needing approval."
        />
        <KPI_Card
          title="Total Packages"
          value={totalPackages}
          icon={Package}
          colorClass="border-b-4 border-teal-500"
          desc="Active experience packages listed."
        />
        <KPI_Card
          title="Avg. Rating"
          value={averageRating}
          icon={Star}
          colorClass="border-b-4 border-pink-500"
          desc={`Based on ${totalReviews} guest reviews.`}
        />
      </div>

      {/* --- PENDING ACTIONS: SPECIAL ARRANGEMENTS (CRITICAL) --- */}
      <SectionContainer title="Action Required: Special Arrangement Requests" icon={AlertTriangle}>
        <p className="text-gray-600 mb-4 text-sm">
          These guests requested capacity beyond standard availability (e.g., extra beds). **Approve** to create the final booking and notify the guest.
        </p>
        {requests.length > 0 ? (
          <div className="space-y-4">
            {requests.map(req => (
              <RequestCard key={req.id} request={req} onApprove={handleApproveRequest} />
            ))}
          </div>
        ) : (
          <p className="text-green-600 p-4 bg-green-50 rounded-lg flex items-center font-medium">
            <CheckCircle className='w-5 h-5 mr-2'/> No pending special arrangement requests!
          </p>
        )}
      </SectionContainer>

      {/* --- BOOKINGS AND GUEST MANAGEMENT --- */}
      <SectionContainer title="Upcoming Bookings & Guest List" icon={Calendar}>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Guest</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Room Type</th>
                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Guests</th>
                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Safety Logic</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {bookings.map(booking => (
                <tr key={booking.id} className={booking.status !== 'Confirmed' ? 'bg-indigo-50/50' : ''}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {booking.guest?.email || 'Guest ID: ' + booking.guest?.id}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    <span className="text-xs font-bold uppercase text-indigo-500">{booking.room_type}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-center text-sm text-gray-600">
                    {booking.guests_count}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-center text-sm">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${booking.status.includes('Confirmed') ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                      {booking.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-center text-sm">
                    {booking.family_only && <span title="Family Only" className="inline-block bg-blue-100 text-blue-700 rounded-full px-2 py-0.5 text-xs mr-1">Family</span>}
                    {booking.female_only && <span title="Female Only" className="inline-block bg-pink-100 text-pink-700 rounded-full px-2 py-0.5 text-xs">Female</span>}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <a href={`/chat/${booking.guest?.id}`} className="text-indigo-600 hover:text-indigo-900 mr-3">
                      <MessageSquare className='w-4 h-4 inline'/> Chat
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionContainer>
      
      {/* --- PACKAGE & REVIEW MANAGEMENT --- */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <SectionContainer title="Review Snapshot" icon={Star} actionText="View All Reviews">
              <p className="text-gray-600 mb-3 text-sm">Latest feedback from your guests:</p>
              <div className='space-y-3'>
                  {reviews.length > 0 ? reviews.map(review => (
                      <div key={review.id} className='p-3 border rounded-lg'>
                          <div className='flex items-center justify-between text-sm'>
                              <span className='font-semibold text-gray-800'>{review.reviewer?.email || 'Guest'}</span>
                              <span className={`text-xs font-bold ${review.rating < 4 ? 'text-red-500' : 'text-green-500'}`}>{review.rating}/5 <Star className='w-3 h-3 inline fill-current'/></span>
                          </div>
                          <p className='text-xs text-gray-600 mt-1 italic line-clamp-2'>"{review.comment}"</p>
                      </div>
                  )) : (
                    <p className="text-gray-500 text-sm">No reviews yet.</p>
                  )}
              </div>
          </SectionContainer>
          <SectionContainer title="Package & Inventory Management" icon={Settings} actionText="Manage All Packages">
              <p className="text-gray-600 mb-3 text-sm">Quick access to manage your current offerings and capacity slots.</p>
              <div className='space-y-3'>
                  {packages.map(pkg => (
                      <div key={pkg.id} className='flex justify-between items-center p-3 border rounded-lg bg-indigo-50'>
                          <div className='min-w-0'>
                            <p className='font-semibold text-indigo-700 truncate'>{pkg.title}</p>
                            <p className='text-xs text-indigo-500 flex items-center'>
                                <MapPin className='w-3 h-3 mr-1'/> {pkg.location} | <DollarSign className='w-3 h-3 ml-2 mr-1'/> ₹{pkg.price_per_person}
                            </p>
                          </div>
                          <button onClick={() => console.log(`Editing ${pkg.id}`)} className='text-indigo-600 hover:text-indigo-900 text-sm font-medium'>
                            Edit Package
                          </button>
                      </div>
                  ))}
              </div>
              <button onClick={() => console.log("Creating new package...")} className='mt-4 w-full text-center bg-indigo-500 text-white py-2 rounded-lg hover:bg-indigo-600 transition font-semibold text-sm'>
                  + Create New Experience Package
              </button>
          </SectionContainer>
      </div>

    </div>
  );
};

export default HostDashboard;
