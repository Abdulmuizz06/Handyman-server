import { useState, useContext } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import Button from '../components/Button';
import Card, { CardHeader, CardContent } from '../components/Card';
import Input from '../components/Input';
import Select from '../components/Select';
import TextArea from '../components/TextArea';
import { artisans } from '../data/artisans';
import { tablesDB } from '../lib/appwrite';
import { createRows } from '../utils/db';
import { UserContext } from '../context/userContext';

const DB_ID = import.meta.env.VITE_DB_ID;
const BOOKINGS_COLLECTION = import.meta.env.VITE_BOOKINGS_TABLE_ID;

const Booking = () => {
  const { artisanId } = useParams();
  const navigate = useNavigate();
  const artisan = artisans.find(a => a.id === artisanId);

  const { user } = useContext(UserContext);

  const [bookingData, setBookingData] = useState({
    service: '',
    date: '',
    time: '',
    location: '',
    notes: '',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    if (!user || !user.$id) {
      setError('You must be signed in to make a booking.');
      return;
    }

    if (!DB_ID || !BOOKINGS_COLLECTION) {
      setError('Missing Appwrite DB or Collection ID. Check your .env.');
      return;
    }

    const payload = {
      artisanId: artisanId,
      artisanName: artisan?.name || '',
      service: bookingData.service,
      date: bookingData.date,
      time: bookingData.time,
      location: bookingData.location,
      notes: bookingData.notes,
      priceEstimate: artisan?.priceRange || null,
      status: 'upcoming',
      userId: user.$id,
      createdAt: new Date().toISOString(),
    };

    // permissions: always grant owner access; if artisan has appwriteId grant them too
    const ownerRead = `user:${user.$id}`;
    const ownerWrite = `user:${user.$id}`;
    const reads = [ownerRead];
    const writes = [ownerWrite];

    if (artisan?.appwriteId) {
      reads.push(`user:${artisan.appwriteId}`);
      writes.push(`user:${artisan.appwriteId}`);
    }

    try {
      setLoading(true);
      // create row via utils/db helper (uses TablesDB.createRow)
      await createRows(BOOKINGS_COLLECTION, payload);

      // success
      navigate('/dashboard/customer/bookings');
    } catch (err) {
      console.error('Booking creation failed', err);
      setError(
        err.message ||
          'Failed to create booking. Check console and Appwrite permissions.'
      );
    } finally {
      setLoading(false);
    }
  };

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
      <div className="container mx-auto px-4 py-8 max-w-3xl">
        <Link to={`/artisan/${artisanId}`} className="text-primary hover:underline mb-6 inline-block">
          ← Back to Profile
        </Link>

        <Card>
          <CardHeader className="border-b border-border">
            <h1 className="text-3xl font-bold text-foreground">Book Service</h1>
            <p className="text-muted-foreground mt-2">
              Booking with <span className="font-semibold text-foreground">{artisan.name}</span> - {artisan.skill}
            </p>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <Select
                label="Select Service"
                value={bookingData.service}
                onChange={(e) => setBookingData({ ...bookingData, service: e.target.value })}
                options={artisan.services}
                required
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="Preferred Date"
                  type="date"
                  value={bookingData.date}
                  onChange={(e) => setBookingData({ ...bookingData, date: e.target.value })}
                  required
                />

                <Select
                  label="Preferred Time"
                  value={bookingData.time}
                  onChange={(e) => setBookingData({ ...bookingData, time: e.target.value })}
                  options={[
                    '8:00 AM', '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
                    '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM'
                  ]}
                  required
                />
              </div>

              <Input
                label="Service Location"
                placeholder="Enter your address"
                value={bookingData.location}
                onChange={(e) => setBookingData({ ...bookingData, location: e.target.value })}
                required
              />

              <TextArea
                label="Additional Notes"
                placeholder="Describe your issue or any special requirements..."
                value={bookingData.notes}
                onChange={(e) => setBookingData({ ...bookingData, notes: e.target.value })}
                rows={4}
              />

              <div className="bg-muted p-4 rounded-lg">
                <h3 className="font-semibold text-foreground mb-2">Pricing Information</h3>
                <p className="text-muted-foreground text-sm mb-2">
                  Estimated price range: <span className="font-semibold text-foreground">{artisan.priceRange}</span>
                </p>
                <p className="text-sm text-muted-foreground">
                  Final price will be confirmed by the artisan based on the specific requirements.
                </p>
              </div>

              {error && <p className="text-sm text-red-600">{error}</p>}

              <div className="flex gap-4">
                <Button type="button" variant="outline" onClick={() => navigate(-1)} disabled={loading}>
                  Cancel
                </Button>
                <Button type="submit" variant="primary" className="flex-1" disabled={loading}>
                  {loading ? 'Booking...' : 'Submit Booking Request'}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
};

export default Booking;
