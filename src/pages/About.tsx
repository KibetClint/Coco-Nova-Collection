import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import SectionHeading from "@/components/SectionHeading";
import { Shield, Eye, Gem, Target } from "lucide-react";
import aboutImg from "@/assets/about-craftsmanship.jpg";

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <section className="py-20">
        <div className="container">
          <SectionHeading title="About Coco Nova Collection" subtitle="Luxury essentials for the modern man." />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mt-12">
            <div>
              <img src={aboutImg} alt="Craftsmanship" loading="lazy" width={1280} height={720} className="w-full h-auto object-cover" />
            </div>
            <div className="space-y-6">
              <h3 className="font-heading text-2xl font-bold text-foreground">Who We Are</h3>
              <p className="text-muted-foreground leading-relaxed">
                Coco Nova Collection was founded with a singular vision: to become the definitive destination for men who value quality, style, and authenticity. We curate the finest watches and fragrances from around the world, offering only products that meet our exacting standards.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Every piece in our collection is carefully selected to serve men of presence — men who understand that the details define the man. From the boardroom to an evening out, our products elevate every moment.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mt-20">
            {[
              { icon: Gem, title: "Our Philosophy", desc: "Less is more. We believe in curated quality over endless quantity." },
              { icon: Target, title: "Our Mission", desc: "To empower men with premium accessories that reflect confidence and character." },
              { icon: Eye, title: "Our Vision", desc: "To be the most trusted men's luxury accessories brand worldwide." },
              { icon: Shield, title: "Quality Promise", desc: "Every product is verified authentic and backed by our guarantee." },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="text-center border border-border p-8">
                <Icon className="h-8 w-8 text-primary mx-auto mb-4" />
                <h4 className="font-heading text-base font-semibold text-foreground mb-2">{title}</h4>
                <p className="text-xs text-muted-foreground leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
