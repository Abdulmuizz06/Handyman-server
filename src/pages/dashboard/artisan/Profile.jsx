import React, { useState } from 'react';
import DashboardLayout from '../../../layouts/DashboardLayout';
import Card, { CardHeader, CardContent } from '../../../components/Card';
import Input from '../../../components/Input';
import Select from '../../../components/Select';
import TextArea from '../../../components/TextArea';
import Button from '../../../components/Button';
import Badge from '../../../components/Badge';
import { serviceCategories } from '../../../data/artisans';

const ArtisanProfile = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    fullName: 'Chukwudi Okafor',
    email: 'chukwudi@email.com',
    phone: '+234 801 234 5678',
    location: 'Ikeja, Lagos',
    skill: 'Plumber',
    experience: '5',
    priceRange: '₦5,000 - ₦15,000',
    bio: 'Experienced plumber specializing in residential and commercial plumbing. Available for emergencies 24/7.',
    services: 'Leak fixing, Pipe installation, Bathroom setup',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: connect to API
    console.log('Updated profile:', profile);
    setIsEditing(false);
    alert('Profile updated successfully!');
  };

  return (
    <DashboardLayout role="artisan">
      <div className="max-w-3xl">
        <h1 className="text-3xl font-bold text-foreground mb-6">My Profile</h1>

        <Card className="mb-6">
          <CardHeader className="border-b border-border">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <h2 className="text-xl font-semibold text-foreground">Professional Information</h2>
                <Badge variant="success">Verified</Badge>
              </div>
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

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Select
                  label="Skill Type"
                  value={profile.skill}
                  onChange={(e) => setProfile({ ...profile, skill: e.target.value })}
                  options={serviceCategories.map(cat => cat.name)}
                  disabled={!isEditing}
                />

                <Input
                  label="Years of Experience"
                  value={profile.experience}
                  onChange={(e) => setProfile({ ...profile, experience: e.target.value })}
                  disabled={!isEditing}
                />
              </div>

              <Input
                label="Price Range"
                value={profile.priceRange}
                onChange={(e) => setProfile({ ...profile, priceRange: e.target.value })}
                disabled={!isEditing}
              />

              <TextArea
                label="Bio"
                value={profile.bio}
                onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                rows={3}
                disabled={!isEditing}
              />

              <TextArea
                label="Services (comma-separated)"
                value={profile.services}
                onChange={(e) => setProfile({ ...profile, services: e.target.value })}
                rows={2}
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

export default ArtisanProfile;
