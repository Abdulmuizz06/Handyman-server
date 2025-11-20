import React from 'react';
import { useParams, Link } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import Button from '../components/Button';
import Card, { CardHeader, CardContent } from '../components/Card';
import Badge from '../components/Badge';
import RatingStars from '../components/RatingStars';
import { artisans } from '../data/artisans';

const ArtisanProfile = () => {
  const { id } = useParams();
  const artisan = artisans.find(a => a.id === id);

  if (!artisan) {
    return (
      <MainLayout>
        <div className="container mx-auto px-4 py-8 text-center">
          <h1 className="text-2xl font-bold">Artisan not found</h1>
          <Link to="/services" className="text-primary hover:underline mt-4 inline-block">
            Back to Services
          </Link>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <Link to="/services" className="text-primary hover:underline mb-6 inline-block">
          ← Back to Search
        </Link>

        <Card>
          <CardHeader className="border-b border-border">
            <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
              <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center text-4xl font-bold text-primary flex-shrink-0">
                {artisan.name.charAt(0)}
              </div>
              
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h1 className="text-3xl font-bold text-foreground">{artisan.name}</h1>
                  {artisan.verified && (
                    <span className="text-success text-2xl" title="Verified">✓</span>
                  )}
                </div>
                <div className="flex flex-wrap gap-2 mb-3">
                  <Badge variant="primary">{artisan.skill}</Badge>
                  <Badge variant="secondary">{artisan.yearsOfExperience} years exp</Badge>
                </div>
                <RatingStars rating={artisan.rating} totalReviews={artisan.totalReviews} size="lg" />
              </div>

              <Link to={`/booking/${artisan.id}`}>
                <Button variant="primary" size="lg">Book Now</Button>
              </Link>
            </div>
          </CardHeader>

          <CardContent className="space-y-6">
            {/* About */}
            <div>
              <h2 className="text-xl font-semibold mb-3 text-foreground">About</h2>
              <p className="text-muted-foreground">{artisan.bio}</p>
            </div>

            {/* Contact Info */}
            <div>
              <h2 className="text-xl font-semibold mb-3 text-foreground">Contact Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center text-muted-foreground">
                  <span className="mr-3 text-xl">📍</span>
                  <div>
                    <p className="text-sm text-muted-foreground">Location</p>
                    <p className="font-medium text-foreground">{artisan.location}</p>
                  </div>
                </div>
                <div className="flex items-center text-muted-foreground">
                  <span className="mr-3 text-xl">📞</span>
                  <div>
                    <p className="text-sm text-muted-foreground">Phone</p>
                    <p className="font-medium text-foreground">{artisan.phone}</p>
                  </div>
                </div>
                <div className="flex items-center text-muted-foreground">
                  <span className="mr-3 text-xl">📧</span>
                  <div>
                    <p className="text-sm text-muted-foreground">Email</p>
                    <p className="font-medium text-foreground">{artisan.email}</p>
                  </div>
                </div>
                <div className="flex items-center text-muted-foreground">
                  <span className="mr-3 text-xl">⚡</span>
                  <div>
                    <p className="text-sm text-muted-foreground">Response Time</p>
                    <p className="font-medium text-foreground">{artisan.responseTime}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Services Offered */}
            <div>
              <h2 className="text-xl font-semibold mb-3 text-foreground">Services Offered</h2>
              <div className="flex flex-wrap gap-2">
                {artisan.services.map((service, index) => (
                  <Badge key={index} variant="default">{service}</Badge>
                ))}
              </div>
            </div>

            {/* Pricing */}
            <div>
              <h2 className="text-xl font-semibold mb-3 text-foreground">Pricing</h2>
              <div className="bg-muted p-4 rounded-lg">
                <p className="text-2xl font-bold text-foreground">{artisan.priceRange}</p>
                <p className="text-sm text-muted-foreground mt-1">Price varies based on service complexity</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
};

export default ArtisanProfile;
