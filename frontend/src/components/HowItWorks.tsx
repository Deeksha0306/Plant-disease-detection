import { Card } from "@/components/ui/card";
import { Upload, Brain, CheckCircle } from "lucide-react";
import aiAnalysisImage from "@/assets/ai-analysis.jpg";

export const HowItWorks = () => {
  const steps = [
    {
      icon: Upload,
      title: "Upload Image",
      description: "Take or upload a clear photo of your plant's leaves showing any visible symptoms",
    },
    {
      icon: Brain,
      title: "AI Analysis",
      description: "Our advanced neural network processes the image and identifies potential diseases",
    },
    {
      icon: CheckCircle,
      title: "Get Results",
      description: "Receive instant diagnosis with treatment recommendations and prevention tips",
    },
  ];

  return (
    <section id="how-it-works" className="py-20 px-4 bg-secondary/30">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
            How It Works
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Our AI-powered system makes plant disease detection simple and accurate
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Steps */}
          <div className="space-y-6">
            {steps.map((step, index) => (
              <Card
                key={index}
                className="p-6 bg-card border-border hover:shadow-[var(--shadow-soft)] transition-all duration-300"
              >
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <step.icon className="w-6 h-6 text-primary" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-primary">Step {index + 1}</span>
                    </div>
                    <h3 className="text-xl font-semibold text-foreground">{step.title}</h3>
                    <p className="text-muted-foreground">{step.description}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Image */}
          <div className="relative">
            <div className="rounded-lg overflow-hidden shadow-[var(--shadow-soft)]">
              <img
                src={aiAnalysisImage}
                alt="AI analyzing plant with neural network visualization"
                className="w-full h-auto"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-primary/20 rounded-full blur-3xl"></div>
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-accent/20 rounded-full blur-3xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
};
