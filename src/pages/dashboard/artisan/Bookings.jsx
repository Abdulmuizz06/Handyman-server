import React, { useState } from 'react';
import DashboardLayout from '../../../layouts/DashboardLayout';
import Card, { CardContent } from '../../../components/Card';
import Badge from '../../../components/Badge';
import { artisanBookings } from '../../../data/bookings';

const ArtisanBookings = () => {
  const [activeTab, setActiveTab] = useState('all');

  const filteredBookings = activeTab === 'all' 
    ? artisanBookings 
    : artisanBookings.filter(b => b.status === activeTab);

  return (
    <DashboardLayout role="artisan">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-6">My Jobs</h1>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 mb-6">
          {['all', 'pending', 'confirmed', 'completed'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                activeTab === tab
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground hover:bg-muted/80'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {/* Jobs List */}
        {filteredBookings.length > 0 ? (
          <div className="space-y-4">
            {filteredBookings.map(booking => (
              <Card key={booking.id}>
                <CardContent className="p-6">
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-semibold text-lg text-foreground mb-1">{booking.customerName}</h3>
                        <Badge variant={
                          booking.status === 'confirmed' ? 'success' :
                          booking.status === 'pending' ? 'warning' :
                          'default'
                        }>
                          {booking.status}
                        </Badge>
                      </div>
                    </div>
                    
                    <div>
                      <p className="text-muted-foreground mb-2">
                        <span className="font-medium text-foreground">{booking.service}</span>
                      </p>
                      <div className="grid grid-cols-2 gap-2 text-sm text-muted-foreground">
                        <div>📅 {booking.date}</div>
                        <div>🕐 {booking.time}</div>
                        <div>📍 {booking.location}</div>
                        <div>💰 {booking.price}</div>
                        <div>📞 {booking.customerPhone}</div>
                      </div>
                    </div>

                    {booking.notes && (
                      <div className="bg-muted p-3 rounded-lg">
                        <p className="text-sm font-medium text-foreground mb-1">Customer Notes:</p>
                        <p className="text-sm text-muted-foreground">{booking.notes}</p>
                      </div>
                    )}

                    {booking.status === 'pending' && (
                      <div className="flex gap-2 pt-2 border-t border-border">
                        <button className="flex-1 px-4 py-2 bg-success text-success-foreground rounded-lg hover:bg-success/90 font-medium">
                          Accept Job
                        </button>
                        <button className="flex-1 px-4 py-2 bg-destructive text-destructive-foreground rounded-lg hover:bg-destructive/90 font-medium">
                          Decline
                        </button>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card>
            <CardContent className="p-8 text-center">
              <p className="text-muted-foreground">No jobs found</p>
            </CardContent>
          </Card>
        )}
      </div>
    </DashboardLayout>
  );
};

export default ArtisanBookings;
