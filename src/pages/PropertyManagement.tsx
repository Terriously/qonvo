import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Building2, Wrench, CalendarCheck, PhoneIncoming, Clock, TrendingDown, Users, Play, Pause } from "lucide-react";
import Header from "@/components/Header";
import TrustedBy from "@/components/TrustedBy";
import ConnectApps from "@/components/ConnectApps";
import Footer from "@/components/Footer";
import { toggleAudio } from "@/utils/audio";

const CALENDLY = "https://calendly.com/terry-wen333/fonely-ai";

const features = [
  { icon: PhoneIncoming, title: "Tenant Calls, Answered", description: "Every tenant call picked up 24/7 — rent questions, lease queries and general enquiries handled instantly." },
  { icon: Wrench, title: "Maintenance Requests", description: "Fonely logs repair requests, triages urgency and escalates emergencies to your team or trusted tradies." },
  { icon: CalendarCheck, title: "Viewings & Inspections", description: "Prospective tenants book viewings and routine inspections straight into your calendar." },
];

const metrics = [
  { icon: Clock, value: "24/7", label: "Tenant support, after hours included" },
  { icon: Users, value: "100%", label: "of calls answered, no voicemail" },
  { icon: TrendingDown, value: "10%", label: "monthly cost of an employee" },
];

const faqs = [
  { q: "Can Fonely handle after-hours emergency maintenance calls?", a: "Yes. Fonely identifies urgent issues like leaks, power outages or lockouts and escalates them to your on-call contact or nominated tradie straight away." },
  { q: "Does Fonely work with my property management software?", a: "Fonely can log calls, maintenance requests and bookings, and our team can help connect it to your existing CRM or property management tools." },
  { q: "Can it book viewings for prospective tenants?", a: "Absolutely. Fonely answers questions about listings and books viewings directly into your calendar." },
  { q: "What if a tenant asks something Fonely doesn't know?", a: "Fonely is trained specifically on your data and only discloses what you allow it to - it never makes anything up and can escalate to a human at any time." },
];

const PropertyManagement = () => {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-16">
        <section
          className="min-h-[calc(100vh-4rem)] flex items-center justify-center relative"
          style={{ backgroundImage: "url(/hero-bg.jpg)", backgroundSize: "cover", backgroundPosition: "center" }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-white/90 to-gray-50/95" />
          <div className="container px-4 md:px-6 relative z-10 flex flex-col items-center space-y-8 text-center">
            <div className="flex items-center justify-center w-16 h-16 rounded-full bg-primary/10">
              <Building2 className="w-8 h-8 text-primary" />
            </div>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tighter animate-fadeIn max-w-4xl">
              The AI receptionist for <span className="text-primary">property managers</span>
            </h1>
            <p className="max-w-[640px] text-gray-500 md:text-xl animate-fadeIn">
              Never miss a tenant call again. Fonely handles maintenance requests, rent queries and viewing bookings 24/7 — so your team can focus on growing the rent roll.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" variant="outline" className="bg-white text-primary border-primary hover:bg-white/90" onClick={() => setIsPlaying(toggleAudio())}>
                {isPlaying ? <Pause className="mr-2 h-4 w-4" /> : <Play className="mr-2 h-4 w-4" />} {isPlaying ? "Pause Demo" : "Hear it in Action"}
              </Button>
              <Button size="lg" onClick={() => window.open(CALENDLY, "_blank")}>Book a Demo</Button>
            </div>
          </div>
        </section>

        <TrustedBy />

        <section id="how-it-works" className="py-24 bg-white">
          <div className="container px-4 md:px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold mb-4">Built for Property Management</h2>
              <p className="text-gray-500 max-w-2xl mx-auto">Take the phone load off your property managers without hiring more staff</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {features.map((f) => (
                <div key={f.title} className="p-6 bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow">
                  <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-4">
                    <f.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{f.title}</h3>
                  <p className="text-gray-500">{f.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="metrics" className="py-24 bg-gray-50">
          <div className="container px-4 md:px-6">
            <h2 className="text-3xl font-bold text-center mb-12">The Maths Is Simple</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {metrics.map((m) => (
                <div key={m.label} className="flex flex-col items-center p-6 bg-white rounded-lg shadow-sm">
                  <m.icon className="w-8 h-8 text-primary mb-4" />
                  <div className="text-3xl font-bold mb-2">{m.value}</div>
                  <div className="text-gray-500 text-center">{m.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <div id="connect-apps"><ConnectApps /></div>

        <section id="faq" className="py-24 bg-primary text-primary-foreground">
          <div className="container px-4 md:px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold mb-4">Frequently Asked Questions</h2>
              <p className="text-primary-foreground/70 max-w-2xl mx-auto">Common questions from property managers</p>
            </div>
            <div className="max-w-3xl mx-auto">
              <Accordion type="single" collapsible className="w-full">
                {faqs.map((f, i) => (
                  <AccordionItem key={i} value={`item-${i}`}>
                    <AccordionTrigger className="text-left">{f.q}</AccordionTrigger>
                    <AccordionContent>{f.a}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </section>

        <Footer />
      </main>
    </div>
  );
};

export default PropertyManagement;
