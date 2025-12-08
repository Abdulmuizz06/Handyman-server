import React from "react";
import DashboardLayout from "../../../layouts/DashboardLayout";
import Card, { CardContent } from "../../../components/Card";
import Badge from "../../../components/Badge";
import { artisanBookings } from "../../../data/bookings";


const ArtisanDashboard = () => {
  const [bookings, setBookings] = React.useState(artisanBookings);
  
  const pendingBookings = artisanBookings.filter((b) => b.status === "pending");
  const confirmedBookings = artisanBookings.filter(
    (b) => b.status === "confirmed"
  );


  return (

      <div>
        <h1 className="text-3xl font-bold text-foreground mb-6">Dashboard</h1>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">
                    Total Jobs
                  </p>
                  <p className="text-3xl font-bold text-foreground">
                    {artisanBookings.length}
                  </p>
                </div>
                <span className="text-4xl">💼</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">
                    Pending Requests
                  </p>
                  <p className="text-3xl font-bold text-foreground">
                    {pendingBookings.length}
                  </p>
                </div>
                <span className="text-4xl">⏳</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">
                    Confirmed
                  </p>
                  <p className="text-3xl font-bold text-foreground">
                    {confirmedBookings.length}
                  </p>
                </div>
                <span className="text-4xl">✅</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Pending Requests */}
        <div>
          <h2 className="text-2xl font-semibold text-foreground mb-4">
            Pending Requests
          </h2>
          {pendingBookings.length > 0 ? (
            <div className="space-y-4">
              {pendingBookings.map((booking) => (
                <Card key={booking.id}>
                  <CardContent className="p-6">
                    <div className="flex flex-col gap-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-semibold text-lg text-foreground mb-1">
                            {booking.customerName}
                          </h3>
                          <Badge variant="warning">{booking.status}</Badge>
                        </div>
                        <div className="flex gap-2">
                          <button className="px-4 py-2 bg-success text-success-foreground rounded-lg hover:bg-success/90">
                            Accept
                          </button>
                          <button className="px-4 py-2 bg-destructive text-destructive-foreground rounded-lg hover:bg-destructive/90">
                            Decline
                          </button>
                        </div>
                      </div>

                      <div>
                        <p className="text-muted-foreground mb-2">
                          <span className="font-medium text-foreground">
                            {booking.service}
                          </span>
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
                          <p className="text-sm font-medium text-foreground mb-1">
                            Notes:
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {booking.notes}
                          </p>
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
                <p className="text-muted-foreground">No pending requests</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
  );
};

export default ArtisanDashboard;
