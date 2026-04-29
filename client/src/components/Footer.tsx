import { Link } from "wouter";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

/**
 * Footer Component - Modern Medical Minimalism
 * Contact information and links in a clean, organized layout
 */
export default function Footer() {
  return (
    <footer className="bg-foreground text-white mt-20">
      <div className="container py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Dr. Antipov</h3>
            <p className="text-white/80 text-sm leading-relaxed">
              Providing exceptional medical care with a focus on patient comfort and professional expertise.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/">
                  <a className="text-white/80 hover:text-white transition-colors">Home</a>
                </Link>
              </li>
              <li>
                <Link href="/procedures">
                  <a className="text-white/80 hover:text-white transition-colors">Procedures</a>
                </Link>
              </li>
              <li>
                <Link href="/patient-info">
                  <a className="text-white/80 hover:text-white transition-colors">Patient Info</a>
                </Link>
              </li>
              <li>
                <Link href="/financing">
                  <a className="text-white/80 hover:text-white transition-colors">Financing</a>
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <Phone size={16} className="mt-0.5 flex-shrink-0" />
                <span className="text-white/80">(555) 123-4567</span>
              </li>
              <li className="flex items-start gap-2">
                <Mail size={16} className="mt-0.5 flex-shrink-0" />
                <span className="text-white/80">info@drantipov.com</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin size={16} className="mt-0.5 flex-shrink-0" />
                <span className="text-white/80">123 Medical Plaza, Suite 100</span>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-semibold mb-4">Hours</h4>
            <ul className="space-y-2 text-sm text-white/80">
              <li className="flex items-center gap-2">
                <Clock size={16} />
                <span>Mon - Fri: 9am - 5pm</span>
              </li>
              <li className="text-white/60">Sat - Sun: Closed</li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-white/60">
            <p>&copy; 2024 Dr. Antipov. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
