import { ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

const WorkSection = () => {
  const projects = [
    {
      title: "E-Commerce Platform",
      category: "Web Development",
      description: "A modern e-commerce solution with seamless checkout and inventory management.",
      image: "https://images.unsplash.com/photo-1661956602116-aa6865609028?w=800&auto=format&fit=crop&q=60",
      link: "#",
    },
    {
      title: "SaaS Dashboard",
      category: "UI/UX Design",
      description: "Analytics dashboard with real-time data visualization and intuitive navigation.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=60",
      link: "#",
    },
    {
      title: "Mobile Banking App",
      category: "App Development",
      description: "Secure and user-friendly mobile banking experience for modern users.",
      image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&auto=format&fit=crop&q=60",
      link: "#",
    },
    {
      title: "Healthcare Portal",
      category: "Web Development",
      description: "Patient management system with appointment scheduling and telemedicine.",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&auto=format&fit=crop&q=60",
      link: "#",
    },
  ];

  return (
    <section id="work" className="section-padding bg-card/50">
      <div className="container-wide">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary font-semibold tracking-wider uppercase text-sm">
            Our Portfolio
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mt-3 mb-6">
            Some of Our <span className="text-gradient">Best Work</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Take a look at some of the projects we've delivered for our clients.
            Each project is crafted with attention to detail and excellence.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group relative bg-card rounded-2xl overflow-hidden border border-border hover:border-primary/50 transition-all duration-500"
            >
              {/* Image */}
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />
              </div>

              {/* Content */}
              <div className="p-6">
                <span className="text-primary text-sm font-medium">
                  {project.category}
                </span>
                <h3 className="text-xl font-display font-bold text-foreground mt-2 mb-3">
                  {project.title}
                </h3>
                <p className="text-muted-foreground mb-4">{project.description}</p>
                <a
                  href={project.link}
                  className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all duration-300"
                >
                  View Project
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Button variant="heroOutline" size="lg">
            View All Projects
          </Button>
        </div>
      </div>
    </section>
  );
};

export default WorkSection;
