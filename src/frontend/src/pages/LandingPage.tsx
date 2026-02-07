import { Sparkles, Zap, Shield, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="container mx-auto px-6 py-8">
        <nav className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img 
              src="/assets/Serendipity AI.png" 
              alt="Serendipity AI" 
              className="h-10 w-10 opacity-90"
            />
            <span className="text-xl font-heading font-semibold tracking-tight">
              Serendipity AI
            </span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm font-medium hover:text-accent transition-colors">
              Features
            </a>
            <a href="#about" className="text-sm font-medium hover:text-accent transition-colors">
              About
            </a>
            <Button variant="outline" size="sm">
              Sign In
            </Button>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <main className="flex-1 flex items-center justify-center">
        <div className="container mx-auto px-6 py-20 md:py-32">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="inline-flex items-center justify-center mb-6">
              <img 
                src="/assets/Serendipity AI.png" 
                alt="Serendipity AI" 
                className="h-24 w-24 md:h-32 md:w-32 opacity-80 animate-pulse"
              />
            </div>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-heading font-semibold tracking-tight leading-tight">
              The most helpful AI companion
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Experience intelligent assistance that adapts to your needs. 
              Serendipity AI brings clarity, creativity, and capability to every interaction.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Button size="lg" className="text-base px-8 group">
                Get Started
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button size="lg" variant="outline" className="text-base px-8">
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </main>

      {/* Features Section */}
      <section id="features" className="container mx-auto px-6 py-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-heading font-semibold text-center mb-12">
            Why Choose Serendipity AI
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-2 hover:border-accent transition-colors">
              <CardContent className="pt-8 pb-6 space-y-4">
                <div className="h-12 w-12 rounded-xl bg-accent/10 flex items-center justify-center">
                  <Sparkles className="h-6 w-6 text-accent" />
                </div>
                <h3 className="text-xl font-heading font-semibold">
                  Intelligent Insights
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  Discover unexpected connections and creative solutions powered by advanced AI reasoning.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-accent transition-colors">
              <CardContent className="pt-8 pb-6 space-y-4">
                <div className="h-12 w-12 rounded-xl bg-accent/10 flex items-center justify-center">
                  <Zap className="h-6 w-6 text-accent" />
                </div>
                <h3 className="text-xl font-heading font-semibold">
                  Lightning Fast
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  Get instant responses and real-time assistance without compromising on quality or depth.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-accent transition-colors">
              <CardContent className="pt-8 pb-6 space-y-4">
                <div className="h-12 w-12 rounded-xl bg-accent/10 flex items-center justify-center">
                  <Shield className="h-6 w-6 text-accent" />
                </div>
                <h3 className="text-xl font-heading font-semibold">
                  Privacy First
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  Your data stays secure with enterprise-grade encryption and transparent privacy controls.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t mt-20">
        <div className="container mx-auto px-6 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <img 
                src="/assets/Serendipity AI.png" 
                alt="Serendipity AI" 
                className="h-6 w-6 opacity-70"
              />
              <span className="text-sm text-muted-foreground">
                © 2026 Serendipity AI
              </span>
            </div>
            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <a href="#" className="hover:text-accent transition-colors">Privacy</a>
              <a href="#" className="hover:text-accent transition-colors">Terms</a>
              <a href="#" className="hover:text-accent transition-colors">Contact</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
