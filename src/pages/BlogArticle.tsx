import { useParams, Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { useLanguage } from "@/contexts/LanguageContext";
import { getBlogArticleBySlug } from "@/data/blog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Clock } from "lucide-react";
import ReactMarkdown from "react-markdown";

const BlogArticle = () => {
  const { slug } = useParams<{ slug: string }>();
  const { language, t } = useLanguage();
  const article = slug ? getBlogArticleBySlug(slug) : undefined;

  if (!article) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-16 text-center">
          <h1 className="font-display text-2xl font-bold mb-4">Article not found</h1>
          <Button asChild variant="outline"><Link to="/blog"><ArrowLeft className="mr-2 h-4 w-4" />Back to Blog</Link></Button>
        </div>
      </Layout>
    );
  }

  const title = language === "fr" ? article.titleFr : article.title;
  const content = language === "fr" ? article.contentFr : article.content;
  const category = language === "fr" ? article.categoryFr : article.category;

  return (
    <Layout>
      <article className="container mx-auto px-4 py-8 max-w-3xl">
        <Button asChild variant="ghost" size="sm" className="mb-6"><Link to="/blog"><ArrowLeft className="mr-2 h-4 w-4" />Back to Blog</Link></Button>
        <div className="relative aspect-[2/1] rounded-2xl overflow-hidden bg-muted mb-8">
          <img src={article.image} alt={title} className="h-full w-full object-cover" />
          <Badge className="absolute top-4 left-4 bg-primary/90">{category}</Badge>
        </div>
        <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">{title}</h1>
        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-8">
          <span>{article.author}</span>
          <span>•</span>
          <span>{new Date(article.publishedAt).toLocaleDateString()}</span>
          <span>•</span>
          <span className="flex items-center gap-1"><Clock className="h-4 w-4" />{article.readTime} min</span>
        </div>
        <div className="prose prose-sage max-w-none">
          <ReactMarkdown>{content}</ReactMarkdown>
        </div>
      </article>
    </Layout>
  );
};

export default BlogArticle;
