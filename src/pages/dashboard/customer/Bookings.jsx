import React, { useState } from 'react';
import DashboardLayout from '../../../layouts/DashboardLayout';
import Card, { CardContent } from '../../../components/Card';
import Badge from '../../../components/Badge';
import RatingStars from '../../../components/RatingStars';
import { customerBookings } from '../../../data/bookings';

const CustomerBookings = () => {
  const [activeTab, setActiveTab] = useState('all');

  const filteredBookings = activeTab === 'all' 
    ? customerBookings 
    : customerBookings.filter(b => b.status === activeTab);

  return (
    <DashboardLayout role="customer">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-6">My Bookings</h1>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 mb-6">
          {['all', 'upcoming', 'in-progress', 'completed'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                activeTab === tab
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground hover:bg-muted/80'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1).replace('-', ' ')}
            </button>
          ))}
        </div>

        {/* Bookings List */}
        {filteredBookings.length > 0 ? (
          <div className="space-y-4">
            {filteredBookings.map(booking => (
              <Card key={booking.id}>
                <CardContent className="p-6">
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <h3 className="font-semibold text-lg text-foreground">{booking.artisanName}</h3>
                        <Badge variant={
                          booking.status === 'completed' ? 'success' :
                          booking.status === 'upcoming' ? 'primary' :
                          'secondary'
                        }>
                          {booking.status}
                        </Badge>
                      </div>

                      <p className="text-muted-foreground mb-3">
                        <span className="font-medium text-foreground">{booking.service}</span> - {booking.artisanSkill}
                      </p>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-muted-foreground">
                        <div>📅 {booking.date}</div>
                        <div>🕐 {booking.time}</div>
                        <div>📍 {booking.location}</div>
                        <div>💰 {booking.price}</div>
                      </div>

                      {booking.status === 'completed' && booking.rating && (
                        <div className="mt-4 pt-4 border-t border-border">
                          <p className="text-sm font-medium text-foreground mb-2">Your Review:</p>
                          <RatingStars rating={booking.rating} showCount={false} />
                          {booking.review && (
                            <p className="text-sm text-muted-foreground mt-2">{booking.review}</p>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card>
            <CardContent className="p-8 text-center">
              <p className="text-muted-foreground">No bookings found</p>
            </CardContent>
          </Card>
        )}
      </div>
    </DashboardLayout>
  );
};

export default CustomerBookings;
