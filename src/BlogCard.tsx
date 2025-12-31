import { Link } from "react-router-dom";
import { BlogArticle } from "@/data/blog";
import { useLanguage } from "@/contexts/LanguageContext";
import { Badge } from "@/components/ui/badge";
import { Clock } from "lucide-react";

interface BlogCardProps {
  article: BlogArticle;
}

export function BlogCard({ article }: BlogCardProps) {
  const { language, t } = useLanguage();

  const title = language === "fr" ? article.titleFr : article.title;
  const excerpt = language === "fr" ? article.excerptFr : article.excerpt;
  const category = language === "fr" ? article.categoryFr : article.category;

  return (
    <Link
      to={`/blog/${article.slug}`}
      className="group block rounded-xl border border-border bg-card overflow-hidden transition-smooth hover:shadow-medium hover:border-primary/20"
    >
      <div className="relative aspect-[16/9] overflow-hidden bg-muted">
        <img
          src={article.image}
          alt={title}
          className="h-full w-full object-cover transition-smooth group-hover:scale-105"
          onError={(e) => {
            e.currentTarget.src = "/images/blog/placeholder.jpg";
          }}
        />
        <Badge className="absolute top-3 left-3 bg-primary/90 text-primary-foreground">
          {category}
        </Badge>
      </div>

      <div className="p-5">
        <h3 className="font-display text-lg font-semibold text-foreground mb-2 line-clamp-2 group-hover:text-primary transition-smooth">
          {title}
        </h3>
        <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
          {excerpt}
        </p>
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>{article.author}</span>
          <div className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            <span>{article.readTime} {t.minutes} {t.readTime}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
