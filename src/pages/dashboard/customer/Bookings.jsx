import { useState, useEffect, useContext } from "react";
import DashboardLayout from "../../../layouts/DashboardLayout";
import Card, { CardContent } from "../../../components/Card";
import Badge from "../../../components/Badge";
import RatingStars from "../../../components/RatingStars";
import { tablesDB } from "../../../lib/appwrite";
import { UserContext } from "../../../context/userContext";

const DB_ID = import.meta.env.VITE_APPWRITE_DB_ID;
const BOOKINGS_COLLECTION = import.meta.env.VITE_APPWRITE_BOOKINGS_COLLECTION;

const CustomerBookings = () => {
  const [activeTab, setActiveTab] = useState("all");
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const { user } = useContext(UserContext); 

  useEffect(() => {
    const loadBookings = async () => {
      if (!user) return;

      try {
        const response = await databases.listDocuments(DB_ID, BOOKINGS_COLLECTION, [
          Query.equal("userId", user.$id),
        ]);
        console.log("Appwrite bookings response:", response);

        setBookings(response.documents);
      } catch (err) {
        console.error("Failed to load Appwrite bookings", err);
      } finally {
        setLoading(false);
      }
    };

    loadBookings();
  }, [user]);
  console.log("Loaded bookings:", bookings);

  const filteredBookings =
    activeTab === "all"
      ? bookings
      : bookings.filter((b) => b.status === activeTab);

  return (
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-6">My Bookings</h1>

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
        {loading && <p className="text-muted-foreground">Loading...</p>}

        {/* Bookings */}
        {!loading && filteredBookings.length > 0 ? (
          <div className="space-y-4">
            {filteredBookings.map((booking) => (
              <Card key={booking.$id}>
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
                        <span className="font-medium text-foreground">{booking.service}</span>{" "}
                        - {booking.artisanSkill}
                      </p>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-muted-foreground">
                        <div>📅 {booking.date}</div>
                        <div>🕐 {booking.time}</div>
                        <div>📍 {booking.location}</div>
                        <div>💰 {booking.price}</div>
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
                <p className="text-muted-foreground">No bookings found</p>
              </CardContent>
            </Card>
          )
        )}
      </div>
  );
};

export default CustomerBookings;
