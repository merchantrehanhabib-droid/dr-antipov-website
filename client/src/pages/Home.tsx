import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import ServiceCard from "@/components/ServiceCard";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Stethoscope, Heart, Zap, Users } from "lucide-react";

/**
 * Home Page - Modern Medical Minimalism
 * Landing page showcasing Dr. Antipov's services and expertise
 */
export default function Home() {
  const services = [
    {
      icon: <Stethoscope size={32} />,
      title: "Comprehensive Consultations",
      description: "In-depth medical consultations to understand your health concerns and develop personalized treatment plans.",
      features: ["Detailed health assessment", "Personalized care plans", "Follow-up support"],
      href: "/procedures",
    },
    {
      icon: <Heart size={32} />,
      title: "Advanced Procedures",
      description: "State-of-the-art medical procedures performed with precision and care in our modern facility.",
      features: ["Latest technology", "Experienced team", "Patient comfort"],
      href: "/procedures",
    },
    {
      icon: <Zap size={32} />,
      title: "Quick Recovery",
      description: "Minimally invasive techniques designed to reduce recovery time and get you back to your life faster.",
      features: ["Minimal downtime", "Proven results", "Expert aftercare"],
      href: "/procedures",
    },
    {
      icon: <Users size={32} />,
      title: "Patient Support",
      description: "Comprehensive support throughout your treatment journey with dedicated patient care coordinators.",
      features: ["24/7 support", "Clear communication", "Compassionate care"],
      href: "/patient-info",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <HeroSection
          title="Your Health, Our Priority"
          subtitle="Welcome to Dr. Antipov's Medical Practice"
          description="Providing exceptional medical care with cutting-edge technology and a patient-first approach."
          backgroundImage="https://d2xsxph8kpxj0f.cloudfront.net/310519663091936859/hN8wTLXF9b3qmrSoakSqS5/hero-home-gtuEqSV5QCCaMdpPY6Csec.webp"
          ctaText="Book an Appointment"
          ctaHref="/appointment"
          secondaryCta={{
            text: "Learn About Services",
            href: "/procedures",
          }}
        />

        {/* Services Section */}
        <section className="py-16 md:py-24 bg-white">
          <div className="container">
            <div className="text-center mb-12">
              <p className="text-primary font-medium text-sm uppercase tracking-wide mb-2">
                Our Services
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Comprehensive Medical Care
              </h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                We offer a wide range of medical services designed to meet your healthcare needs with excellence and compassion.
              </p>
            </div>

            {/* Services Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {services.map((service, index) => (
                <ServiceCard
                  key={index}
                  icon={service.icon}
                  title={service.title}
                  description={service.description}
                  features={service.features}
                  href={service.href}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section className="py-16 md:py-24 bg-secondary/30">
          <div className="container">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              {/* Content */}
              <div>
                <p className="text-primary font-medium text-sm uppercase tracking-wide mb-2">
                  Why Choose Us
                </p>
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                  Excellence in Medical Care
                </h2>
                <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
                  With over 20 years of experience, Dr. Antipov has established a reputation for delivering exceptional results and prioritizing patient satisfaction above all else.
                </p>

                <ul className="space-y-4 mb-8">
                  {[
                    "Board-certified medical professional",
                    "State-of-the-art medical facility",
                    "Personalized treatment plans",
                    "Compassionate patient care",
                    "Advanced diagnostic technology",
                    "Flexible financing options",
                  ].map((item, index) => (
                    <li key={index} className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                        <span className="text-white text-xs font-bold">✓</span>
                      </div>
                      <span className="text-foreground">{item}</span>
                    </li>
                  ))}
                </ul>

                <Link href="/appointment">
                  <Button className="bg-primary hover:bg-primary/90 text-white px-8 py-6 text-base font-medium">
                    Schedule Your Consultation
                  </Button>
                </Link>
              </div>

              {/* Image */}
              <div className="relative h-96 rounded-lg overflow-hidden shadow-lg">
                <img
                  src="https://d2xsxph8kpxj0f.cloudfront.net/310519663091936859/hN8wTLXF9b3qmrSoakSqS5/hero-appointment-B7EcMEhoN6DxA7uZhczcnR.webp"
                  alt="Medical consultation"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24 bg-primary text-white">
          <div className="container text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Take the Next Step?
            </h2>
            <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
              Schedule your consultation today and experience the difference that expert medical care can make.
            </p>
            <Link href="/appointment">
              <Button className="bg-white hover:bg-white/90 text-primary px-8 py-6 text-base font-medium">
                Book Your Appointment Now
              </Button>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
