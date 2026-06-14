import { Button } from "@/components/ui/button";
import { Upload, Sparkles } from "lucide-react";
import heroImage from "@/assets/hero-plants.jpg";

interface HeroProps {
  onUploadClick: () => void;
  username: string;
  role: string;
}

export const Hero = ({ onUploadClick, username, role}: HeroProps) => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">

      {/* 🔥 Top Left Greeting */}
      <div className="absolute top-6 left-6 z-20 text-foreground font-semibold text-lg bg-background/70 px-4 py-2 rounded-lg backdrop-blur-sm shadow">
        Hello, {username} 👋
      </div>

      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Healthy plant leaves"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/95 via-background/80 to-background"></div>
      </div>

      {/* Content */}
      <div className="container relative z-10 px-4 py-20 mx-auto">
        <div className="max-w-4xl mx-auto text-center space-y-8">

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 backdrop-blur-sm">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-foreground">
              AI-Powered Plant Health Detection
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-foreground">
            Protect Your Plants with
            <span className="block mt-2 bg-gradient-to-r from-primary via-primary-glow to-accent bg-clip-text text-transparent">
              KrishiAI
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto">
            Upload a photo of your plant and get instant diagnosis powered by AI.
            Detect diseases early and save your crops.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <Button
              variant="hero"
              size="lg"
              onClick={onUploadClick}
              className="min-w-[200px]"
            >
              <Upload className="w-5 h-5" />
              Upload Plant Photo
            </Button>

            <Button
              variant="heroOutline"
              size="lg"
              onClick={() =>
                document
                  .getElementById("how-it-works")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="min-w-[200px]"
            >
              Learn How It Works
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto pt-12">
            <div>
              <div className="text-3xl md:text-4xl font-bold text-primary">94%</div>
              <div className="text-sm text-muted-foreground">Accuracy Rate</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-primary">15+</div>
              <div className="text-sm text-muted-foreground">Disease Types</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-primary">&lt;3s</div>
              <div className="text-sm text-muted-foreground">Analysis Time</div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
