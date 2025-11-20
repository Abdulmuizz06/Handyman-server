import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

// Pages
import Landing from './pages/Landing';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import Services from './pages/Services';
import ArtisanProfile from './pages/ArtisanProfile';
import Booking from './pages/Booking';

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

import NotFound from './pages/NotFound';

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Landing />} />
        <Route path="/auth/login" element={<Login />} />
        <Route path="/auth/register" element={<Register />} />
        <Route path="/services" element={<Services />} />
        <Route path="/artisan/:id" element={<ArtisanProfile />} />
        <Route path="/booking/:artisanId" element={<Booking />} />

        {/* Customer Dashboard Routes */}
        <Route path="/dashboard/customer" element={<CustomerDashboard />} />
        <Route path="/dashboard/customer/profile" element={<CustomerProfile />} />
        <Route path="/dashboard/customer/bookings" element={<CustomerBookings />} />
        <Route path="/dashboard/customer/messages" element={<CustomerMessages />} />
        <Route path="/dashboard/customer/settings" element={<CustomerSettings />} />

        {/* Artisan Dashboard Routes */}
        <Route path="/dashboard/artisan" element={<ArtisanDashboard />} />
        <Route path="/dashboard/artisan/profile" element={<ArtisanProfilePage />} />
        <Route path="/dashboard/artisan/bookings" element={<ArtisanBookings />} />
        <Route path="/dashboard/artisan/messages" element={<ArtisanMessages />} />
        <Route path="/dashboard/artisan/settings" element={<ArtisanSettings />} />

        {/* Catch-all 404 Route */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
