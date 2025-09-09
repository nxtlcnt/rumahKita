import { useParams, useNavigate, Link } from "react-router-dom";
import { useEffect } from "react"; // ⬅️ TAMBAHKAN
import { MDXProvider } from "@mdx-js/react";
import { articles } from "../../data/articles";
import Navbar from "../components/Navbar";

// Komponen custom untuk MDX
const components = {
  h1: (props: any) => (
    <h2
      {...props}
      className="text-3xl md:text-4xl font-bold tracking-tight leading-tight mb-8"
    />
  ),
  h2: (props: any) => (
    <h2
      {...props}
      className="text-2xl md:text-3xl font-semibold tracking-tight mb-6"
    />
  ),
  p: (props: any) => (
    <p
      {...props}
      className="text-lg md:text-xl leading-relaxed text-neutral-700 mb-6"
    />
  ),
  ul: (props: any) => (
    <ul {...props} className="list-disc list-inside space-y-2 mb-6" />
  ),
  li: (props: any) => (
    <li {...props} className="text-lg leading-relaxed text-neutral-700" />
  ),
  a: (props: any) => (
    <a
      {...props}
      className="text-blue-600 hover:underline"
      target="_blank"
      rel="noopener noreferrer"
    />
  ),
  img: (props: any) => (
    <img
      {...props}
      className="rounded-lg my-8 mx-auto w-full max-w-4xl object-cover"
      alt={props.alt ?? ""}
    />
  ),
};

export default function ArticleDetail() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();

  // ⬇️ SCROLL KE ATAS TIAP GANTI ARTIKEL
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  const article = articles.find((a) => a.slug === slug);

  if (!article) {
    return (
      <div className="container mx-auto py-20 px-6 max-w-4xl">
        <Navbar />
        <div className="text-center mt-24">
          <h1 className="text-3xl font-bold mb-4">Artikel tidak ditemukan</h1>
          <p className="text-gray-600 mb-8">
            Maaf, kami tidak menemukan artikel yang kamu cari.
          </p>
          <button
            onClick={() => navigate(-1)}
            className="inline-block text-blue-600 hover:underline text-lg"
          >
            ← Kembali
          </button>
        </div>
      </div>
    );
  }

  const Content = article.content;
  const otherArticles = articles.filter((a) => a.slug !== slug).slice(0, 3);

  return (
    <>
      <Navbar />

      <section className="container mx-auto px-6 pt-32 pb-20 max-w-4xl">
        {/* Tombol Back */}
        <div className="mb-8">
          <button
            onClick={() => navigate(-1)}
            className="text-sm text-blue-600 hover:underline flex items-center gap-1"
          >
            ← Kembali
          </button>
        </div>

        {/* Header */}
        <header className="mb-16 text-center">
          <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
            {article.title}
          </h1>

          <p className="text-gray-500 text-lg md:text-xl mb-10 max-w-3xl mx-auto leading-relaxed">
            {article.description}
          </p>

          <img
            src={article.image}
            alt={article.title}
            className="rounded-lg w-full max-w-3xl mx-auto object-cover"
          />
        </header>

        {/* MDX Content */}
        <MDXProvider components={components}>
          <article className="prose prose-lg md:prose-xl max-w-none mx-auto">
            <Content />
          </article>
        </MDXProvider>

        {/* Artikel lainnya */}
        <section className="mt-24">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-12">
            Baca Artikel Lainnya
          </h2>

          <div className="grid gap-8 md:grid-cols-2">
            {otherArticles.map((item) => (
              <Link
                key={item.slug}
                to={`/articles/${item.slug}`}
                className="group block bg-white hover:bg-gray-50 rounded-lg p-4 transition border border-gray-200"
              >
                <div className="flex flex-col sm:flex-row gap-4 items-start">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full sm:w-36 h-24 object-cover rounded-md"
                  />
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-neutral-900 mb-1 group-hover:text-blue-700">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 text-sm">{item.description}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </section>
    </>
  );
}
