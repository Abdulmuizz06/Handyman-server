import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

// Pages
import Landing from './pages/Landing';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import Services from './pages/Services';
import ArtisanProfile from './pages/ArtisanProfile';
import Booking from './pages/Booking';

// Layouts
import DashboardLayout from './layouts/DashboardLayout';


// Customer Dashboard Pages
import CustomerDashboard from './pages/dashboard/customer/Dashboard';
import CustomerProfile from './pages/dashboard/customer/Profile';
import CustomerBookings from './pages/dashboard/customer/Bookings';
import CustomerMessages from './pages/dashboard/customer/Messages';
import CustomerSettings from './pages/dashboard/customer/Settings';

// Artisan Dashboard Pages
import ArtisanDashboard from './pages/dashboard/artisan/Dashboard';
import ArtisanProfilePage from './pages/dashboard/artisan/Profile';
import ArtisanBookings from './pages/dashboard/artisan/Bookings';
import ArtisanMessages from './pages/dashboard/artisan/Messages';
import ArtisanSettings from './pages/dashboard/artisan/Settings';

import { UserProvider } from './context/userContext';

import NotFound from './pages/NotFound';

const App = () => {
  return (
    <UserProvider>

      <BrowserRouter>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Landing />} />
          <Route path="/auth/login" element={<Login />} />
          <Route path="/auth/register" element={<Register />} />
          <Route path="/services" element={<Services />} />
          <Route path="/artisan/:id" element={<ArtisanProfile />} />
          <Route path="/booking/:artisanId" element={<Booking />} />

          <Route path="/dashboard" element={<DashboardLayout/>}>

            {/* Customer Dashboard Routes */}
            <Route path="customer" element={<CustomerDashboard />} />
            <Route path="customer/profile" element={<CustomerProfile />} />
            <Route path="customer/bookings" element={<CustomerBookings />} />
            <Route path="customer/messages" element={<CustomerMessages />} />
            <Route path="customer/settings" element={<CustomerSettings />} />

            {/* Artisan Dashboard Routes */}
            <Route path="artisan" element={<ArtisanDashboard />} />
            <Route path="artisan/profile" element={<ArtisanProfilePage />} />
            <Route path="artisan/bookings" element={<ArtisanBookings />} />
            <Route path="artisan/messages" element={<ArtisanMessages />} />
            <Route path="artisan/settings" element={<ArtisanSettings />} />
          </Route>


          {/* Catch-all 404 Route */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </UserProvider>
  );
};

export default App;
