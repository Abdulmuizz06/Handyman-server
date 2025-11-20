import React from "react";
import DashboardLayout from "../../../layouts/DashboardLayout";
import Card, { CardHeader, CardContent } from "../../../components/Card";
import Badge from "../../../components/Badge";
import { customerBookings } from "../../../data/bookings";

const CustomerDashboard = () => {
  const upcomingBookings = customerBookings.filter(
    (b) => b.status === "upcoming" || b.status === "in-progress"
  );
  const completedBookings = customerBookings.filter(
    (b) => b.status === "completed"
  );

  return (
    <DashboardLayout role="customer">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-6">Dashboard</h1>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">
                    Total Bookings
                  </p>
                  <p className="text-3xl font-bold text-foreground">
                    {customerBookings.length}
                  </p>
                </div>
                <span className="text-4xl">📅</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">
                    Active Bookings
                  </p>
                  <p className="text-3xl font-bold text-foreground">
                    {upcomingBookings.length}
                  </p>
                </div>
                <span className="text-4xl">🔄</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">
                    Completed
                  </p>
                  <p className="text-3xl font-bold text-foreground">
                    {completedBookings.length}
                  </p>
                </div>
                <span className="text-4xl">✅</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Upcoming Bookings */}
        <div>
          <h2 className="text-2xl font-semibold text-foreground mb-4">
            Upcoming Bookings
          </h2>
          {upcomingBookings.length > 0 ? (
            <div className="space-y-4">
              {upcomingBookings.map((booking) => (
                <Card key={booking.id}>
                  <CardContent className="p-6">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="font-semibold text-lg text-foreground">
                            {booking.artisanName}
                          </h3>
                          <Badge
                            variant={
                              booking.status === "upcoming"
                                ? "primary"
                                : "secondary"
                            }
                          >
                            {booking.status}
                          </Badge>
                        </div>
                        <p className="text-muted-foreground mb-2">
                          {booking.service}
                        </p>
                        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                          <span>📅 {booking.date}</span>
                          <span>🕐 {booking.time}</span>
                          <span>📍 {booking.location}</span>
                          <span>💰 {booking.price}</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="p-8 text-center">
                <p className="text-muted-foreground">No upcoming bookings</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default CustomerDashboard;
