import { useState, useEffect, useContext } from "react";
import DashboardLayout from "../../../layouts/DashboardLayout";
import Card, { CardContent } from "../../../components/Card";
import Badge from "../../../components/Badge";
import RatingStars from "../../../components/RatingStars";
import { getRows } from "../../../utils/db";
import { UserContext } from "../../../context/userContext";

const DB_ID = import.meta.env.VITE_DB_ID;
const BOOKINGS_COLLECTION = import.meta.env.VITE_BOOKINGS_TABLE_ID;

const CustomerBookings = () => {
  const [activeTab, setActiveTab] = useState("all");
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const { user } = useContext(UserContext);

  useEffect(() => {
    const loadBookings = async () => {
      if (!user) {
        console.warn("No user session — skipping bookings fetch");
        setLoading(false);
        return;
      }

      try {
        setError(null);
        console.log("Fetching bookings from:", BOOKINGS_COLLECTION);
        const response = await getRows(BOOKINGS_COLLECTION);
        console.log("Appwrite bookings response:", response);

        const allBookings = response?.documents || response?.rows || [];
        
        // Filter by current user
        const userBookings = allBookings.filter(
          (b) => b.userId === user.$id
        );
        
        setBookings(userBookings);
      } catch (err) {
        console.error("Failed to load Appwrite bookings", err);
        setError("Failed to load bookings. Please try again.");
        setBookings([]);
      } finally {
        setLoading(false);
      }
    };

    loadBookings();
  }, [user]);

  const filteredBookings =
    activeTab === "all"
      ? bookings
      : bookings.filter((b) => b.status === activeTab);

  return (
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-6">My Bookings</h1>

        {/* Error Alert */}
        {error && (
          <Card className="mb-6 border-red-500 bg-red-50">
            <CardContent className="p-4">
              <p className="text-red-700">{error}</p>
            </CardContent>
          </Card>
        )}

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 mb-6">
          {["all", "upcoming", "in-progress", "completed"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                activeTab === tab
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1).replace("-", " ")}
            </button>
          ))}
        </div>

        {/* Loading */}
        {loading && (
          <Card>
            <CardContent className="p-8 text-center">
              <p className="text-muted-foreground">Loading bookings...</p>
            </CardContent>
          </Card>
        )}

        {/* Bookings */}
        {!loading && filteredBookings.length > 0 ? (
          <div className="space-y-4">
            {filteredBookings.map((booking) => (
              <Card key={booking.$id || booking.id}>
                <CardContent className="p-6">
                  <div className="flex flex-col md:flex-row justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <h3 className="font-semibold text-lg text-foreground">
                          {booking.artisanName}
                        </h3>
                        <Badge
                          variant={
                            booking.status === "completed"
                              ? "success"
                              : booking.status === "upcoming"
                              ? "primary"
                              : "secondary"
                          }
                        >
                          {booking.status}
                        </Badge>
                      </div>

                      <p className="text-muted-foreground mb-3">
                        <span className="font-medium text-foreground">
                          {booking.service}
                        </span>
                        {booking.artisanSkill && ` - ${booking.artisanSkill}`}
                      </p>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-muted-foreground">
                        <div>📅 {booking.date}</div>
                        <div>🕐 {booking.time}</div>
                        <div>📍 {booking.location}</div>
                        <div>💰 ${booking.price}</div>
                      </div>

                      {booking.status === "completed" && booking.rating && (
                        <div className="mt-4 pt-4 border-t border-border">
                          <p className="text-sm font-medium text-foreground mb-2">
                            Your Review:
                          </p>
                          <RatingStars rating={booking.rating} showCount={false} />
                          {booking.review && (
                            <p className="text-sm text-muted-foreground mt-2">
                              {booking.review}
                            </p>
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
          !loading && (
            <Card>
              <CardContent className="p-8 text-center">
                <p className="text-muted-foreground">
                  {bookings.length === 0 ? "No bookings yet" : "No bookings match this filter"}
                </p>
              </CardContent>
            </Card>
          )
        )}
      </div>
  );
};

export default CustomerBookings;
