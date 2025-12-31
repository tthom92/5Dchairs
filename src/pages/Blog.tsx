import { Layout } from "@/components/layout/Layout";
import { BlogCard } from "@/components/BlogCard";
import { useLanguage } from "@/contexts/LanguageContext";
import { blogArticles } from "@/data/blog";

const Blog = () => {
  const { t } = useLanguage();

  return (
    <Layout>
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">{t.blogTitle}</h1>
          <p className="text-muted-foreground max-w-xl mx-auto">{t.blogSubtitle}</p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {blogArticles.map((article) => (
            <BlogCard key={article.id} article={article} />
          ))}
        </div>
      </div>
    </Layout>
  );
};

export default Blog;
