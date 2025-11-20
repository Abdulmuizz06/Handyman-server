import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import Button from '../components/Button';
import Card, { CardHeader, CardContent } from '../components/Card';
import Select from '../components/Select';
import Input from '../components/Input';
import { serviceCategories } from '../data/artisans';

const Landing = () => {
  const navigate = useNavigate();
  const [searchData, setSearchData] = useState({
    service: '',
    location: '',
  });

  const handleSearch = (e) => {
    e.preventDefault();
    // TODO: connect to API
    console.log('Searching for:', searchData);
    navigate('/services');
  };

  return (
    <MainLayout>
      {/* Hero Section */}
      <section className="bg-hero-gradient text-white py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Find Trusted Repair & Handyman Services Near You
            </h1>
            <p className="text-lg md:text-xl mb-10 text-white/90">
              Connect with skilled local artisans for plumbing, electrical, carpentry, and more. Book services in minutes.
            </p>

            {/* Search Bar */}
            <Card className="p-6 shadow-xl">
              <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Select
                  placeholder="What service do you need?"
                  value={searchData.service}
                  onChange={(e) => setSearchData({ ...searchData, service: e.target.value })}
                  options={serviceCategories.map(cat => cat.name)}
                />
                <Input
                  placeholder="Your location (e.g., Ikeja, Lagos)"
                  value={searchData.location}
                  onChange={(e) => setSearchData({ ...searchData, location: e.target.value })}
                />
                <Button type="submit" variant="secondary" size="lg">
                  Find Technician
                </Button>
              </form>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              How It Works
            </h2>
            <p className="text-lg text-muted-foreground">
              Getting help is easy as 1-2-3
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-6xl mx-auto">
            <Card className="text-center p-6" hover>
              <div className="text-5xl mb-4">📝</div>
              <h3 className="text-xl font-semibold mb-2 text-foreground">1. Tell Us What You Need</h3>
              <p className="text-muted-foreground">
                Describe your repair or service requirements
              </p>
            </Card>

            <Card className="text-center p-6" hover>
              <div className="text-5xl mb-4">🔍</div>
              <h3 className="text-xl font-semibold mb-2 text-foreground">2. Browse Nearby Technicians</h3>
              <p className="text-muted-foreground">
                View profiles, ratings, and prices of skilled artisans
              </p>
            </Card>

            <Card className="text-center p-6" hover>
              <div className="text-5xl mb-4">📅</div>
              <h3 className="text-xl font-semibold mb-2 text-foreground">3. Book and Chat</h3>
              <p className="text-muted-foreground">
                Schedule a time and communicate directly with your technician
              </p>
            </Card>

            <Card className="text-center p-6" hover>
              <div className="text-5xl mb-4">⭐</div>
              <h3 className="text-xl font-semibold mb-2 text-foreground">4. Rate Your Experience</h3>
              <p className="text-muted-foreground">
                Share feedback to help others find quality service
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Popular Services Section */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Popular Services
            </h2>
            <p className="text-lg text-muted-foreground">
              Find the right professional for your needs
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {serviceCategories.map((category) => (
              <Link key={category.name} to="/services">
                <Card className="text-center p-6 cursor-pointer" hover>
                  <div className="text-5xl mb-3">{category.icon}</div>
                  <h3 className="font-semibold text-foreground mb-1">{category.name}</h3>
                  <p className="text-sm text-muted-foreground">{category.count} professionals</p>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Why Choose FixItNow
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="text-center">
              <div className="text-5xl mb-4">💼</div>
              <h3 className="text-xl font-semibold mb-2 text-foreground">Create Job Opportunities</h3>
              <p className="text-muted-foreground">
                Empowering local artisans with steady work and fair compensation
              </p>
            </div>

            <div className="text-center">
              <div className="text-5xl mb-4">🔒</div>
              <h3 className="text-xl font-semibold mb-2 text-foreground">Trusted Professionals</h3>
              <p className="text-muted-foreground">
                Verified artisans with ratings and reviews from real customers
              </p>
            </div>

            <div className="text-center">
              <div className="text-5xl mb-4">🤝</div>
              <h3 className="text-xl font-semibold mb-2 text-foreground">Support Local Community</h3>
              <p className="text-muted-foreground">
                Connecting neighbors and building stronger local economies
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-lg mb-8 opacity-90">
            Whether you need a service or want to offer your skills
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <Link to="/services">
              <Button variant="secondary" size="lg">
                Find a Technician
              </Button>
            </Link>
            <Link to="/auth/register">
              <Button variant="outline" size="lg" className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-primary">
                Register as an Artisan
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </MainLayout>
  );
};

export default Landing;
