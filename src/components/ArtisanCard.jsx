import React from 'react';
import { Link } from 'react-router-dom';
import Card, { CardContent } from './Card';
import Button from './Button';
import Badge from './Badge';
import RatingStars from './RatingStars';

const ArtisanCard = ({ artisan }) => {
  return (
    <Card hover className="h-full">
      <CardContent className="p-6">
        <div className="flex items-start gap-4 mb-4">
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-2xl font-bold text-primary flex-shrink-0">
            {artisan.name.charAt(0)}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="font-semibold text-lg text-foreground mb-1">{artisan.name}</h3>
                <Badge variant="primary">{artisan.skill}</Badge>
              </div>
              {artisan.verified && (
                <span className="text-success text-xl" title="Verified">✓</span>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-3 mb-4">
          <RatingStars rating={artisan.rating} totalReviews={artisan.totalReviews} />
          
          <div className="flex items-center text-sm text-muted-foreground">
            <span className="mr-2">📍</span>
            <span>{artisan.location}</span>
          </div>

          <div className="flex items-center text-sm text-muted-foreground">
            <span className="mr-2">💼</span>
            <span>{artisan.yearsOfExperience} years experience</span>
          </div>

          <div className="flex items-center text-sm font-medium text-foreground">
            <span className="mr-2">💰</span>
            <span>{artisan.priceRange}</span>
          </div>

          <div className="flex items-center text-sm text-muted-foreground">
            <span className="mr-2">⚡</span>
            <span>Responds {artisan.responseTime}</span>
          </div>
        </div>

        <div className="flex gap-2">
          <Link to={`/artisan/${artisan.id}`} className="flex-1">
            <Button variant="outline" fullWidth>View Profile</Button>
          </Link>
          <Link to={`/booking/${artisan.id}`} className="flex-1">
            <Button variant="primary" fullWidth>Book Now</Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
};

export default ArtisanCard;
