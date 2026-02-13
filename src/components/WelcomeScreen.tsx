import React, { useEffect, useRef, useState } from 'react';
import { Button } from './ui/button';
import { Heart, MapPin, Users, Shield } from 'lucide-react';
import heroImage from '@/assets/1-fefd0f25.jpg';
import "@fortawesome/fontawesome-free/css/all.min.css";


interface WelcomeScreenProps {
  onGetStarted: () => void;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onGetStarted }) => {
  const [isStatsVisible, setIsStatsVisible] = useState(false);
  const [foodSaved, setFoodSaved] = useState(0);
  const [co2Prevented, setCo2Prevented] = useState(0);
  const [fridges, setFridges] = useState(0);
  const statsRef = useRef<HTMLDivElement>(null);

  const animateCounter = (
    setter: React.Dispatch<React.SetStateAction<number>>, 
    target: number, 
    duration: number = 2000,
    delay: number = 0,
    isDecimal: boolean = false
  ) => {
    setTimeout(() => {
      const steps = 60;
      const increment = target / steps;
      let current = 0;
      let step = 0;
      
      const timer = setInterval(() => {
        step++;
        current = (target * step) / steps;
        
        if (step >= steps) {
          setter(target);
          clearInterval(timer);
        } else {
          setter(isDecimal ? Math.round(current * 10) / 10 : Math.floor(current));
        }
      }, duration / steps);
    }, delay);
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isStatsVisible) {
          setIsStatsVisible(true);
          // Start counting animations with staggered delays
          animateCounter(setFoodSaved, 1.5, 2000, 200, true);
          animateCounter(setCo2Prevented, 340, 2000, 400, false);
          animateCounter(setFridges, 15, 1500, 600, false);
        }
      },
      { threshold: 0.3 }
    );

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    return () => observer.disconnect();
  }, [isStatsVisible]);
  return (
    <div className="relative min-h-screen overflow-hidden" style={{ backgroundColor: '#F5F5DC' }}>
      {/* Hero Section */}
      <div className="relative h-screen flex items-center justify-center">
        <div 
          className="absolute inset-0"
          style={{ backgroundColor: '#F5F5DC' }}
          >
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/70" />
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <div className="mb-8">
            <div className="inline-flex items-center gap-3 ml-20">
                <img
                  src="https://i.postimg.cc/76n7N1ND/final-logo.png"
                  alt="Nourish UAE Logo"
                  className="w-24 h-24 object-contain rounded-md"
                />
              <h1 className="text-5xl md:text-6xl font-bold bg-gradient-hero bg-clip-text text-transparent mr-40">
                Nourish UAE
              </h1>
            </div>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
              Connecting hearts through food. Share abundance, reduce waste, strengthen communities across the UAE.
            </p>
          </div>

          {/* Features */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="bg-card/80 backdrop-blur-sm p-6 rounded-xl shadow-soft border border-border/50">
             <i className="fa-solid fa-bowl-food text-primary mb-4 mx-auto" style={{ fontSize: "2.3rem" }}></i>
              <h3 className="font-semibold mb-2">Reduce Food waste</h3>
              <p className="text-sm text-muted-foreground">Find Solar-powered fridges near you with real-time availability</p>
            </div>
            <div className="bg-card/80 backdrop-blur-sm p-6 rounded-xl shadow-soft border border-border/50">
             <i className="fa-solid fa-shoe-prints text-primary mb-4 mx-auto" style={{ fontSize: "2.3rem" }}></i>
              <h3 className="font-semibold mb-2">Reduce CO2 Footprint</h3>
              <p className="text-sm text-muted-foreground">Join thousands making a difference in UAE communities</p>
            </div>
            <div className="bg-card/80 backdrop-blur-sm p-6 rounded-xl shadow-soft border border-border/50">
              <i
className="fa-solid fa-solar-panel text-primary mb-4 mx-auto inline-block"
  style={{ fontSize: "2.3rem" }}
></i>

              <h3 className="font-semibold mb-2">Solar-powered Fridges</h3>
              <p className="text-sm text-muted-foreground">Secure platform with UAE Pass integration</p>
            </div>
          </div>

          <Button 
            onClick={onGetStarted}
            variant="hero" 
            size="xl"
            className="shadow-glow hover:scale-105"
          >
            Get Started
          </Button>
        </div>
      </div>

      {/* Stats Section */}
      <div 
        ref={statsRef}
        className={`relative py-16 border-t border-border/30 transition-all duration-1000 ${
          isStatsVisible ? 'opacity-100' : 'opacity-30'
        }`}
        style={{ 
          backgroundImage: `url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          backgroundAttachment: isStatsVisible ? 'fixed' : 'scroll',
          transform: isStatsVisible ? 'scale(1)' : 'scale(1.1)',
        }}
      >
        <div 
          className={`absolute inset-0 transition-all duration-1000 ${
            isStatsVisible ? 'bg-background/60' : 'bg-background/90'
          }`} 
        />
        <div className="relative z-10 max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className={`transform transition-all duration-700 delay-200 ${
              isStatsVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
            }`}>
              <div className="text-3xl font-bold text-primary mb-2">
                {foodSaved === 1.5 ? '1.5 Tons' : `${foodSaved.toFixed(1)} Tons`}
              </div>
              <div className="text-muted-foreground">of food saved</div>
            </div>
            <div className={`transform transition-all duration-700 delay-400 ${
              isStatsVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
            }`}>
              <div className="text-3xl font-bold text-primary mb-2">{co2Prevented}Kg</div>
              <div className="text-muted-foreground">CO2 Footprint prevented</div>
            </div>
            <div className={`transform transition-all duration-700 delay-600 ${
              isStatsVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
            }`}>
              <div className="text-3xl font-bold text-primary mb-2">{fridges}+</div>
              <div className="text-muted-foreground">Fridges distributed over the UAE</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WelcomeScreen;