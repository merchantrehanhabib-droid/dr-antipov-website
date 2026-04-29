import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";

interface HeroSectionProps {
  title: string;
  subtitle: string;
  description?: string;
  backgroundImage: string;
  ctaText?: string;
  ctaHref?: string;
  secondaryCta?: {
    text: string;
    href: string;
  };
}

/**
 * Hero Section Component - Modern Medical Minimalism
 * Large hero banner with background image and call-to-action
 * Features: Responsive layout, overlay text, professional imagery
 */
export default function HeroSection({
  title,
  subtitle,
  description,
  backgroundImage,
  ctaText = "Learn More",
  ctaHref = "#",
  secondaryCta,
}: HeroSectionProps) {
  return (
    <div className="relative w-full h-[500px] md:h-[600px] overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('${backgroundImage}')`,
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Content */}
      <div className="relative h-full flex items-center">
        <div className="container">
          <div className="max-w-2xl">
            {/* Subtitle */}
            {subtitle && (
              <p className="text-white/90 text-sm md:text-base font-medium mb-3 uppercase tracking-wide">
                {subtitle}
              </p>
            )}

            {/* Title */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight">
              {title}
            </h1>

            {/* Description */}
            {description && (
              <p className="text-white/90 text-lg md:text-xl mb-8 leading-relaxed max-w-xl">
                {description}
              </p>
            )}

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href={ctaHref}>
                <Button className="bg-primary hover:bg-primary/90 text-white px-8 py-6 text-base font-medium flex items-center gap-2">
                  {ctaText}
                  <ArrowRight size={20} />
                </Button>
              </Link>
              {secondaryCta && (
                <Link href={secondaryCta.href}>
                  <Button
                    variant="outline"
                    className="border-white text-white hover:bg-white/10 px-8 py-6 text-base font-medium"
                  >
                    {secondaryCta.text}
                  </Button>
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
