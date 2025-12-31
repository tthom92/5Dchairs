import { useState, useEffect } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { siteConfig } from "@/config/affiliate";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { X, Mail } from "lucide-react";
import { toast } from "sonner";

export function EmailPopup() {
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [hasInteracted, setHasInteracted] = useState(false);

  useEffect(() => {
    if (!siteConfig.enableEmailPopup) return;

    // Check if user has already dismissed or subscribed
    const hasDismissed = localStorage.getItem("emailPopupDismissed");
    if (hasDismissed) return;

    const timer = setTimeout(() => {
      setIsOpen(true);
    }, siteConfig.emailPopupDelay);

    return () => clearTimeout(timer);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      toast.success("Thank you for subscribing!");
      localStorage.setItem("emailPopupDismissed", "true");
      setIsOpen(false);
    }
  };

  const handleDismiss = () => {
    setHasInteracted(true);
    localStorage.setItem("emailPopupDismissed", "true");
    setIsOpen(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/20 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-md rounded-2xl bg-card p-8 shadow-elevated animate-scale-in">
        <button
          onClick={handleDismiss}
          className="absolute top-4 right-4 p-1 rounded-full text-muted-foreground hover:text-foreground hover:bg-muted transition-smooth"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/10 mb-4">
            <Mail className="h-7 w-7 text-primary" />
          </div>
          <h2 className="font-display text-2xl font-semibold text-foreground mb-2">
            {t.popupTitle}
          </h2>
          <p className="text-muted-foreground">
            {t.popupSubtitle}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            type="email"
            placeholder={t.emailPlaceholder}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full"
            required
          />
          <Button type="submit" className="w-full">
            {t.popupCta}
          </Button>
          <button
            type="button"
            onClick={handleDismiss}
            className="w-full text-sm text-muted-foreground hover:text-foreground transition-smooth"
          >
            {t.noThanks}
          </button>
        </form>
      </div>
    </div>
  );
}
