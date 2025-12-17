import { Link } from "react-router-dom";
import Lightlogo from "../../assets/LightNavlogo.svg";

const Footer = () => {
  return (
    <footer
      className="w-full mt-20 transition-colors duration-300
      bg-gray-200 text-gray-700
      dark:bg-[#0f0c1c] dark:text-gray-300"
    >
      {/* Top Section */}
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div>
          <img
            src={Lightlogo}
            alt="Logo"
            className="h-12 mb-4 hidden dark:block"
          />

          <p className="text-sm leading-relaxed">
            A modern platform built to simplify management, enhance
            productivity, and deliver a smooth digital experience.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/" className="hover:text-indigo-500">
                Home
              </Link>
            </li>
            <li>
              <Link to="/features" className="hover:text-indigo-500">
                Features
              </Link>
            </li>
            <li>
              <Link to="/services" className="hover:text-indigo-500">
                Services
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-indigo-500">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Services</h3>
          <ul className="space-y-2 text-sm">
            <li>Student Management</li>
            <li>Staff Management</li>
            <li>Attendance Tracking</li>
            <li>Reports & Analytics</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Contact</h3>
          <ul className="space-y-2 text-sm">
            <li>Email: myschool@gmail.com</li>
            <li>Phone: +91 00000 00000</li>
            <li>Location: India</li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-300 dark:border-gray-700 text-center py-4 text-sm">
        © {new Date().getFullYear()} MySchool. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
