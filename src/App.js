import React, { useState, useEffect } from 'react';
import { Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Import Stripe components
import { Elements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';

// Import your global styles
import './App.css';

// Import all of your page components
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './components/Home';
import Login from './components/Login';
import Register from './components/Register';
import AuctionCalendar from './components/AuctionCalendar';
import Auctiondetail from './components/Auctiondetail';
import UploadAsset from './components/UploadAsset';
import CurrencyConverter from './components/CurrencyConverter';
import DocumentManager from './components/DocumentManager';
import RiskAssessment from './components/RiskAssessment';
import ConciergeServices from './components/ConciergeServices';
import FraudProtection from './components/FraudProtection';
import Recommendations from './components/Recommendations';
import PaymentCheckout from './components/PaymentCheckout'; // <--- NEW IMPORT

// Load Stripe with your publishable key
// Ensure REACT_APP_STRIPE_PUBLISHABLE_KEY is set in your .env.local file in the frontend root
const stripePromise = loadStripe(process.env.REACT_APP_STRIPE_PUBLISHABLE_KEY);

function App() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    try {
      const loggedInUser = localStorage.getItem('user');
      if (loggedInUser) {
        setUser(JSON.parse(loggedInUser));
      }
    } catch (error) {
      console.error("Error parsing user data from local storage:", error);
      localStorage.removeItem('user');
    }
  }, []);

  useEffect(() => {
    if (!user && location.pathname !== '/login' && location.pathname !== '/register') {
      navigate('/login');
    }
  }, [user, location.pathname, navigate]);

  return (
    <div className="App" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Header user={user} setUser={setUser} />
      
      <main style={{ flexGrow: 1, paddingTop: '80px', background: '#f0f2f5' }}>
        {/* Wrap Routes with Elements to provide Stripe context */}
        {/* This makes Stripe's CardElement and useStripe/useElements hooks available */}
        <Elements stripe={stripePromise}>
          <Routes>
            {/* Public Routes - Accessible to everyone */}
            <Route path="/login" element={<Login setUser={setUser} />} />
            <Route path="/register" element={<Register />} />
            
            {/* Protected Routes - Only render if a user is logged in */}
            {user ? (
              <>
                <Route path="/" element={<Home />} />
                <Route path="/home" element={<Home />} />
                
                <Route path="/calendar" element={<AuctionCalendar user={user} />} />
                <Route path="/auction/:id" element={<Auctiondetail user={user} />} />
                <Route path="/upload-asset" element={<UploadAsset user={user} />} />
                <Route path="/currency" element={<CurrencyConverter />} />
                <Route path="/documents" element={<DocumentManager />} />
                <Route path="/risk" element={<RiskAssessment />} />
                <Route path="/concierge" element={<ConciergeServices />} />
                <Route path="/security" element={<FraudProtection />} />
                <Route path="/recommendations" element={<Recommendations />} />
                <Route path="/payment-checkout" element={<PaymentCheckout user={user} />} /> {/* <--- NEW ROUTE */}
              </>
            ) : (
              <Route path="*" element={<Login setUser={setUser} />} />
            )}
          </Routes>
        </Elements> {/* <--- CLOSE ELEMENTS */}
      </main>
      
      <Footer />
      
      <ToastContainer
        position="bottom-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
    </div>
  );
}

export default App;