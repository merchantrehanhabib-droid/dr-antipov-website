import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { CreditCard, DollarSign, TrendingDown, Shield } from "lucide-react";

/**
 * Financing Page - Modern Medical Minimalism
 * Information about payment plans and financing options
 */
export default function Financing() {
  const plans = [
    {
      icon: <CreditCard size={32} />,
      title: "Insurance Coverage",
      description: "We accept most major insurance plans.",
      features: [
        "Direct billing to insurance",
        "Coverage verification available",
        "Help with claims",
        "Transparent pricing",
      ],
      highlight: false,
    },
    {
      icon: <DollarSign size={32} />,
      title: "Payment Plans",
      description: "Flexible payment options tailored to your budget.",
      features: [
        "No interest for 12 months",
        "Flexible monthly payments",
        "Easy application process",
        "Fast approval",
      ],
      highlight: true,
    },
    {
      icon: <TrendingDown size={32} />,
      title: "Medical Financing",
      description: "Specialized financing for medical procedures.",
      features: [
        "Competitive rates",
        "Extended terms available",
        "Quick funding",
        "Dedicated support",
      ],
      highlight: false,
    },
    {
      icon: <Shield size={32} />,
      title: "Discount Programs",
      description: "Special pricing for uninsured patients.",
      features: [
        "Up to 20% discount",
        "Membership benefits",
        "Annual wellness package",
        "Priority scheduling",
      ],
      highlight: false,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-12 md:py-16 bg-primary text-white">
          <div className="container">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Financing Options</h1>
            <p className="text-white/90 text-lg max-w-2xl">
              We believe quality healthcare should be accessible and affordable. Explore our flexible financing solutions.
            </p>
          </div>
        </section>

        {/* Financing Plans Section */}
        <section className="py-16 md:py-24 bg-white">
          <div className="container">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Flexible Payment Solutions
              </h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Choose the payment option that works best for your situation.
              </p>
            </div>

            {/* Plans Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {plans.map((plan, index) => (
                <div
                  key={index}
                  className={`rounded-lg p-8 border transition-all ${
                    plan.highlight
                      ? "bg-primary text-white border-primary shadow-lg scale-105"
                      : "bg-white border-border hover:shadow-lg"
                  }`}
                >
                  <div className={`mb-4 ${plan.highlight ? "text-white" : "text-primary"}`}>
                    {plan.icon}
                  </div>

                  <h3 className={`text-xl font-semibold mb-2 ${plan.highlight ? "text-white" : "text-foreground"}`}>
                    {plan.title}
                  </h3>

                  <p className={`text-sm mb-6 ${plan.highlight ? "text-white/90" : "text-muted-foreground"}`}>
                    {plan.description}
                  </p>

                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className={`font-bold mt-0.5 ${plan.highlight ? "text-white" : "text-primary"}`}>
                          ✓
                        </span>
                        <span className={plan.highlight ? "text-white/90" : "text-foreground"}>
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <Link href="/appointment">
                    <Button
                      className={
                        plan.highlight
                          ? "w-full bg-white hover:bg-white/90 text-primary"
                          : "w-full bg-primary hover:bg-primary/90 text-white"
                      }
                    >
                      Learn More
                    </Button>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="py-16 md:py-24 bg-secondary/30">
          <div className="container">
            <h2 className="text-3xl font-bold text-foreground mb-12 text-center">
              How Our Financing Works
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {[
                {
                  step: "1",
                  title: "Consultation",
                  description: "Discuss your treatment needs and financial situation with our team.",
                },
                {
                  step: "2",
                  title: "Estimate",
                  description: "Receive a detailed cost estimate for your procedure or treatment.",
                },
                {
                  step: "3",
                  title: "Financing",
                  description: "Choose a financing option that fits your budget and needs.",
                },
                {
                  step: "4",
                  title: "Treatment",
                  description: "Proceed with your treatment with a clear payment plan in place.",
                },
              ].map((item, index) => (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 rounded-full bg-primary text-white flex items-center justify-center font-bold text-2xl mx-auto mb-4">
                    {item.step}
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
                  <p className="text-muted-foreground text-sm">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 md:py-24 bg-white">
          <div className="container max-w-3xl">
            <h2 className="text-3xl font-bold text-foreground mb-12 text-center">
              Frequently Asked Questions
            </h2>

            <div className="space-y-6">
              {[
                {
                  q: "Do you accept insurance?",
                  a: "Yes, we accept most major insurance plans. Contact us to verify your coverage.",
                },
                {
                  q: "What if I don't have insurance?",
                  a: "We offer discount programs and payment plans for uninsured patients. Our team can help you find an affordable solution.",
                },
                {
                  q: "Are there any hidden fees?",
                  a: "No. We provide transparent pricing with a detailed estimate before any treatment begins.",
                },
                {
                  q: "Can I set up a payment plan?",
                  a: "Yes. We offer flexible payment plans with no interest for the first 12 months.",
                },
                {
                  q: "How long does financing approval take?",
                  a: "Most financing applications are approved within 24-48 hours.",
                },
                {
                  q: "What payment methods do you accept?",
                  a: "We accept credit cards, debit cards, checks, and electronic transfers.",
                },
              ].map((item, index) => (
                <div key={index} className="border-b border-border pb-6 last:border-b-0">
                  <h3 className="font-semibold text-foreground mb-2">{item.q}</h3>
                  <p className="text-muted-foreground">{item.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24 bg-primary text-white">
          <div className="container text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Get Started?
            </h2>
            <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
              Let's discuss which financing option is best for you and schedule your consultation.
            </p>
            <Link href="/appointment">
              <Button className="bg-white hover:bg-white/90 text-primary px-8 py-6 text-base font-medium">
                Schedule Consultation
              </Button>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
