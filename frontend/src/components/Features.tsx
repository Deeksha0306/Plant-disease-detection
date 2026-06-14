import { Card } from "@/components/ui/card";
import { Zap, Shield, Globe, Clock, TrendingUp, Leaf } from "lucide-react";

export const Features = () => {
  const features = [
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Get results in under 3 seconds with our optimized AI models",
    },
    {
      icon: Shield,
      title: "High Accuracy",
      description: "98% accuracy rate backed by extensive research and testing",
    },
    {
      icon: Globe,
      title: "50+ Diseases",
      description: "Detect a wide range of plant diseases across multiple species",
    },
    {
      icon: Clock,
      title: "24/7 Available",
      description: "Access our AI diagnostic tool anytime, anywhere",
    },
    {
      icon: TrendingUp,
      title: "Improving Daily",
      description: "Continuously learning from new data to improve accuracy",
    },
    {
      icon: Leaf,
      title: "Eco-Friendly",
      description: "Reduce pesticide use with early, accurate disease detection",
    },
  ];

  return (
    <section className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
            Why Choose Our Platform
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Powerful features designed to help you protect your plants and maximize crop health
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="p-6 bg-card border-border hover:shadow-[var(--shadow-soft)] hover:scale-105 transition-all duration-300 group"
            >
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
