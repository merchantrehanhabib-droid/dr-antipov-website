import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import ServiceCard from "@/components/ServiceCard";

/**
 * Procedures Page - Modern Medical Minimalism
 * Detailed information about available medical procedures
 */
export default function Procedures() {
  const procedures = [
    {
      title: "Diagnostic Imaging",
      description: "Advanced imaging technology for accurate diagnosis and treatment planning.",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663091936859/hN8wTLXF9b3qmrSoakSqS5/hero-procedures-QnszBnhtM3Jkm2iNTK56sK.webp",
      features: ["CT scans", "Ultrasound", "Digital X-ray"],
    },
    {
      title: "Minimally Invasive Surgery",
      description: "Advanced surgical techniques with reduced recovery time and minimal scarring.",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663091936859/hN8wTLXF9b3qmrSoakSqS5/hero-procedures-QnszBnhtM3Jkm2iNTK56sK.webp",
      features: ["Laparoscopic procedures", "Endoscopy", "Robotic assistance"],
    },
    {
      title: "Therapeutic Treatments",
      description: "Comprehensive treatment options tailored to your specific medical needs.",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663091936859/hN8wTLXF9b3qmrSoakSqS5/hero-procedures-QnszBnhtM3Jkm2iNTK56sK.webp",
      features: ["Physical therapy", "Pain management", "Rehabilitation"],
    },
    {
      title: "Preventive Care",
      description: "Proactive health management to prevent future medical issues.",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663091936859/hN8wTLXF9b3qmrSoakSqS5/hero-procedures-QnszBnhtM3Jkm2iNTK56sK.webp",
      features: ["Health screening", "Wellness programs", "Preventive counseling"],
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <HeroSection
          title="Our Procedures"
          subtitle="Medical Excellence"
          description="Explore the comprehensive range of medical procedures and treatments we offer."
          backgroundImage="https://d2xsxph8kpxj0f.cloudfront.net/310519663091936859/hN8wTLXF9b3qmrSoakSqS5/hero-procedures-QnszBnhtM3Jkm2iNTK56sK.webp"
          ctaText="Schedule Consultation"
          ctaHref="/appointment"
        />

        {/* Procedures Section */}
        <section className="py-16 md:py-24 bg-white">
          <div className="container">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Advanced Medical Procedures
              </h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                We utilize the latest medical technology and techniques to provide you with the best possible care.
              </p>
            </div>

            {/* Procedures Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {procedures.map((procedure, index) => (
                <ServiceCard
                  key={index}
                  title={procedure.title}
                  description={procedure.description}
                  image={procedure.image}
                  features={procedure.features}
                  href="/appointment"
                />
              ))}
            </div>
          </div>
        </section>

        {/* Procedure Details Section */}
        <section className="py-16 md:py-24 bg-secondary/30">
          <div className="container">
            <div className="max-w-3xl">
              <h2 className="text-3xl font-bold text-foreground mb-6">
                What to Expect
              </h2>

              <div className="space-y-8">
                {[
                  {
                    step: "01",
                    title: "Initial Consultation",
                    description: "We'll discuss your medical history, current symptoms, and treatment goals to develop a personalized plan.",
                  },
                  {
                    step: "02",
                    title: "Diagnostic Assessment",
                    description: "Advanced imaging and diagnostic tests help us understand your condition and determine the best treatment approach.",
                  },
                  {
                    step: "03",
                    title: "Treatment Planning",
                    description: "We'll explain your treatment options, answer all your questions, and create a customized treatment plan.",
                  },
                  {
                    step: "04",
                    title: "Procedure & Recovery",
                    description: "Our experienced team will perform your procedure with precision and provide comprehensive post-care support.",
                  },
                ].map((item, index) => (
                  <div key={index} className="flex gap-6">
                    <div className="flex-shrink-0">
                      <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-primary text-white font-bold">
                        {item.step}
                      </div>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-foreground mb-2">
                        {item.title}
                      </h3>
                      <p className="text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
