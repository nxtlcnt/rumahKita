import { Article } from "../../../data/articles";
import { Link } from "react-router-dom";

interface FeaturedArticleProps {
  article: Article;
}

export default function FeaturedArticle({ article }: FeaturedArticleProps) {
  return (
    <Link to={`/articles/${article.slug}`}>
      <div className="relative w-full h-96 overflow-hidden rounded-xl cursor-pointer">
        <img
          src={article.image}
          alt={article.title}
          className="object-cover w-full h-full transition-transform hover:scale-105 duration-500"
        />
        <div className="absolute inset-0 bg-black/40 flex flex-col justify-end p-6">
          <h2 className="text-3xl font-bold text-white">{article.title}</h2>
          <p className="text-white mt-2">{article.description}</p>
          <div className="flex gap-2 mt-4 flex-wrap">
            {article.tags.map((tag) => (
              <span
                key={tag}
                className="bg-white/20 text-white px-3 py-1 text-xs rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Link>
  );
}
