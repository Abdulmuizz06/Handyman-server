import { useState, useEffect, useContext } from "react";
import DashboardLayout from "../../../layouts/DashboardLayout";
import Card, { CardHeader, CardContent } from "../../../components/Card";
import Badge from "../../../components/Badge";
import { getRows } from "../../../utils/db";
import { UserContext } from "../../../context/userContext";

const CustomerDashboard = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const { user } = useContext(UserContext);

  const fetchBookings = async () => {
    if (!user) {
      console.warn("No user session — skipping bookings fetch");
      setLoading(false);
      return;
    }

    try {
      setError(null);
      console.log("Fetching bookings for user:", user.$id);
      
      const response = await getRows(import.meta.env.VITE_BOOKINGS_TABLE_ID);
      console.log("Appwrite response:", response);

      const allBookings = response?.documents || response?.rows || [];
      
      // Filter bookings by current user
      const userBookings = allBookings.filter(
        (b) => b.userId === user.$id
      );
      
      setBookings(userBookings);
    } catch (error) {
      console.error("Error fetching booking data:", error);
      setError("Failed to load bookings. Please try again.");
      setBookings([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, [user]);

  const upcomingBookings = bookings.filter(
    (b) => b.status === "upcoming" || b.status === "in-progress"
  );

  const completedBookings = bookings.filter(
    (b) => b.status === "completed"
  );

  return (
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-6">Dashboard</h1>

        {/* Error Alert */}
        {error && (
          <Card className="mb-6 border-red-500 bg-red-50">
            <CardContent className="p-4">
              <p className="text-red-700">{error}</p>
            </CardContent>
          </Card>
        )}

        {/* Loading State */}
        {loading && (
          <Card className="mb-6">
            <CardContent className="p-8 text-center">
              <p className="text-muted-foreground">Loading bookings...</p>
            </CardContent>
          </Card>
        )}

        {/* Stats Cards */}
        {!loading && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Total Bookings</p>
                    <p className="text-3xl font-bold text-foreground">
                      {bookings.length}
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
                    <p className="text-sm text-muted-foreground mb-1">Active Bookings</p>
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
                    <p className="text-sm text-muted-foreground mb-1">Completed</p>
                    <p className="text-3xl font-bold text-foreground">
                      {completedBookings.length}
                    </p>
                  </div>
                  <span className="text-4xl">✅</span>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Upcoming Bookings */}
        {!loading && (
          <div>
            <h2 className="text-2xl font-semibold text-foreground mb-4">Upcoming Bookings</h2>

            {upcomingBookings.length > 0 ? (
              <div className="space-y-4">
                {upcomingBookings.map((booking) => (
                  <Card key={booking.$id || booking.id}>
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

                          <p className="text-muted-foreground mb-2">{booking.service}</p>

                          <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                            <span>📅 {booking.date}</span>
                            <span>🕐 {booking.time}</span>
                            <span>📍 {booking.location}</span>
                            <span>💰 ${booking.price}</span>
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
        )}

        {/* Completed Bookings */}
        {!loading && completedBookings.length > 0 && (
          <div className="mt-12">
            <h2 className="text-2xl font-semibold text-foreground mb-4">Completed Bookings</h2>
            <div className="space-y-4">
              {completedBookings.map((booking) => (
                <Card key={booking.$id || booking.id} className="opacity-75">
                  <CardContent className="p-6">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="font-semibold text-lg text-foreground">
                            {booking.artisanName}
                          </h3>
                          <Badge variant="success">Completed</Badge>
                        </div>
                        <p className="text-muted-foreground mb-2">{booking.service}</p>
                        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                          <span>📅 {booking.date}</span>
                          <span>💰 ${booking.price}</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
  );
};

export default CustomerDashboard;
