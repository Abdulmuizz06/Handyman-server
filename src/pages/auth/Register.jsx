import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import MainLayout from '../../layouts/MainLayout';
import Button from '../../components/Button';
import Card, { CardHeader, CardContent } from '../../components/Card';
import Input from '../../components/Input';
import Select from '../../components/Select';
import TextArea from '../../components/TextArea';
import { ID } from 'appwrite';
import { account, tablesDB } from "../../lib/appwrite";

const DB_ID = "your_database_id";
const PROFILES_COLLECTION = "profiles_collection_id";

const Register = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("customer");
 

  const [customerData, setCustomerData] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    location: "",
  });

  const [artisanData, setArtisanData] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    location: "",
    skill: "",
    experience: "",
    priceRange: "",
    bio: "",
  });

 
  const createProfile = async (data) => {
    return await tablesDB.createDocument(
      DB_ID,
      PROFILES_COLLECTION,
      ID.unique(),
      data
    );
  };


  const handleCustomerSubmit = async (e) => {
    e.preventDefault();

    try {
      const newCustomer = await account.create({
        userId: ID.unique(),
        email: customerData.email,
        password: customerData.password,
        name: customerData.fullName
      });

      await tablesDB.createRow(
        {databaseId:'692554d7001e557a1acd',
          tableId:'users',
          rowId: newCustomer.$id,
          data: {
            fullName: customerData.fullName,
            email: customerData.email,
            phone: customerData.phone,
            location: customerData.location,
            role: "customer",
        }}
      )
      
      navigate("/dashboard/customer");
    } catch (error) {
      console.error("Customer registration error:", error);
      alert(error.message);
    }
  };


  const handleArtisanSubmit = async (e) => {
    e.preventDefault();

    try {
      const newArtisan = await account.create({
        userId: ID.unique(),
        email: artisanData.email,
        password: artisanData.password,
        name: artisanData.fullName
      });

      await tablesDB.createRow(
        {databaseId:'692554d7001e557a1acd',
          tableId:'users',
          rowId: newArtisan.$id,
          data: {
            fullName: artisanData.fullName,
            email: artisanData.email,
            phone: artisanData.phone,
            location: artisanData.location,
            skill: artisanData.skill,
            experience: artisanData.experience,
            priceRange: artisanData.priceRange,
            bio: artisanData.bio,
            role: "artisan",
        }}
      )

      
      navigate("/dashboard/artisan");
    } catch (error) {
      console.error("Artisan registration error:", error.message);
    }
  };

  return (
    <MainLayout>
      <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center py-12 px-4 bg-muted">
        <Card className="w-full max-w-2xl">
          <CardHeader>
            <h1 className="text-3xl font-bold text-center text-foreground">
              Create Account
            </h1>
            <p className="text-center text-muted-foreground mt-2">
              Join our community today
            </p>
          </CardHeader>

          <CardContent>
            {/* Tabs */}
            <div className="flex border-b border-border mb-6">
              <button
                onClick={() => setActiveTab("customer")}
                className={`flex-1 py-3 font-medium transition-colors ${
                  activeTab === "customer"
                    ? "border-b-2 border-primary text-primary"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Customer
              </button>

              <button
                onClick={() => setActiveTab("artisan")}
                className={`flex-1 py-3 font-medium transition-colors ${
                  activeTab === "artisan"
                    ? "border-b-2 border-primary text-primary"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Artisan
              </button>
            </div>

            {/* CUSTOMER FORM */}
            {activeTab === "customer" && (
              <form onSubmit={handleCustomerSubmit} className="space-y-4">
                <Input
                  label="Full Name"
                  value={customerData.fullName}
                  onChange={(e) =>
                    setCustomerData({ ...customerData, fullName: e.target.value })
                  }
                  required
                />

                <Input
                  label="Email"
                  type="email"
                  value={customerData.email}
                  onChange={(e) =>
                    setCustomerData({ ...customerData, email: e.target.value })
                  }
                  required
                />

                <Input
                  label="Phone Number"
                  type="tel"
                  value={customerData.phone}
                  onChange={(e) =>
                    setCustomerData({ ...customerData, phone: e.target.value })
                  }
                  required
                />

                <Input
                  label="Password"
                  type="password"
                  value={customerData.password}
                  onChange={(e) =>
                    setCustomerData({ ...customerData, password: e.target.value })
                  }
                  required
                />

                <Input
                  label="Location"
                  value={customerData.location}
                  onChange={(e) =>
                    setCustomerData({ ...customerData, location: e.target.value })
                  }
                  required
                />

                <Button type="submit" variant="primary" size="lg" fullWidth>
                  Register as Customer
                </Button>
              </form>
            )}

            {/* ARTISAN FORM */}
            {activeTab === "artisan" && (
              <form onSubmit={handleArtisanSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="Full Name"
                    value={artisanData.fullName}
                    onChange={(e) =>
                      setArtisanData({ ...artisanData, fullName: e.target.value })
                    }
                    required
                  />
                  <Input
                    label="Email"
                    type="email"
                    value={artisanData.email}
                    onChange={(e) =>
                      setArtisanData({ ...artisanData, email: e.target.value })
                    }
                    required
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="Phone Number"
                    type="tel"
                    value={artisanData.phone}
                    onChange={(e) =>
                      setArtisanData({ ...artisanData, phone: e.target.value })
                    }
                    required
                  />
                  <Input
                    label="Password"
                    type="password"
                    value={artisanData.password}
                    onChange={(e) =>
                      setArtisanData({ ...artisanData, password: e.target.value })
                    }
                    required
                  />
                </div>

                <Input
                  label="Location"
                  value={artisanData.location}
                  onChange={(e) =>
                    setArtisanData({ ...artisanData, location: e.target.value })
                  }
                  required
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Select
                    label="Skill Type"
                    value={artisanData.skill}
                    onChange={(e) =>
                      setArtisanData({ ...artisanData, skill: e.target.value })
                    }
                    options={["Plumber", "Electrician", "Carpenter", "Painter"]} 
                    required
                  />

                  <Input
                    label="Years of Experience"
                    type="number"
                    value={artisanData.experience}
                    onChange={(e) =>
                      setArtisanData({ ...artisanData, experience: e.target.value })
                    }
                    required
                  />
                </div>

                <Input
                  label="Price Range"
                  value={artisanData.priceRange}
                  onChange={(e) =>
                    setArtisanData({ ...artisanData, priceRange: e.target.value })
                  }
                  required
                />

                <TextArea
                  label="Short Bio"
                  value={artisanData.bio}
                  onChange={(e) =>
                    setArtisanData({ ...artisanData, bio: e.target.value })
                  }
                  rows={3}
                  required
                />

                <Button type="submit" variant="primary" size="lg" fullWidth>
                  Register as Artisan
                </Button>
              </form>
            )}

            <p className="text-center text-sm text-muted-foreground mt-6">
              Already have an account?{" "}
              <Link to="/auth/login" className="text-primary hover:underline font-medium">
                Login here
              </Link>
            </p>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
};

export default Register;
