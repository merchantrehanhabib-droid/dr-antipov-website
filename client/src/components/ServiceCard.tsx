import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

interface ServiceCardProps {
  icon?: React.ReactNode;
  title: string;
  description: string;
  image?: string;
  href?: string;
  features?: string[];
}

/**
 * Service Card Component - Modern Medical Minimalism
 * Displays service/procedure information with optional image
 * Features: Clean layout, icon support, call-to-action
 */
export default function ServiceCard({
  icon,
  title,
  description,
  image,
  href = "#",
  features,
}: ServiceCardProps) {
  return (
    <div className="bg-white rounded-lg border border-border overflow-hidden hover:shadow-lg transition-shadow duration-300">
      {/* Image */}
      {image && (
        <div className="h-48 overflow-hidden bg-secondary">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
          />
        </div>
      )}

      {/* Content */}
      <div className="p-6">
        {/* Icon */}
        {icon && (
          <div className="mb-4 text-primary">
            {icon}
          </div>
        )}

        {/* Title */}
        <h3 className="text-xl font-semibold text-foreground mb-2">
          {title}
        </h3>

        {/* Description */}
        <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
          {description}
        </p>

        {/* Features */}
        {features && features.length > 0 && (
          <ul className="space-y-2 mb-6">
            {features.map((feature, index) => (
              <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                <span className="text-primary font-bold mt-0.5">•</span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        )}

        {/* CTA */}
        <Link href={href}>
          <Button
            variant="ghost"
            className="text-primary hover:text-primary/80 p-0 h-auto font-medium flex items-center gap-2"
          >
            Learn More
            <ArrowRight size={16} />
          </Button>
        </Link>
      </div>
    </div>
  );
}
