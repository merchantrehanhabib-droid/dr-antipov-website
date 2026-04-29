import { Link } from "wouter";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

/**
 * Header Component - Modern Medical Minimalism
 * Navigation bar with logo and menu items
 * Features: Responsive mobile menu, clean typography, teal accent
 */
export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { label: "Home", href: "/" },
    { label: "Financing Options", href: "/financing" },
    { label: "Patient Information", href: "/patient-info" },
    { label: "Book Appointment", href: "/appointment" },
    { label: "Procedures", href: "/procedures" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-border shadow-sm">
      <div className="container flex items-center justify-between h-16 md:h-20">
        {/* Logo */}
        <Link href="/">
          <div className="flex items-center gap-2 cursor-pointer">
            <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-white font-bold text-lg">DA</span>
            </div>
            <span className="hidden sm:inline font-semibold text-lg text-foreground">
              Dr. Antipov
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href}>
              <a className="text-foreground hover:text-primary transition-colors text-sm font-medium">
                {item.label}
              </a>
            </Link>
          ))}
        </nav>

        {/* CTA Button - Desktop */}
        <div className="hidden md:block">
          <Link href="/appointment">
            <Button className="bg-primary hover:bg-primary/90 text-white">
              Book Now
            </Button>
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 hover:bg-secondary rounded-lg transition-colors"
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <nav className="md:hidden border-t border-border bg-white">
          <div className="container py-4 flex flex-col gap-3">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href}>
                <a
                  className="block py-2 text-foreground hover:text-primary transition-colors font-medium"
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </a>
              </Link>
            ))}
            <Link href="/appointment">
              <Button
                className="w-full bg-primary hover:bg-primary/90 text-white mt-2"
                onClick={() => setIsOpen(false)}
              >
                Book Now
              </Button>
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
