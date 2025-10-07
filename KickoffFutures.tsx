import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ParallaxProvider, Parallax } from "react-scroll-parallax";
import { Card, CardContent } from "./components/ui/card";
import { Button } from "./components/ui/button";
import { Input } from "./components/ui/input";
import { Textarea } from "./components/ui/textarea";
import { useToast } from "./hooks/use-toast";
import Tilt from "react-parallax-tilt";
import { Menu, X, Rocket, Users, Lightbulb, Mail, Send, CheckCircle } from "lucide-react";

function AuroraBackground() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  
  useEffect(() => {
    const handleMouse = (e: MouseEvent) => setMousePos({ x: e.clientX, y: e.clientY });
    window.addEventListener('mousemove', handleMouse);
    return () => window.removeEventListener('mousemove', handleMouse);
  }, []);

  return (
    <div
      className="absolute inset-0 z-0 bg-gradient-to-br from-indigo-900 via-purple-900 to-black opacity-70"
      style={{ 
        transform: `translate(${(mousePos.x - window.innerWidth/2) * 0.02}px, ${(mousePos.y - window.innerHeight/2) * 0.02}px)`,
        transition: 'transform 0.1s ease-out'
      }}
    />
  );
}

function SparklesCore({ className }: { className?: string }) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  
  useEffect(() => {
    const handleMouse = (e: MouseEvent) => setMousePos({ x: e.clientX, y: e.clientY });
    window.addEventListener('mousemove', handleMouse);
    return () => window.removeEventListener('mousemove', handleMouse);
  }, []);

  return (
    <div
      className={`${className} absolute inset-0`}
      style={{
        background: `radial-gradient(circle at ${mousePos.x}px ${mousePos.y}px, rgba(167,139,250,0.2), transparent 80%)`,
        transition: 'background 0.1s ease-out'
      }}
    />
  );
}

function NavigationBanner() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
    setIsMenuOpen(false);
  };

  const navItems = [
    { name: 'Team', icon: Users, href: 'team' },
    { name: 'Vision', icon: Lightbulb, href: 'vision' },
    { name: 'Contact', icon: Mail, href: 'contact' },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled 
          ? 'bg-white/10 backdrop-blur-2xl shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] border-b border-white/20' 
          : 'bg-white/5 backdrop-blur-xl border-b border-white/10'
      }`}
      style={{
        backdropFilter: 'saturate(180%) blur(20px)',
        WebkitBackdropFilter: 'saturate(180%) blur(20px)',
      }}
      data-testid="nav-banner"
    >
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-3 cursor-pointer"
            data-testid="logo-container"
            onClick={() => scrollToSection('hero')}
          >
            <div className="relative">
              <Rocket className="w-8 h-8 text-indigo-400" />
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 border-2 border-pink-400/30 rounded-full"
              />
            </div>
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-indigo-400 to-pink-400 bg-clip-text text-transparent">
                Kick-off Futures
              </h1>
              <p className="text-xs text-gray-400">Wings of Hope</p>
            </div>
          </motion.div>

          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.name}
                onClick={() => scrollToSection(item.href)}
                className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors group"
                data-testid={`link-nav-${item.name.toLowerCase()}`}
              >
                <item.icon className="w-4 h-4 group-hover:scale-110 transition-transform" />
                <span>{item.name}</span>
              </button>
            ))}
            <Button
              size="sm"
              className="bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 text-white border-0"
              data-testid="button-get-started"
              onClick={() => scrollToSection('contact')}
            >
              Get Started
            </Button>
          </div>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-white p-2 hover-elevate active-elevate-2 rounded-lg"
            data-testid="button-mobile-menu"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden mt-4 pt-4 border-t border-white/10"
            data-testid="container-mobile-menu"
          >
            <div className="flex flex-col gap-4">
              {navItems.map((item) => (
                <button
                  key={item.name}
                  onClick={() => scrollToSection(item.href)}
                  className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors p-2 rounded-lg hover-elevate text-left"
                  data-testid={`link-mobile-${item.name.toLowerCase()}`}
                >
                  <item.icon className="w-5 h-5" />
                  <span>{item.name}</span>
                </button>
              ))}
              <Button
                className="w-full bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 text-white border-0"
                data-testid="button-mobile-get-started"
                onClick={() => scrollToSection('contact')}
              >
                Get Started
              </Button>
            </div>
          </motion.div>
        )}
      </div>
    </motion.nav>
  );
}

function ContactForm() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        toast({
          title: "Message Sent! ✨",
          description: "We'll get back to you soon. Thank you for reaching out!",
        });
        setFormData({ name: '', email: '', message: '' });
      } else {
        throw new Error('Failed to send message');
      }
    } catch (error) {
      toast({
        title: "Oops! Something went wrong",
        description: "Please try again later or reach out directly via email.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="max-w-2xl mx-auto"
    >
      <Card className="bg-white/5 backdrop-blur-xl border-white/20 shadow-2xl">
        <CardContent className="p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-200 mb-2">
                Your Name
              </label>
              <Input
                id="name"
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="bg-white/10 border-white/20 text-white placeholder:text-gray-400 focus:border-indigo-400"
                placeholder="John Doe"
                data-testid="input-name"
              />
            </div>
            
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-200 mb-2">
                Email Address
              </label>
              <Input
                id="email"
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="bg-white/10 border-white/20 text-white placeholder:text-gray-400 focus:border-indigo-400"
                placeholder="john@example.com"
                data-testid="input-email"
              />
            </div>
            
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-200 mb-2">
                Your Message
              </label>
              <Textarea
                id="message"
                required
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="bg-white/10 border-white/20 text-white placeholder:text-gray-400 focus:border-indigo-400 min-h-32"
                placeholder="Tell us about your vision..."
                data-testid="input-message"
              />
            </div>

            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 text-white border-0 text-lg py-6"
              data-testid="button-submit-contact"
            >
              {isSubmitting ? (
                <span className="flex items-center gap-2">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  >
                    <Send className="w-5 h-5" />
                  </motion.div>
                  Sending...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <Send className="w-5 h-5" />
                  Send Message
                </span>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
    </motion.div>
  );
}

export default function KickoffFutures() {
  return (
    <ParallaxProvider>
      <div className="relative min-h-screen bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e] overflow-hidden text-white">
        <AuroraBackground />
        <SparklesCore className="w-full h-full" />
        
        <NavigationBanner />

        <header id="hero" className="relative z-10 flex flex-col items-center justify-center py-32 pt-40 text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-6"
          >
            <div className="relative">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                className="w-24 h-24 rounded-full border-4 border-gradient-to-r from-indigo-400 via-pink-400 to-yellow-400 opacity-50"
              />
              <Rocket className="absolute inset-0 m-auto w-12 h-12 text-yellow-400" />
            </div>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: -40 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 1.2, delay: 0.4 }} 
            className="text-5xl md:text-7xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-pink-400 to-yellow-400"
            data-testid="text-hero-title"
          >
            Kick-off Futures
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ delay: 0.7 }} 
            className="mt-6 text-lg md:text-xl text-gray-200 max-w-2xl px-4"
            data-testid="text-hero-subtitle"
          >
            Wings of Hope Challenge Team Portfolio — Innovation. Unity. Vision.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1 }}
            className="mt-8 flex flex-wrap gap-4 justify-center"
          >
            <Button
              size="lg"
              className="bg-gradient-to-r from-pink-500 to-yellow-500 hover:from-pink-600 hover:to-yellow-600 text-white text-lg px-8 border-0"
              data-testid="button-hero-primary"
              onClick={() => {
                const element = document.getElementById('contact');
                if (element) {
                  const offset = 80;
                  const elementPosition = element.getBoundingClientRect().top;
                  const offsetPosition = elementPosition + window.pageYOffset - offset;
                  window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
                }
              }}
            >
              Join Us
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-white border-white/30 backdrop-blur-md bg-white/10 hover:bg-white/20"
              data-testid="button-hero-secondary"
              onClick={() => {
                const element = document.getElementById('team');
                if (element) {
                  const offset = 80;
                  const elementPosition = element.getBoundingClientRect().top;
                  const offsetPosition = elementPosition + window.pageYOffset - offset;
                  window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
                }
              }}
            >
              Learn More
            </Button>
          </motion.div>
        </header>

        <section id="team" className="relative z-10 py-24 px-6 md:px-20">
          <Parallax speed={-10}>
            <h2 
              className="text-4xl md:text-5xl font-bold mb-16 text-center bg-gradient-to-r from-sky-400 to-violet-400 bg-clip-text text-transparent"
              data-testid="text-section-title"
            >
              Meet the Innovators
            </h2>
          </Parallax>
          <div className="grid gap-10 md:grid-cols-3 max-w-6xl mx-auto">
            {['Ava', 'Leo', 'Maya'].map((name, i) => (
              <Tilt
                key={i}
                glareEnable={true}
                glareMaxOpacity={0.2}
                tiltMaxAngleX={15}
                tiltMaxAngleY={15}
                perspective={1000}
                scale={1.05}
                className="rounded-2xl"
              >
                <motion.div 
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.2 }}
                  viewport={{ once: true }}
                  className="relative rounded-2xl overflow-hidden shadow-2xl bg-[#1b1734]/70 backdrop-blur-xl border border-white/10 p-8 transition-all duration-300 hover:shadow-purple-500/20"
                  data-testid={`card-team-member-${i}`}
                >
                  <Card className="bg-transparent border-0">
                    <CardContent className="flex flex-col items-center p-0">
                      <div className="relative mb-6">
                        <img 
                          src={`https://api.multiavatar.com/${name}.svg`} 
                          alt={name} 
                          className="w-32 h-32 rounded-full shadow-lg" 
                          data-testid={`img-avatar-${i}`}
                        />
                        <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full flex items-center justify-center border-4 border-[#1b1734]">
                          <CheckCircle className="w-5 h-5 text-white" />
                        </div>
                      </div>
                      <h3 className="text-2xl font-semibold text-white mb-2" data-testid={`text-name-${i}`}>{name}</h3>
                      <p className="text-gray-300 text-sm text-center" data-testid={`text-role-${i}`}>
                        Visionary engineer passionate about future-ready design and sustainability.
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              </Tilt>
            ))}
          </div>
        </section>

        <section id="contact" className="relative z-10 py-24 px-4 text-center">
          <ContactForm />
        </section>

        <footer className="py-8 text-center text-gray-400 text-sm border-t border-white/10 relative z-10">
          <p>© 2025 Kick-off Futures — Crafted with innovation and purpose.</p>
          <p className="text-xs text-gray-500">Wings of Hope Challenge Team</p>
        </footer>
      </div>
    </ParallaxProvider>
  );
}
