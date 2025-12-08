import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-sidebar text-sidebar-foreground mt-auto">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <span className="text-2xl">🔧</span>
              <span className="text-xl font-bold">FixItNow</span>
            </div>
            <p className="text-sidebar-foreground/70 text-sm">
              Connecting you with trusted local artisans and handymen for all your repair needs.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="text-sidebar-foreground/70 hover:text-sidebar-primary transition-colors">Home</Link></li>
              <li><Link to="/services" className="text-sidebar-foreground/70 hover:text-sidebar-primary transition-colors">Find Technicians</Link></li>
              <li><a href="#how-it-works" className="text-sidebar-foreground/70 hover:text-sidebar-primary transition-colors">How It Works</a></li>
            </ul>
          </div>

          {/* For Artisans */}
          <div>
            <h3 className="font-semibold mb-4">For Artisans</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/auth/register" className="text-sidebar-foreground/70 hover:text-sidebar-primary transition-colors">Register as Artisan</Link></li>
              <li><Link to="/auth/login" className="text-sidebar-foreground/70 hover:text-sidebar-primary transition-colors">Artisan Login</Link></li>
              <li><a href="#benefits" className="text-sidebar-foreground/70 hover:text-sidebar-primary transition-colors">Benefits</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4">Contact</h3>
            <ul className="space-y-2 text-sm text-sidebar-foreground/70">
              <li>Email: lawalmuizz234@gmail.com</li>
              <li>Phone: +234 806 241 8625</li>
              <li>Lagos, Nigeria</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-sidebar-border mt-8 pt-8 text-center text-sm text-sidebar-foreground/70">
          <p>&copy; Mullerchase 2025. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
