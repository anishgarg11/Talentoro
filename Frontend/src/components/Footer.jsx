import {
  Mail,
  MapPin,
  Phone,
  Facebook,
  Twitter,
  Github,
  Linkedin,
} from "lucide-react";
import logo from "../images/Logo2.png";
import { Link } from "react-router";

const Footer = () => {
  return (
    <footer className="bg-[#0F172A]  text-white pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Logo + About */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <img src={logo} alt="Talentoro" className="h-12 w-auto" />
            <h2 className="text-xl font-semibold tracking-wide">
              <Link to="/">TALENTORO</Link>
            </h2>
          </div>
          <p className="text-gray-300 text-sm leading-6">
            Talentoro connects recruiters and job seekers with an easy-to-use
            platform built for modern hiring experiences.
          </p>

          {/* Social Icons with Links */}
          <div className="flex gap-4 mt-5">
            <a
              href="https://facebook.com/yourpage"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Facebook className="cursor-pointer hover:text-blue-400" />
            </a>

            <a
              href="https://twitter.com/yourpage"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Twitter className="cursor-pointer hover:text-blue-300" />
            </a>

            <a
              href="https://github.com/anishgarg11"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github className="cursor-pointer hover:text-pink-400" />
            </a>

            <a
              href="https://www.linkedin.com/in/anishgarg11/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Linkedin className="cursor-pointer hover:text-blue-500" />
            </a>
          </div>
        </div>

        {/* Company */}
        <div>
          <h3 className="font-semibold text-lg mb-4">Company</h3>
          <ul className="space-y-3 text-gray-300 text-sm">
  <li>
    <Link to="/about" className="hover:text-white cursor-pointer">
      About Us
    </Link>
  </li>

  <li>
    <Link to="/careers" className="hover:text-white cursor-pointer">
      Careers
    </Link>
  </li>

  <li>
    <Link to="/blogs" className="hover:text-white cursor-pointer">
      Blogs
    </Link>
  </li>

  <li>
    <Link to="/press" className="hover:text-white cursor-pointer">
      Press
    </Link>
  </li>
</ul>

        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
          <ul className="space-y-3 text-gray-300 text-sm">
            <li>
              <Link to="/jobs" className="hover:text-white cursor-pointer">Find Jobs</Link></li>
            <li>
              <Link to="/admin/jobs/postJob" className="hover:text-white cursor-pointer">Post a Job
              </Link>
              </li>
            <li className="hover:text-white cursor-pointer">Recruiters</li>
            <li>
              <Link to="/browse" className="hover:text-white cursor-pointer">
              Browse Categories
              
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-semibold text-lg mb-4">Contact</h3>
          <ul className="space-y-4 text-gray-300 text-sm">
            <li className="flex items-center gap-2">
              <MapPin size={18} /> Faridabad, Haryana, India
            </li>
            <li className="flex items-center gap-2">
            <Link to="/contact">Contact Us</Link>
            </li>
            <li className="flex items-center gap-2">
              <Mail size={18} /> support@talentoro.com
            </li>
          </ul>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-gray-700 mt-10 pt-4 text-center text-gray-400 text-sm">
        © {new Date().getFullYear()} Talentoro. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
