import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Home, NotFound, Maps } from "../views/pages";
import Article from "../views/pages/Article";
import ArticleDetail from "../views/pages/Article-Detail";
import Docs from "../views/pages/Docs";

const AppRoutes = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/maps" element={<Maps />} />
        <Route path="/article" element={<Article />} />
        <Route path="/articles/:slug" element={<ArticleDetail />} />
        <Route path="/docs/*" element={<Docs />} />{" "}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
};

export default AppRoutes;
