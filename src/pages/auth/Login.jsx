import { useState, useContext } from "react";
import { Link, useNavigate, Navigate } from "react-router-dom";
import { account, tablesDB} from "../../lib/appwrite";
import { UserContext } from "./../../context/userContext";

import MainLayout from "../../layouts/MainLayout";
import Button from "../../components/Button";
import Card, { CardHeader, CardContent } from "../../components/Card";
import Input from "../../components/Input";
import Select from "../../components/Select";


const Login = () => {
  const { user, setUser } = useContext(UserContext);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({   
    email: "",
    password: "",
  });

  
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      
      const currentUser = await account.createEmailPasswordSession(
        {
          email: formData.email,
          password: formData.password,
        }
      );
      console.log(currentUser);
      const userProfile = await tablesDB.getRow({
                databaseId:'692554d7001e557a1acd',
                tableId:'users',
                rowId: currentUser.userId,
          })
            setUser({email:userProfile.email, role:userProfile.role, $id:currentUser.$id, name:userProfile.fullName});

      if(userProfile.role === "artisan"){
        navigate("/dashboard/artisan");
        return;
      }

      navigate("/dashboard/customer");
    } catch (error) {
      // console.error("Login error:", error);      
    }


  };

  return (
    <>
    {user !=null ? <Navigate to={`/dashboard/${user?.role}`} /> : <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center py-12 px-4 bg-muted">
      <Card className="w-full max-w-md">
        <CardHeader>
          <h1 className="text-3xl font-bold text-center text-foreground">
            Welcome Back
          </h1>
          <p className="text-center text-muted-foreground mt-2">
            Login to your account
          </p>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <Select
              label="I am a"
              value={formData.role}
              onChange={(e) =>
                setFormData({ ...formData, role: e.target.value })
              }
              options={[
                { value: "customer", label: "Customer" },
                { value: "artisan", label: "Artisan" },
              ]}
            />

            <Input
              label="Email"
              type="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              required
            />

            <Input
              label="Password"
              type="password"
              placeholder="••••••••"
              value={formData.password}
              onChange={(e) =>
                setFormData({ ...formData, password: e.target.value })
              }
              required
            />

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center">
                <input type="checkbox" className="mr-2" />
                <span className="text-muted-foreground">Remember me</span>
              </label>

              <a href="#" className="text-primary hover:underline">
                Forgot password?
              </a>
            </div>

            <Button type="submit" variant="primary" size="lg" fullWidth>
              Login
            </Button>
          </form>

          <p className="text-center text-sm text-muted-foreground mt-6">
            Don't have an account?{" "}
            <Link
              to="/auth/register"
              className="text-primary hover:underline font-medium"
            >
              Create one
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>}
    </>
    
  );
};

export default Login;
