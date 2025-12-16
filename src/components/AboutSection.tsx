import { CheckCircle2 } from "lucide-react";

const AboutSection = () => {
  const features = [
    {
      title: "Unique Visual Identity",
      description: "Custom designs that reflect your brand's personality and stand out from the competition.",
    },
    {
      title: "Lightning Fast Performance",
      description: "Optimized code and modern technologies ensure your site loads in the blink of an eye.",
    },
    {
      title: "SEO Optimized",
      description: "Built with search engines in mind to help your business get discovered online.",
    },
    {
      title: "Value-Driven Solutions",
      description: "Quality websites that deliver real results without breaking your budget.",
    },
  ];

  return (
    <section id="about" className="section-padding bg-card/50">
      <div className="container-wide">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <div>
            <span className="text-primary font-semibold tracking-wider uppercase text-sm">
              About Us
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mt-3 mb-6">
              We Build Websites That
              <span className="text-gradient"> Drive Results</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              At CodeVantage, we believe every business deserves a powerful online
              presence. Our team of passionate developers and designers work
              together to create digital experiences that not only look stunning
              but also perform exceptionally.
            </p>

            <div className="grid sm:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <div key={index} className="flex gap-3">
                  <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-display font-semibold text-foreground mb-1">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Visual */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-card">
              <div className="aspect-square bg-gradient-to-br from-secondary to-muted p-8 flex items-center justify-center">
                <div className="grid grid-cols-2 gap-4 w-full max-w-md">
                  {[
                    { icon: "⚡", label: "Fast" },
                    { icon: "🎨", label: "Beautiful" },
                    { icon: "📱", label: "Responsive" },
                    { icon: "🔒", label: "Secure" },
                  ].map((item, index) => (
                    <div
                      key={index}
                      className="bg-background/50 backdrop-blur-sm rounded-xl p-6 text-center border border-border hover:border-primary/50 transition-colors duration-300"
                    >
                      <div className="text-4xl mb-2">{item.icon}</div>
                      <div className="font-display font-semibold text-foreground">
                        {item.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary/20 rounded-full blur-2xl" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-primary/10 rounded-full blur-2xl" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
