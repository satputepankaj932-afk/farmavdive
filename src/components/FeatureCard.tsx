import { LucideIcon } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  gradient?: boolean;
}

const FeatureCard = ({ icon: Icon, title, description, gradient = false }: FeatureCardProps) => {
  return (
    <Card 
      className={`group hover:scale-105 transition-all duration-300 hover:shadow-xl animate-fade-in ${
        gradient ? 'bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20' : ''
      }`}
    >
      <CardHeader className="p-5 sm:p-6">
        <div className="mb-4 flex items-center justify-center w-14 h-14 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
          <Icon className="h-7 w-7 text-primary" />
        </div>
        <CardTitle className="text-lg sm:text-xl leading-tight">{title}</CardTitle>
      </CardHeader>
      <CardContent className="px-5 pb-5 sm:px-6 sm:pb-6">
        <CardDescription className="text-sm sm:text-base leading-relaxed">{description}</CardDescription>
      </CardContent>
    </Card>
  );
};

export default FeatureCard;
