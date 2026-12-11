import type { Article } from "@/mocks/articles";
import { Link } from "react-router-dom";

interface ArticleCardProps {
  article: Article;
}

const categoryColors: Record<string, string> = {
  "Local Service": "bg-red-100 text-red-700",
  "Tyre Tips": "bg-amber-100 text-amber-700",
  "Emergency & Safety": "bg-orange-100 text-orange-700",
  "Services": "bg-green-100 text-green-700",
  "Tyre Brands": "bg-gray-100 text-gray-700",
};

export default function ArticleCard({ article }: ArticleCardProps) {
  return (
    <article className="group bg-white rounded-xl overflow-hidden border border-gray-100 hover:border-red-200 transition-all duration-300 hover:-translate-y-1 flex flex-col">
      <Link to={`/articles/${article.slug}`} className="block overflow-hidden">
        <div className="w-full h-48 overflow-hidden">
          <img
            src={article.image}
            alt={article.title}
            title={`${article.title} - Express Fit Mobile Tyres`}
            className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
          />
        </div>
      </Link>
      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-center gap-3 mb-3">
          <span className={`text-xs font-semibold px-2.5 py-1 rounded-full whitespace-nowrap ${categoryColors[article.category] ?? "bg-gray-100 text-gray-700"}`}>
            {article.category}
          </span>
          <span className="text-xs text-gray-400 whitespace-nowrap flex items-center gap-1">
            <i className="ri-time-line"></i>
            {article.readTime} min read
          </span>
        </div>
        <Link to={`/articles/${article.slug}`}>
          <h2 className="text-sm font-bold text-gray-900 leading-snug mb-2 group-hover:text-red-600 transition-colors line-clamp-2">
            {article.title}
          </h2>
        </Link>
        <p className="text-xs text-gray-500 leading-relaxed flex-1 line-clamp-3 mb-4">
          {article.excerpt}
        </p>
        <div className="flex items-center justify-between mt-auto pt-3 border-t border-gray-50">
          <span className="text-xs text-gray-400">
            {new Date(article.publishedAt).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
          </span>
          <Link
            to={`/articles/${article.slug}`}
            className="text-xs font-semibold text-red-600 hover:text-red-700 flex items-center gap-1 whitespace-nowrap cursor-pointer"
          >
            Read more <i className="ri-arrow-right-line"></i>
          </Link>
        </div>
      </div>
    </article>
  );
}
