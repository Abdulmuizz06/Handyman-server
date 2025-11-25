import { useState, useContext } from 'react';
import { Link, useLocation, useNavigate, Outlet, Navigate } from 'react-router-dom';
import { account } from '../lib/appwrite';
import { UserContext } from '../context/userContext';

const DashboardLayout = () => {
  const { user, setUser } = useContext(UserContext); // <-- THIS IS IMPORTANT
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const customerLinks = [
    { name: 'Dashboard', path: '/dashboard/customer', icon: '📊' },
    { name: 'My Profile', path: '/dashboard/customer/profile', icon: '👤' },
    { name: 'My Bookings', path: '/dashboard/customer/bookings', icon: '📅' },
    { name: 'Messages', path: '/dashboard/customer/messages', icon: '💬' },
    { name: 'Settings', path: '/dashboard/customer/settings', icon: '⚙️' },
  ];

  const artisanLinks = [
    { name: 'Dashboard', path: '/dashboard/artisan', icon: '📊' },
    { name: 'My Profile', path: '/dashboard/artisan/profile', icon: '👤' },
    { name: 'My Jobs', path: '/dashboard/artisan/bookings', icon: '💼' },
    { name: 'Messages', path: '/dashboard/artisan/messages', icon: '💬' },
    { name: 'Settings', path: '/dashboard/artisan/settings', icon: '⚙️' },
  ];

  const links = user?.role === 'customer' ? customerLinks : artisanLinks;

  const handleLogout = async () => {
  try {
    await account.deleteSession({
      sessionId: "current"
    });
    setUser(null);
    navigate("/auth/login");
  } catch (error) {
    console.error("Logout failed:", error);
  }
};



  return (
    <>{user != null ? (<div className="flex h-screen bg-background">
      {/* Sidebar */}
      <aside
        className={`${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } fixed inset-y-0 left-0 z-50 w-64 bg-sidebar border-r border-sidebar-border transition-transform duration-300 ease-in-out md:translate-x-0 md:static`}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center justify-between p-4 border-b border-sidebar-border">
            <Link to="/" className="flex items-center space-x-2">
              <span className="text-2xl">🔧</span>
              <span className="text-xl font-bold text-sidebar-foreground">
                FixItNow
              </span>
            </Link>
            <button
              onClick={() => setIsSidebarOpen(false)}
              className="md:hidden text-sidebar-foreground"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="flex-1 p-4 space-y-2">
            {links.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                  location.pathname === link.path
                    ? 'bg-sidebar-accent text-sidebar-primary font-medium'
                    : 'text-sidebar-foreground hover:bg-sidebar-accent/50'
                }`}
              >
                <span className="text-xl">{link.icon}</span>
                <span>{link.name}</span>
              </Link>
            ))}
          </nav>

          {/* Logout Button */}
          <div className="p-4 border-t border-sidebar-border">
            <button
              onClick={handleLogout}
              className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-sidebar-foreground hover:bg-sidebar-accent/50 transition-colors"
            >
              <span className="text-xl">🚪</span>
              <span>Logout</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <header className="bg-card border-b border-border h-16 flex items-center justify-between px-4 md:px-6">
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="md:hidden text-foreground"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>

          <div className="flex items-center space-x-4 ml-auto">
            <span className="text-sm text-muted-foreground hidden md:inline">
              Welcome back, {user?.role === 'customer' ? 'Customer' : 'Artisan'}!
            </span>
            <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-semibold">
              {user?.role === 'customer' ? 'C' : 'A'}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6">
          <Outlet />
        </main>
      </div>

      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
    </div>) : (
        <Navigate to="/auth/login" />
      )}</>
  );
};

export default DashboardLayout;
