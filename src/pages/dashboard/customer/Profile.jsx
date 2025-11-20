import React, { useState } from 'react';
import DashboardLayout from '../../../layouts/DashboardLayout';
import Card, { CardHeader, CardContent } from '../../../components/Card';
import Input from '../../../components/Input';
import Button from '../../../components/Button';

const CustomerProfile = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    fullName: 'John Doe',
    email: 'john.doe@email.com',
    phone: '+234 800 000 0000',
    location: 'Ikeja, Lagos',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: connect to API
    console.log('Updated profile:', profile);
    setIsEditing(false);
    alert('Profile updated successfully!');
  };

  return (
    <DashboardLayout role="customer">
      <div className="max-w-2xl">
        <h1 className="text-3xl font-bold text-foreground mb-6">My Profile</h1>

        <Card>
          <CardHeader className="border-b border-border">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-foreground">Personal Information</h2>
              {!isEditing && (
                <Button variant="outline" onClick={() => setIsEditing(true)}>
                  Edit Profile
                </Button>
              )}
            </div>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="flex justify-center mb-6">
                <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center text-4xl font-bold text-primary">
                  {profile.fullName.charAt(0)}
                </div>
              </div>

              <Input
                label="Full Name"
                value={profile.fullName}
                onChange={(e) => setProfile({ ...profile, fullName: e.target.value })}
                disabled={!isEditing}
              />

              <Input
                label="Email"
                type="email"
                value={profile.email}
                onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                disabled={!isEditing}
              />

              <Input
                label="Phone Number"
                value={profile.phone}
                onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                disabled={!isEditing}
              />

              <Input
                label="Location"
                value={profile.location}
                onChange={(e) => setProfile({ ...profile, location: e.target.value })}
                disabled={!isEditing}
              />

              {isEditing && (
                <div className="flex gap-4">
                  <Button type="button" variant="outline" onClick={() => setIsEditing(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" variant="primary">
                    Save Changes
                  </Button>
                </div>
              )}
            </form>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default CustomerProfile;
