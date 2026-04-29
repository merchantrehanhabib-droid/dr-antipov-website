import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { FileText, CheckCircle, AlertCircle, HelpCircle } from "lucide-react";

/**
 * Patient Information Page - Modern Medical Minimalism
 * Resources and guidelines for patients
 */
export default function PatientInfo() {
  const resources = [
    {
      icon: <FileText size={24} />,
      title: "Pre-Appointment Checklist",
      description: "Important information to prepare for your visit.",
      items: [
        "Bring valid insurance card and photo ID",
        "Arrive 15 minutes early",
        "Complete medical history form",
        "List current medications",
        "Write down questions or concerns",
      ],
    },
    {
      icon: <CheckCircle size={24} />,
      title: "After Your Appointment",
      description: "Follow-up care and recovery guidelines.",
      items: [
        "Follow all post-care instructions",
        "Take prescribed medications as directed",
        "Attend follow-up appointments",
        "Contact us with any concerns",
        "Report any unusual symptoms",
      ],
    },
    {
      icon: <AlertCircle size={24} />,
      title: "When to Seek Emergency Care",
      description: "Important warning signs to watch for.",
      items: [
        "Severe chest pain or difficulty breathing",
        "Sudden severe headache",
        "Loss of consciousness",
        "Severe bleeding",
        "Sudden vision changes",
      ],
    },
    {
      icon: <HelpCircle size={24} />,
      title: "Frequently Asked Questions",
      description: "Common questions about our services.",
      items: [
        "What insurance plans do you accept?",
        "How long are appointments?",
        "Do you offer payment plans?",
        "What is your cancellation policy?",
        "How do I access my medical records?",
      ],
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-12 md:py-16 bg-primary text-white">
          <div className="container">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Patient Information</h1>
            <p className="text-white/90 text-lg max-w-2xl">
              Everything you need to know about preparing for your visit and caring for yourself after treatment.
            </p>
          </div>
        </section>

        {/* Resources Section */}
        <section className="py-16 md:py-24 bg-white">
          <div className="container">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {resources.map((resource, index) => (
                <div key={index} className="bg-white border border-border rounded-lg p-8 hover:shadow-lg transition-shadow">
                  <div className="text-primary mb-4">{resource.icon}</div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">{resource.title}</h3>
                  <p className="text-muted-foreground mb-6">{resource.description}</p>
                  <ul className="space-y-3">
                    {resource.items.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <span className="text-primary font-bold mt-0.5">•</span>
                        <span className="text-foreground">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Insurance & Payment Section */}
        <section className="py-16 md:py-24 bg-secondary/30">
          <div className="container">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold text-foreground mb-6">Insurance & Payment</h2>
                <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
                  We accept most major insurance plans and offer flexible payment options to make healthcare accessible and affordable for all our patients.
                </p>

                <div className="space-y-4 mb-8">
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Accepted Insurance Plans</h4>
                    <p className="text-muted-foreground">
                      We work with most major insurance providers. Please contact us to verify your coverage.
                    </p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Payment Options</h4>
                    <ul className="space-y-2 text-muted-foreground">
                      <li>• Credit and debit cards</li>
                      <li>• Insurance billing</li>
                      <li>• Payment plans</li>
                      <li>• Medical financing</li>
                    </ul>
                  </div>
                </div>

                <Link href="/financing">
                  <Button className="bg-primary hover:bg-primary/90 text-white">
                    Learn About Financing Options
                  </Button>
                </Link>
              </div>

              <div className="bg-white rounded-lg p-8 border border-border">
                <h3 className="text-xl font-semibold text-foreground mb-6">Quick Reference</h3>
                <div className="space-y-4">
                  <div className="pb-4 border-b border-border">
                    <p className="font-medium text-foreground">Office Hours</p>
                    <p className="text-muted-foreground">Monday - Friday: 9:00 AM - 5:00 PM</p>
                    <p className="text-muted-foreground">Saturday - Sunday: Closed</p>
                  </div>

                  <div className="pb-4 border-b border-border">
                    <p className="font-medium text-foreground">Phone</p>
                    <p className="text-muted-foreground">(555) 123-4567</p>
                  </div>

                  <div className="pb-4 border-b border-border">
                    <p className="font-medium text-foreground">Email</p>
                    <p className="text-muted-foreground">info@drantipov.com</p>
                  </div>

                  <div>
                    <p className="font-medium text-foreground">Address</p>
                    <p className="text-muted-foreground">123 Medical Plaza, Suite 100</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Medical Records Section */}
        <section className="py-16 md:py-24 bg-white">
          <div className="container max-w-3xl">
            <h2 className="text-3xl font-bold text-foreground mb-6">Medical Records</h2>
            <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
              You have the right to access and obtain copies of your medical records. We can provide these in electronic or paper format.
            </p>

            <div className="bg-secondary/30 rounded-lg p-8 space-y-4">
              <h3 className="font-semibold text-foreground">How to Request Your Records</h3>
              <ol className="space-y-3 list-decimal list-inside text-muted-foreground">
                <li>Call our office at (555) 123-4567</li>
                <li>Complete a medical records release form</li>
                <li>Specify the date range and documents needed</li>
                <li>Choose your preferred format (electronic or paper)</li>
                <li>Allow 5-7 business days for processing</li>
              </ol>
              <p className="text-sm text-muted-foreground mt-4">
                A small copying and handling fee may apply. Please contact our office for details.
              </p>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24 bg-primary text-white">
          <div className="container text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Have Questions?
            </h2>
            <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
              Our patient care team is here to help. Don't hesitate to reach out with any questions or concerns.
            </p>
            <Link href="/appointment">
              <Button className="bg-white hover:bg-white/90 text-primary px-8 py-6 text-base font-medium">
                Contact Us Today
              </Button>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
