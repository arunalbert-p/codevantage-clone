import { MessageSquare, Lightbulb, PenTool, Code } from "lucide-react";

const ProcessSection = () => {
  const steps = [
    {
      number: "01",
      icon: MessageSquare,
      title: "Meeting",
      description:
        "We start by understanding your vision, goals, and requirements through an in-depth consultation.",
    },
    {
      number: "02",
      icon: Lightbulb,
      title: "Brainstorming",
      description:
        "Our team analyzes your needs and develops creative strategies and solutions for your project.",
    },
    {
      number: "03",
      icon: PenTool,
      title: "Design & Prototyping",
      description:
        "We create stunning visual designs and interactive prototypes for your approval before development.",
    },
    {
      number: "04",
      icon: Code,
      title: "Development",
      description:
        "Our developers bring the design to life with clean, efficient code and thorough testing.",
    },
  ];

  return (
    <section id="process" className="section-padding">
      <div className="container-wide">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary font-semibold tracking-wider uppercase text-sm">
            Our Process
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mt-3 mb-6">
            How We <span className="text-gradient">Work</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Our proven process ensures every project is delivered with excellence,
            on time, and exceeds expectations.
          </p>
        </div>

        {/* Process Steps */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative group">
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-10 left-full w-full h-0.5 bg-gradient-to-r from-primary/50 to-transparent z-0" />
              )}

              <div className="relative bg-card rounded-2xl p-8 border border-border hover:border-primary/50 transition-all duration-500 group-hover:shadow-glow">
                {/* Number Badge */}
                <div className="absolute -top-4 -right-4 w-12 h-12 rounded-full bg-gradient-primary flex items-center justify-center font-display font-bold text-primary-foreground shadow-glow">
                  {step.number}
                </div>

                {/* Icon */}
                <div className="w-14 h-14 rounded-xl bg-secondary flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors duration-300">
                  <step.icon className="w-7 h-7 text-primary" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-display font-bold text-foreground mb-3">
                  {step.title}
                </h3>
                <p className="text-muted-foreground">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
