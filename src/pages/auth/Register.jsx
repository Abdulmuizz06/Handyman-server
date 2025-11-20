import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import MainLayout from '../../layouts/MainLayout';
import Button from '../../components/Button';
import Card, { CardHeader, CardContent } from '../../components/Card';
import Input from '../../components/Input';
import Select from '../../components/Select';
import TextArea from '../../components/TextArea';
import { serviceCategories } from '../../data/artisans';

const Register = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('customer'); // 'customer' or 'artisan'
  const [customerData, setCustomerData] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    location: '',
  });

  const [artisanData, setArtisanData] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    location: '',
    skill: '',
    experience: '',
    priceRange: '',
    bio: '',
  });

  const handleCustomerSubmit = (e) => {
    e.preventDefault();
    // TODO: connect to API
    console.log('Customer registration:', customerData);
    alert('Customer registration successful!');
    navigate('/dashboard/customer');
  };

  const handleArtisanSubmit = (e) => {
    e.preventDefault();
    // TODO: connect to API
    console.log('Artisan registration:', artisanData);
    alert('Artisan registration successful!');
    navigate('/dashboard/artisan');
  };

  return (
    <MainLayout>
      <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center py-12 px-4 bg-muted">
        <Card className="w-full max-w-2xl">
          <CardHeader>
            <h1 className="text-3xl font-bold text-center text-foreground">Create Account</h1>
            <p className="text-center text-muted-foreground mt-2">Join our community today</p>
          </CardHeader>
          <CardContent>
            {/* Tabs */}
            <div className="flex border-b border-border mb-6">
              <button
                onClick={() => setActiveTab('customer')}
                className={`flex-1 py-3 font-medium transition-colors ${
                  activeTab === 'customer'
                    ? 'border-b-2 border-primary text-primary'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                Customer
              </button>
              <button
                onClick={() => setActiveTab('artisan')}
                className={`flex-1 py-3 font-medium transition-colors ${
                  activeTab === 'artisan'
                    ? 'border-b-2 border-primary text-primary'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                Artisan
              </button>
            </div>

            {/* Customer Registration Form */}
            {activeTab === 'customer' && (
              <form onSubmit={handleCustomerSubmit} className="space-y-4">
                <Input
                  label="Full Name"
                  placeholder="John Doe"
                  value={customerData.fullName}
                  onChange={(e) => setCustomerData({ ...customerData, fullName: e.target.value })}
                  required
                />
                <Input
                  label="Email"
                  type="email"
                  placeholder="you@example.com"
                  value={customerData.email}
                  onChange={(e) => setCustomerData({ ...customerData, email: e.target.value })}
                  required
                />
                <Input
                  label="Phone Number"
                  type="tel"
                  placeholder="+234 800 000 0000"
                  value={customerData.phone}
                  onChange={(e) => setCustomerData({ ...customerData, phone: e.target.value })}
                  required
                />
                <Input
                  label="Password"
                  type="password"
                  placeholder="••••••••"
                  value={customerData.password}
                  onChange={(e) => setCustomerData({ ...customerData, password: e.target.value })}
                  required
                />
                <Input
                  label="Location"
                  placeholder="Ikeja, Lagos"
                  value={customerData.location}
                  onChange={(e) => setCustomerData({ ...customerData, location: e.target.value })}
                  required
                />
                <Button type="submit" variant="primary" size="lg" fullWidth>
                  Register as Customer
                </Button>
              </form>
            )}

            {/* Artisan Registration Form */}
            {activeTab === 'artisan' && (
              <form onSubmit={handleArtisanSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="Full Name"
                    placeholder="John Doe"
                    value={artisanData.fullName}
                    onChange={(e) => setArtisanData({ ...artisanData, fullName: e.target.value })}
                    required
                  />
                  <Input
                    label="Email"
                    type="email"
                    placeholder="you@example.com"
                    value={artisanData.email}
                    onChange={(e) => setArtisanData({ ...artisanData, email: e.target.value })}
                    required
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="Phone Number"
                    type="tel"
                    placeholder="+234 800 000 0000"
                    value={artisanData.phone}
                    onChange={(e) => setArtisanData({ ...artisanData, phone: e.target.value })}
                    required
                  />
                  <Input
                    label="Password"
                    type="password"
                    placeholder="••••••••"
                    value={artisanData.password}
                    onChange={(e) => setArtisanData({ ...artisanData, password: e.target.value })}
                    required
                  />
                </div>

                <Input
                  label="Location"
                  placeholder="Ikeja, Lagos"
                  value={artisanData.location}
                  onChange={(e) => setArtisanData({ ...artisanData, location: e.target.value })}
                  required
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Select
                    label="Skill Type"
                    value={artisanData.skill}
                    onChange={(e) => setArtisanData({ ...artisanData, skill: e.target.value })}
                    options={serviceCategories.map(cat => cat.name)}
                    required
                  />
                  <Input
                    label="Years of Experience"
                    type="number"
                    placeholder="5"
                    value={artisanData.experience}
                    onChange={(e) => setArtisanData({ ...artisanData, experience: e.target.value })}
                    required
                  />
                </div>

                <Input
                  label="Price Range"
                  placeholder="₦5,000 - ₦15,000"
                  value={artisanData.priceRange}
                  onChange={(e) => setArtisanData({ ...artisanData, priceRange: e.target.value })}
                  required
                />

                <TextArea
                  label="Short Bio"
                  placeholder="Tell us about your skills and experience..."
                  value={artisanData.bio}
                  onChange={(e) => setArtisanData({ ...artisanData, bio: e.target.value })}
                  rows={3}
                  required
                />

                <Button type="submit" variant="primary" size="lg" fullWidth>
                  Register as Artisan
                </Button>
              </form>
            )}

            <p className="text-center text-sm text-muted-foreground mt-6">
              Already have an account?{' '}
              <Link to="/auth/login" className="text-primary hover:underline font-medium">
                Login here
              </Link>
            </p>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
};

export default Register;
