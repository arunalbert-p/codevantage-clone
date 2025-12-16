import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQSection = () => {
  const faqs = [
    {
      question: "What technologies do you use for web development?",
      answer:
        "We primarily use modern technologies like React, Next.js, TypeScript, Node.js, and various databases. We choose the best tech stack based on your project requirements to ensure optimal performance and scalability.",
    },
    {
      question: "How long does it take to build a website?",
      answer:
        "Timeline varies based on project complexity. A simple landing page can be done in 1-2 weeks, while a full e-commerce platform might take 6-12 weeks. We'll provide a detailed timeline after understanding your requirements.",
    },
    {
      question: "What is your pricing model?",
      answer:
        "We offer both fixed-price and hourly rate models depending on the project scope. For well-defined projects, we provide fixed quotes. For ongoing or evolving projects, hourly rates work better. Contact us for a custom quote.",
    },
    {
      question: "Do you provide post-launch support?",
      answer:
        "Absolutely! We offer various maintenance packages including bug fixes, security updates, content updates, and feature additions. We're committed to the long-term success of your project.",
    },
    {
      question: "How do you ensure website security?",
      answer:
        "Security is a top priority. We implement SSL certificates, secure authentication, regular security audits, data encryption, and follow best practices to protect your website and user data.",
    },
    {
      question: "Can you help with website hosting and domain?",
      answer:
        "Yes, we can assist with domain registration, hosting setup, and deployment. We recommend reliable hosting solutions based on your needs and can manage the entire setup process for you.",
    },
  ];

  return (
    <section id="faq" className="section-padding bg-card/50">
      <div className="container-wide">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Header */}
          <div>
            <span className="text-primary font-semibold tracking-wider uppercase text-sm">
              FAQ
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mt-3 mb-6">
              Frequently Asked
              <span className="text-gradient"> Questions</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              Got questions? We've got answers. If you don't find what you're
              looking for, feel free to reach out to us directly.
            </p>

            {/* Contact Card */}
            <div className="bg-secondary rounded-2xl p-6 border border-border">
              <h3 className="font-display font-semibold text-foreground mb-2">
                Still have questions?
              </h3>
              <p className="text-muted-foreground text-sm mb-4">
                We're here to help. Send us a message and we'll respond within 24
                hours.
              </p>
              <a
                href="mailto:hello@codevantage.in"
                className="text-primary font-semibold hover:underline"
              >
                hello@codevantage.in
              </a>
            </div>
          </div>

          {/* FAQ Accordion */}
          <div>
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="bg-card rounded-xl border border-border px-6 data-[state=open]:border-primary/50 transition-colors duration-300"
                >
                  <AccordionTrigger className="text-left font-display font-semibold text-foreground hover:text-primary hover:no-underline py-5">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-5">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
