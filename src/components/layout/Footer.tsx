import { Link } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Mail } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export function Footer() {
  const { t } = useLanguage();
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      toast.success("Thank you for subscribing!");
      setEmail("");
    }
  };

  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* About */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                <span className="font-display text-sm font-bold text-primary-foreground">5D</span>
              </div>
              <span className="font-display text-lg font-semibold text-foreground">
                Massage Chairs
              </span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {t.footerAboutText}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-lg font-semibold mb-4 text-foreground">
              {t.footerLinks}
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/"
                  className="text-sm text-muted-foreground hover:text-primary transition-smooth"
                >
                  {t.home}
                </Link>
              </li>
              <li>
                <Link
                  to="/compare"
                  className="text-sm text-muted-foreground hover:text-primary transition-smooth"
                >
                  {t.compare}
                </Link>
              </li>
              <li>
                <Link
                  to="/blog"
                  className="text-sm text-muted-foreground hover:text-primary transition-smooth"
                >
                  {t.blog}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display text-lg font-semibold mb-4 text-foreground">
              {t.footerContact}
            </h3>
            <p className="text-sm text-muted-foreground">
              contact@5dmassagechairs.com
            </p>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-display text-lg font-semibold mb-4 text-foreground">
              {t.footerNewsletter}
            </h3>
            <p className="text-sm text-muted-foreground mb-4">
              {t.footerNewsletterText}
            </p>
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <Input
                type="email"
                placeholder={t.emailPlaceholder}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1"
              />
              <Button type="submit" size="icon" className="shrink-0">
                <Mail className="h-4 w-4" />
              </Button>
            </form>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} 5D Massage Chairs. {t.allRightsReserved}
            </p>
            <p className="text-xs text-muted-foreground text-center md:text-right max-w-md">
              {t.affiliateDisclosure}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
