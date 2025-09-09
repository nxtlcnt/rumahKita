import { Article } from "../../../data/articles";
import { Link } from "react-router-dom";

interface ArticleCardProps {
  article: Article;
}

export default function ArticleCard({ article }: ArticleCardProps) {
  return (
    <Link to={`/articles/${article.slug}`} className="group">
      <div className="flex flex-col gap-3 cursor-pointer">
        <img
          src={article.image}
          alt={article.title}
          className="w-full h-56 object-cover rounded-xl transition-transform group-hover:scale-105 duration-300"
        />
        <div>
          <h3 className="font-bold text-xl mb-1">{article.title}</h3>
          <p className="text-gray-600 text-sm mb-1">
            {new Date(article.date).toLocaleDateString()}
          </p>
          <p className="text-gray-500 text-sm">{article.description}</p>
          <div className="flex gap-2 mt-2 flex-wrap">
            {article.tags.map((tag) => (
              <span
                key={tag}
                className="bg-gray-200 px-3 py-1 text-xs rounded-full"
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
