import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import SectionHeading from "@/components/SectionHeading";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, MapPin, Clock } from "lucide-react";

const Contact = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <section className="py-20">
        <div className="container">
          <SectionHeading title="Contact Us" subtitle="We're here to help. Reach out to our team anytime." />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-12">
            {/* Form */}
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input placeholder="Your Name" className="bg-secondary border-border text-foreground placeholder:text-muted-foreground py-6" />
                <Input placeholder="Email Address" type="email" className="bg-secondary border-border text-foreground placeholder:text-muted-foreground py-6" />
              </div>
              <Input placeholder="Phone Number" type="tel" className="bg-secondary border-border text-foreground placeholder:text-muted-foreground py-6" />
              <Input placeholder="Subject" className="bg-secondary border-border text-foreground placeholder:text-muted-foreground py-6" />
              <Textarea placeholder="Your Message" rows={6} className="bg-secondary border-border text-foreground placeholder:text-muted-foreground" />
              <Button className="w-full bg-primary text-primary-foreground hover:bg-gold-dark font-body text-xs tracking-widest uppercase py-6">
                Send Message
              </Button>
            </div>

            {/* Info */}
            <div className="space-y-8">
              {[
                { icon: Mail, title: "Email", detail: "support@prestige.com" },
                { icon: Phone, title: "Phone", detail: "+1 (555) 123-4567" },
                { icon: MapPin, title: "Address", detail: "123 Luxury Lane, Suite 100, New York, NY 10001" },
                { icon: Clock, title: "Business Hours", detail: "Mon - Fri: 9AM - 6PM EST" },
              ].map(({ icon: Icon, title, detail }) => (
                <div key={title} className="flex gap-4">
                  <div className="w-12 h-12 flex items-center justify-center border border-primary/30 shrink-0">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-body text-sm font-semibold text-foreground mb-1">{title}</h4>
                    <p className="text-sm text-muted-foreground">{detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;
