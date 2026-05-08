import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, Phone, Globe, Code, Download, ArrowRight, ExternalLink } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

// Navbar Component
const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-6 left-1/2 -translate-x-1/2 z-40 transition-all duration-500 rounded-[2rem] px-6 py-3 flex items-center gap-8 ${scrolled ? 'bg-background/80 backdrop-blur-xl border border-white/5 shadow-2xl' : 'bg-transparent'}`}>
      <div className="text-foreground font-sora font-bold tracking-tight text-xl">MF.</div>
      <div className="hidden md:flex items-center gap-6">
        {['A propos', 'Experience', 'Competences', 'Contact'].map((item) => (
          <a key={item} href={`#${item.toLowerCase().replace(' ', '-')}`} className="text-sm font-fira text-muted hover:text-accent transition-colors hover-lift">
            {item}
          </a>
        ))}
      </div>
      <a href="#cv" download className="hidden md:flex bg-accent text-white px-5 py-2 rounded-full text-sm font-semibold magnetic-btn items-center gap-2">
        <Download size={16} />
        <span>Télécharger CV</span>
      </a>
    </nav>
  );
};

// Hero Component
const Hero = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      const tl = gsap.timeline();
      tl.from(".hero-elem", {
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.12,
        ease: "power3.out",
        delay: 0.2
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative min-h-[100dvh] flex flex-col justify-center items-center px-6 pt-20 overflow-hidden bg-background">
      {/* Background Texture Overlay */}
      <div className="absolute inset-0 z-0 opacity-40 mix-blend-screen pointer-events-none" style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2070&auto=format&fit=crop")', backgroundSize: 'cover', backgroundPosition: 'center', filter: 'contrast(1.2) brightness(0.8)' }}>
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/90 to-background"></div>
      </div>

      <div className="relative z-10 flex flex-col items-center w-full max-w-5xl text-center">
        <div className="hero-elem w-32 h-32 md:w-40 md:h-40 rounded-full bg-dark flex items-center justify-center border-2 border-accent/30 mb-8 overflow-hidden relative shadow-[0_0_40px_rgba(123,97,255,0.2)]">
          <span className="text-4xl font-sora font-bold text-accent">MF</span>
        </div>
        
        <h1 className="hero-elem text-5xl md:text-7xl lg:text-8xl font-sora font-extrabold tracking-tighter text-foreground mb-4 text-glow leading-tight">
          Mamadou <br className="md:hidden" /> petit Fall
        </h1>
        
        <h2 className="hero-elem text-2xl md:text-4xl font-instrument italic text-muted mb-12">
          Développeur web Full stack
        </h2>

        <div className="hero-elem flex flex-wrap justify-center gap-4 md:gap-8 mb-12">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse"></span>
            <span className="font-fira text-sm text-foreground/80">4 ans de background</span>
          </div>
          <span className="hidden md:block text-muted/30">|</span>
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" style={{ animationDelay: '0.2s' }}></span>
            <span className="font-fira text-sm text-foreground/80">Créateur & Formateur</span>
          </div>
          <span className="hidden md:block text-muted/30">|</span>
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" style={{ animationDelay: '0.4s' }}></span>
            <span className="font-fira text-sm text-foreground/80">Dakar, Sénégal</span>
          </div>
        </div>

        <div className="hero-elem flex flex-col sm:flex-row gap-6 w-full sm:w-auto">
          <a href="#cv" download className="bg-accent text-white px-8 py-4 rounded-[2rem] font-semibold magnetic-btn flex items-center justify-center gap-3 text-lg">
            <span>Télécharger CV</span>
            <Download size={20} />
          </a>
          <a href="#contact" className="border border-white/10 bg-white/5 backdrop-blur-sm text-foreground px-8 py-4 rounded-[2rem] font-semibold magnetic-btn flex items-center justify-center gap-3 text-lg hover:bg-white/10 hover:border-white/20 transition-all">
            <span>Me contacter</span>
            <ArrowRight size={20} />
          </a>
        </div>
      </div>
    </section>
  );
};

// About Component
const About = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.from(".about-content", {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
        }
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="a-propos" ref={containerRef} className="py-32 px-6 bg-dark/30 border-y border-white/5">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 items-start about-content">
        <div className="md:col-span-4">
          <h2 className="text-4xl md:text-5xl font-instrument italic text-accent mb-6">A propos</h2>
        </div>
        
        <div className="hidden md:block md:col-span-1 relative h-full">
          <div className="absolute top-0 left-1/2 w-[2px] h-full bg-gradient-to-b from-accent/0 via-accent/50 to-accent/0"></div>
        </div>

        <div className="md:col-span-7">
          <p className="font-sora text-lg md:text-xl text-foreground/90 leading-relaxed mb-6">
            J'ai eu mon bac en 2020 ensuite j'ai obtenu ma licence en 2024 en developpement web et mobile. Je suis un createur de site web, je suis aussi un formateur et je suis bien en marketing digital.
          </p>
          <p className="font-sora text-lg md:text-xl text-muted leading-relaxed">
            Très doué en dev web, et aussi dans les autres domaines de l'informatique tels la bureautique mais aussi dans les logiciels d'intelligence artificielle. Mon approche allie rigueur technique et vision esthétique pour créer des expériences digitales marquantes.
          </p>
        </div>
      </div>
    </section>
  );
};

// Experience Component
const Experience = () => {
  const containerRef = useRef(null);

  const experiences = [
    {
      period: "2022 - Présent",
      title: "Créateur de Sites Web",
      company: "Indépendant",
      desc: "Conception et développement d'applications web full stack complètes. Focus sur des interfaces performantes, modernes et responsives."
    },
    {
      period: "2023 - Présent",
      title: "Formateur Informatique",
      company: "Indépendant / Instituts",
      desc: "Transmission de connaissances en développement web et technologies numériques. Accompagnement d'étudiants dans la réalisation de leurs projets."
    },
    {
      period: "2021 - Présent",
      title: "Spécialiste Marketing Digital",
      company: "Divers Projets",
      desc: "Élaboration de stratégies de visibilité en ligne, SEO, et campagnes d'acquisition pour valoriser les produits digitaux créés."
    }
  ];

  useEffect(() => {
    let ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.exp-card');
      cards.forEach((card, i) => {
        gsap.from(card, {
          x: i % 2 === 0 ? -50 : 50,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
          }
        });
        
        const dot = card.querySelector('.dot-pulse');
        gsap.fromTo(dot, 
          { scale: 0.5, opacity: 0 },
          { 
            scale: 1, opacity: 1, duration: 0.5, ease: "back.out(2)",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
            }
          }
        );
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" ref={containerRef} className="py-32 px-6">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-instrument italic text-foreground mb-20 text-center">Expérience</h2>
        
        <div className="relative">
          {/* Timeline line desktop */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-[1px] bg-white/10 -translate-x-1/2"></div>
          
          <div className="flex flex-col gap-16">
            {experiences.map((exp, i) => (
              <div key={i} className={`exp-card relative flex flex-col md:flex-row gap-8 md:gap-0 ${i % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                <div className="md:w-1/2"></div>
                
                {/* Timeline dot */}
                <div className="absolute left-0 md:left-1/2 top-6 md:top-8 w-4 h-4 rounded-full bg-accent timeline-dot -translate-x-1/2 dot-pulse z-10 border-2 border-background"></div>
                
                <div className={`md:w-1/2 flex flex-col ${i % 2 === 0 ? 'md:items-start md:pr-16' : 'md:items-end md:pl-16 text-left md:text-right'} pl-10 md:pl-0`}>
                  <div className="bg-dark/40 border border-white/5 p-8 rounded-[2rem] w-full hover:bg-dark/60 transition-colors hover:scale-[1.01] duration-300">
                    <span className="font-fira text-accent text-sm mb-3 block">{exp.period}</span>
                    <h3 className="text-xl font-sora font-bold text-foreground mb-1">{exp.title}</h3>
                    <h4 className="text-muted font-sora mb-4">{exp.company}</h4>
                    <p className="text-foreground/70 text-sm leading-relaxed">{exp.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// Skills Component (Pattern 2: Grille de Maîtrise)
const Skills = () => {
  const containerRef = useRef(null);

  const skills = [
    { name: "Dév. Web Full Stack", percent: 95 },
    { name: "Intelligence Artificielle", percent: 85 },
    { name: "Marketing Digital", percent: 80 },
    { name: "Bureautique", percent: 90 },
    { name: "Formation / Pédagogie", percent: 85 }
  ];

  useEffect(() => {
    let ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.skill-card');
      
      cards.forEach((card, i) => {
        const circle = card.querySelector('.progress-circle');
        const length = circle.getTotalLength();
        const percent = skills[i].percent;
        const targetOffset = length - (length * percent) / 100;
        
        gsap.set(circle, { strokeDasharray: length, strokeDashoffset: length });
        
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: card,
            start: "top 80%",
          }
        });
        
        tl.from(card, {
          y: 30, opacity: 0, duration: 0.6, ease: "power2.out"
        })
        .to(circle, {
          strokeDashoffset: targetOffset,
          duration: 1.5,
          ease: "power3.out"
        }, "-=0.2");

        // Animate counter
        const counter = card.querySelector('.skill-percent');
        gsap.to(counter, {
          innerHTML: percent,
          duration: 1.5,
          snap: { innerHTML: 1 },
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 80%",
          }
        });
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="competences" ref={containerRef} className="py-32 px-6 bg-dark/30 border-y border-white/5">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-instrument italic text-foreground mb-20 text-center">Compétences</h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-center">
          {skills.map((skill, i) => (
            <div key={i} className="skill-card bg-background/50 border border-white/5 rounded-[2.5rem] p-8 flex flex-col items-center justify-center relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="relative w-32 h-32 mb-6">
                {/* Background circle */}
                <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="40" stroke="rgba(255,255,255,0.05)" strokeWidth="6" fill="none" />
                  {/* Animated circle */}
                  <circle 
                    className="progress-circle"
                    cx="50" cy="50" r="40" 
                    stroke="#7B61FF" 
                    strokeWidth="6" 
                    fill="none" 
                    strokeLinecap="round"
                    style={{ filter: 'drop-shadow(0 0 8px rgba(123,97,255,0.5))' }}
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center flex-col">
                  <span className="font-fira text-2xl font-bold text-foreground flex items-end">
                    <span className="skill-percent">0</span><span className="text-sm text-accent">%</span>
                  </span>
                </div>
              </div>
              
              <h3 className="font-sora font-semibold text-lg text-center text-foreground">{skill.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Education Component
const Education = () => {
  const containerRef = useRef(null);

  const education = [
    { year: "2024", degree: "Licence Développement Web et Mobile", school: "Université / Institut Supérieur" },
    { year: "2020", degree: "Baccalauréat", school: "Lycée" }
  ];

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.from(".edu-card", {
        y: 30,
        opacity: 0,
        stagger: 0.15,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
        }
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section className="py-32 px-6 max-w-4xl mx-auto" ref={containerRef}>
      <h2 className="text-4xl md:text-5xl font-instrument italic text-foreground mb-16 text-center">Formation</h2>
      <div className="flex flex-col gap-6">
        {education.map((edu, i) => (
          <div key={i} className="edu-card bg-dark border border-white/5 rounded-[2rem] p-8 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-accent/30 transition-colors">
            <div>
              <h3 className="text-xl font-sora font-bold text-foreground mb-1">{edu.degree}</h3>
              <p className="text-muted">{edu.school}</p>
            </div>
            <div className="font-fira text-accent bg-accent/10 px-4 py-2 rounded-full w-fit">
              {edu.year}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

// Contact Component
const Contact = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.from(".contact-item", {
        y: 20,
        opacity: 0,
        stagger: 0.1,
        duration: 0.6,
        ease: "power2.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
        }
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="contact" ref={containerRef} className="py-32 px-6 bg-accent/5">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-5xl md:text-7xl font-instrument italic text-accent mb-12">Me contacter</h2>
        
        <div className="flex flex-wrap justify-center gap-6 mb-16">
          <a href="mailto:contact@example.com" className="contact-item flex items-center gap-3 bg-dark/50 border border-white/10 px-6 py-4 rounded-[2rem] hover-lift hover:border-accent/50 transition-all text-foreground group">
            <Mail className="text-muted group-hover:text-accent transition-colors" size={24} />
            <span className="font-sora font-medium">Email</span>
          </a>
          <a href="tel:+221000000000" className="contact-item flex items-center gap-3 bg-dark/50 border border-white/10 px-6 py-4 rounded-[2rem] hover-lift hover:border-accent/50 transition-all text-foreground group">
            <Phone className="text-muted group-hover:text-accent transition-colors" size={24} />
            <span className="font-sora font-medium">Téléphone</span>
          </a>
          <a href="#" className="contact-item flex items-center gap-3 bg-dark/50 border border-white/10 px-6 py-4 rounded-[2rem] hover-lift hover:border-accent/50 transition-all text-foreground group">
            <Globe className="text-muted group-hover:text-accent transition-colors" size={24} />
            <span className="font-sora font-medium">LinkedIn</span>
          </a>
          <a href="#" className="contact-item flex items-center gap-3 bg-dark/50 border border-white/10 px-6 py-4 rounded-[2rem] hover-lift hover:border-accent/50 transition-all text-foreground group">
            <Code className="text-muted group-hover:text-accent transition-colors" size={24} />
            <span className="font-sora font-medium">GitHub</span>
          </a>
        </div>

        <a href="mailto:contact@example.com" className="contact-item inline-flex items-center gap-4 bg-accent text-white px-10 py-5 rounded-[3rem] font-sora font-bold text-xl magnetic-btn shadow-[0_0_30px_rgba(123,97,255,0.3)]">
          Envoyer un message <ExternalLink size={24} />
        </a>
      </div>
    </section>
  );
};

// Footer Component
const Footer = () => {
  return (
    <footer className="bg-dark py-12 px-6 rounded-t-[4rem] border-t border-white/5 relative z-20 mt-[-2rem]">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col items-center md:items-start gap-2">
          <span className="font-sora font-bold text-xl text-foreground">Mamadou petit Fall</span>
          <span className="text-muted text-sm">Fait avec le vibe coding © {new Date().getFullYear()}</span>
        </div>
        
        <div className="flex items-center gap-3 bg-background/50 px-5 py-2.5 rounded-full border border-white/5">
          <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse shadow-[0_0_10px_rgba(34,197,94,0.5)]"></span>
          <span className="font-fira text-sm text-foreground/80">En ligne & disponible</span>
        </div>
      </div>
    </footer>
  );
};

// Main App
function App() {
  return (
    <div className="bg-background min-h-screen text-foreground selection:bg-accent/30 selection:text-white">
      <Navbar />
      <Hero />
      <About />
      <Experience />
      <Skills />
      <Education />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
