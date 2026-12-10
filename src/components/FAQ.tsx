
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What's the process to implement Fonely to my business?",
    answer: "We start with a 14-30 day pilot where we work closely with your business to customise your AI phone operator. During this time we deploy our software incrementally to first only handle a few calls before gradually increasing the load. We are building something cutting edge and our goal is to get you comfortable with it before we manage 100% of your calls."
  },
  {
    question: "I'm a sole trader/freelancer, is Fonely right for me?",
    answer: "Absolutely. We have a dedicated self-serve solution with no upfront cost. Simply create an account using our client portal and get started immediately."
  },
  {
    question: "What languages does Fonely support?",
    answer: "Fonely is 100% fluent in multiple languages including English, Spanish, French, German, and Chinese, with more languages being added regularly."
  },
  {
    question: "How does Fonely protect data?",
    answer: "We implement enterprise-grade security measures including end-to-end encryption, secure data storage, and regular security audits to protect all visitor data. We also oblige by and provide comprehensive NDAs and confidentiality agreements."
  },
  {
    question: "What if Fonely misunderstands a caller or gets something wrong?",
    answer: "Fonely is trained specifically on your data and only discloses what you allow it to - it never makes anything up and can escalate to a human at any time."
  },
  {
    question: "How expensive is Fonely?",
    answer: "We charge a flat fee for every business we work with based on thier volume of calls."
  }
];

const FAQ = () => {
  return (
    <section className="py-24 bg-primary text-primary-foreground">
      <div className="container px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">Frequently Asked Questions</h2>
          <p className="text-primary-foreground/70 max-w-2xl mx-auto">
            Find answers to common questions about Fonely
          </p>
        </div>
        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent>
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
