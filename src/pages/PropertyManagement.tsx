import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useToast } from "@/components/ui/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { toggleAudio } from "@/utils/audio";
import {
  Siren, MessageCircleQuestion, PhoneCall, CalendarCheck, Mail, Languages,
  Home, Building, Palmtree, Settings2, PhoneForwarded, Headphones,
  Play, Pause, PhoneOff, Moon, Clock, Quote, MapPin, User, Users,
} from "lucide-react";

import arohaPhoto from "@/assets/testimonial-aroha.jpg.asset.json";
import stevePhoto from "@/assets/testimonial-steve-sharp.jpg.asset.json";
import priyaPhoto from "@/assets/testimonial-priya.jpg.asset.json";
import hamishPhoto from "@/assets/testimonial-hamish.jpg.asset.json";

const CALENDLY = "https://calendly.com/terry-fonelyai/30min";

const problems = [
  { icon: PhoneOff, text: "Calls ringing out while you're at inspections or grabbing lunch." },
  { icon: Moon, text: "After-hours maintenance calls going straight to voicemail." },
  { icon: Clock, text: "Hours lost to rent-due dates, bin days and \u201cdid you get my payment?\u201d" },
];

const features = [
  { icon: Users, title: "Doesn't replace your team", text: "Jess holds a naturally sounding conversation in a local tone. It replaces a menu system or offshore call center, not your team." },
  { icon: MessageCircleQuestion, title: "Answers routine questions", text: "Rent payments, office hours, bond, who their property manager is. Only complex calls are passed to your team." },
  { icon: Languages, title: "Speaks other languages", text: "Talks to tenants in their own language and switches mid-call when needed." },
];

const audiences = [
  { icon: Home, title: "Residential rental management", text: "Handles tenant enquiries and maintenance calls across your whole rent roll." },
  { icon: Building, title: "Body corporate management", text: "Fields owner and resident calls about common areas, levies and building issues." },
  { icon: Palmtree, title: "Holiday homes and short-term rentals", text: "Looks after guests around the clock, from check-in questions to late-night issues." },
];

const steps = [
  { icon: Settings2, title: "Custom setup for your business", text: "Your FAQs, urgency rules and on-call contacts." },
  { icon: PhoneForwarded, title: "Keep your existing number", text: "Jess replaces a menu system or call center." },
  { icon: Headphones, title: "Triage and call forwarding", text: "Your team gets summaries and only the calls that need them." },
];

const testimonials = [
  { name: "Priya Sharma", photo: priyaPhoto.url, role: "Property Manager, Auckland", quote: "Our phones used to ring non-stop with tenant enquiries. Now Jess handles most of the routine questions, like bin days and rent confirmations, before they ever reach us." },
  { name: "Steve Sharp", photo: stevePhoto.url, role: "Branch Manager, Whangarei", quote: "I was paying overtime for my property managers to pick up calls afterhours. Now Jess is the first responder for a fraction of the cost." },
  { name: "Aroha Ngata", photo: arohaPhoto.url, role: "Body Corporate Manager, Wellington", quote: "Whether we're out at inspections or every line is busy, owners and residents feel looked after because nobody waits on hold anymore." },
  { name: "Hamish McLeod", photo: hamishPhoto.url, role: "Holiday Rental Manager, Queenstown", quote: "Jess is fluent in Chinese, French, German and a host of other languages. She does a better job than me solving our international guest issues." },
];

const faqs = [
  { q: "Will tenants know it's AI?", a: "Jess sounds natural and friendly, and she'll be upfront if a caller asks. Most tenants simply care that their call is answered and sorted quickly." },
  { q: "What happens with an emergency after hours?", a: "Jess recognises urgent issues like burst pipes, no hot water or lockouts, and escalates them to your on-call person straight away, day or night." },
  { q: "Does it work with our property management software?", a: "We connect via integrations. Ask us about yours." },
  { q: "Can we keep our existing phone number?", a: "Yes. You simply forward your calls to Jess, and your number stays the same." },
  { q: "How long does setup take?", a: "Starter plans can take as little as 3 days. We work with you to set Jess up with your FAQs, urgency rules and on-call contacts, then you forward your calls. Book a demo and we'll walk you through the timeline for your business." },
  { q: "Does Jess replace our receptionist?", a: "No. She handles overflow, after-hours and repetitive calls so your team can focus on tenants and owners." },
];

const emptyForm = { name: "", company: "", email: "", phone: "", properties: "" };

const PropertyManagement = () => {
  const { toast } = useToast();
  const [isPlaying, setIsPlaying] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [sending, setSending] = useState(false);

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    try {
      const { error } = await supabase.from("lead_submissions").insert({
        source: "property-management", name: form.name, company: form.company || null,
        email: form.email, phone: form.phone || null, details: `Properties managed: ${form.properties}`,
      });
      if (error) throw error;
      toast({ title: "Thanks, we'll be in touch soon!" });
      setForm(emptyForm);
    } catch {
      toast({ title: "Something went wrong", description: "Please try again or book a demo directly.", variant: "destructive" });
    } finally {
      setSending(false);
    }
  };

  const field = (key: keyof typeof emptyForm, label: string, type = "text") => (
    <div className="space-y-2">
      <Label htmlFor={key}>{label}</Label>
      <Input id={key} type={type} required value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} />
    </div>
  );

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="fixed top-0 w-full bg-background/80 backdrop-blur-sm z-50 border-b">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="text-xl font-bold text-primary">Fonely</Link>
          <Button onClick={() => window.open(CALENDLY, "_blank")}>Book a live demo</Button>
        </div>
      </header>

      <main className="pt-16">
        {/* Hero */}
        <section className="py-16 md:py-28">
          <div className="container px-4 md:px-6 grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="text-sm font-medium text-primary uppercase tracking-widest">Jess · AI receptionist for NZ property managers</p>
              <h1 className="text-4xl md:text-6xl font-bold tracking-tight">No tenant call goes unanswered.</h1>
              <p className="text-lg md:text-xl text-muted-foreground">
                Jess answers your phones 24/7 in a natural Kiwi voice. No more menu systems or offshore call centers. She sorts complex requests from routine ones and only forwards to you the urgent ones that matter.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" onClick={() => window.open(CALENDLY, "_blank")}>Ask about a trial</Button>
                <Button size="lg" variant="outline" onClick={() => setIsPlaying(toggleAudio())}>
                  {isPlaying ? <Pause className="mr-2 h-4 w-4" /> : <Play className="mr-2 h-4 w-4" />}
                  {isPlaying ? "Pause call" : "Hear Jess answer a call"}
                </Button>
              </div>
            </div>
            <div className="rounded-2xl border bg-card shadow-xl p-6 space-y-5 max-w-md w-full mx-auto">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm text-muted-foreground"><PhoneCall className="w-4 h-4 text-primary" /> Call summary · 2:14am</div>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-destructive/10 text-destructive">Urgent</span>
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-3"><User className="w-4 h-4 text-muted-foreground" /><span className="font-medium">Sarah Thompson</span><span className="text-xs text-muted-foreground">Tenant</span></div>
                <div className="flex items-center gap-3"><MapPin className="w-4 h-4 text-muted-foreground" /><span>14 Riccarton Road, Christchurch</span></div>
                <div className="rounded-lg bg-muted p-3">
                  <p className="text-xs text-muted-foreground mb-1">Issue</p>
                  <p className="font-medium">Hot water cylinder leaking</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-sm text-primary"><Siren className="w-4 h-4" /> Escalated to on-call manager</div>
            </div>
          </div>
        </section>

        {/* Problem */}
        <section className="py-16 bg-muted/50 border-y">
          <div className="container px-4 md:px-6">
            <h2 className="text-2xl md:text-3xl font-bold text-center mb-10">Your phone doesn't stop, and neither do tenants.</h2>
            <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {problems.map((p) => (
                <div key={p.text} className="flex gap-4 items-start">
                  <p.icon className="w-6 h-6 text-primary shrink-0" strokeWidth={1.5} />
                  <p className="text-muted-foreground">{p.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-20 md:py-24">
          <div className="container px-4 md:px-6">
            <h2 className="text-3xl font-bold text-center mb-12">What Jess does</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {features.map((f) => (
                <div key={f.title} className="rounded-xl border bg-card p-6">
                  <f.icon className="w-7 h-7 text-primary mb-4" strokeWidth={1.5} />
                  <h3 className="text-lg font-semibold mb-2">{f.title}</h3>
                  <p className="text-muted-foreground">{f.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Who it's for */}
        <section className="py-20 bg-muted/50">
          <div className="container px-4 md:px-6">
            <h2 className="text-3xl font-bold text-center mb-12">Who it's for</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {audiences.map((a) => (
                <div key={a.title} className="rounded-xl bg-card border p-6 text-center">
                  <a.icon className="w-8 h-8 text-primary mx-auto mb-4" strokeWidth={1.5} />
                  <h3 className="font-semibold mb-2">{a.title}</h3>
                  <p className="text-muted-foreground text-sm">{a.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="py-20 md:py-24">
          <div className="container px-4 md:px-6">
            <h2 className="text-3xl font-bold text-center mb-12">How it works</h2>
            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {steps.map((s, i) => (
                <div key={s.title} className="text-center">
                  <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center mx-auto mb-4 font-bold">{i + 1}</div>
                  <h3 className="font-semibold mb-2">{s.title}</h3>
                  <p className="text-muted-foreground">{s.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Expected results */}
        <section className="py-20 md:py-24 border-t">
          <div className="container px-4 md:px-6">
            <h2 className="text-3xl font-bold text-center mb-12">Expected results</h2>
            <div className="grid sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
              {[
                { value: "70%", label: "Resolution rate" },
                { value: "20%", label: "Of the cost of human staff" },
                { value: "97%", label: "Accuracy" },
              ].map((r) => (
                <div key={r.label} className="rounded-xl border bg-card p-8 text-center">
                  <p className="text-5xl font-bold text-primary">{r.value}</p>
                  <p className="mt-2 text-muted-foreground">{r.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-20 bg-muted/50">
          <div className="container px-4 md:px-6">
            <h2 className="text-3xl font-bold text-center mb-12">What property managers say</h2>
            <div className="grid sm:grid-cols-2 gap-6 max-w-5xl mx-auto">
              {testimonials.map((t) => (
                <figure key={t.name} className="rounded-xl bg-card border p-6 flex flex-col">
                  <Quote className="w-6 h-6 text-primary mb-4" strokeWidth={1.5} />
                  <blockquote className="text-foreground flex-1">“{t.quote}”</blockquote>
                  <figcaption className="mt-6 flex items-center gap-3">
                    <img src={t.photo} alt={t.name} loading="lazy" className="w-12 h-12 rounded-full object-cover" />
                    <div>
                      <p className="font-medium">{t.name}</p>
                      <p className="text-sm text-muted-foreground">{t.role}</p>
                    </div>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-20 md:py-24">
          <div className="container px-4 md:px-6 max-w-3xl">
            <h2 className="text-3xl font-bold text-center mb-10">Frequently asked questions</h2>
            <Accordion type="single" collapsible>
              {faqs.map((f, i) => (
                <AccordionItem key={i} value={`q-${i}`}>
                  <AccordionTrigger className="text-left">{f.q}</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* Final CTA */}
        <section id="demo" className="py-20 md:py-24 bg-primary text-primary-foreground">
          <div className="container px-4 md:px-6 grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold">See Jess handle your calls this summer.</h2>
              <p className="text-primary-foreground/80 text-lg">Tell us a bit about your business and we'll organise a live demo.</p>
              <Button variant="secondary" size="lg" onClick={() => window.open(CALENDLY, "_blank")}>Pick a time in our calendar</Button>
            </div>
            <form onSubmit={submit} className="rounded-2xl bg-card text-card-foreground p-6 space-y-4 shadow-xl">
              {field("name", "Name")}
              {field("company", "Company")}
              {field("email", "Email", "email")}
              {field("phone", "Phone", "tel")}
              {field("properties", "Number of properties managed", "number")}
              <Button type="submit" className="w-full" size="lg" disabled={sending}>{sending ? "Sending..." : "Ask about a trial"}</Button>
            </form>
          </div>
        </section>
      </main>

      <footer className="py-10 border-t">
        <div className="container px-4 md:px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <p>Fonely AI · Christchurch, New Zealand</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-primary">Privacy policy</a>
            <a href="mailto:terry@fonelyai.com" className="hover:text-primary">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default PropertyManagement;
