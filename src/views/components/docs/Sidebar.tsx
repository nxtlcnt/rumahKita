import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

const sidebarStructure = [
  {
    title: "Getting Started",
    items: [{ title: "Getting Started", slug: "getting-started" }],
  },
  {
    title: "Hello World",
    items: [
      { title: "Siapa OkeGas", slug: "hello-world/siapa-okegas" },
      { title: "Apa rumahKita", slug: "hello-world/sapa-rumahkita" },
    ],
  },
  {
    title: "Model",
    items: [
      { title: "Data yang digunakan", slug: "model/data" },
      { title: "Algoritma yang dipilih", slug: "model/algoritma" },
    ],
  },
  {
    title: "Fitur",
    items: [
      { title: "Layer Panel", slug: "feature/layer-panel" },
      { title: "Query Panel", slug: "feature/query-panel" },
    ],
  },
];

export default function Sidebar() {
  const location = useLocation();
  const [openSections, setOpenSections] = useState<string[]>([
    "Getting Started",
  ]);

  const toggleSection = (title: string) => {
    setOpenSections((prev) =>
      prev.includes(title) ? prev.filter((t) => t !== title) : [...prev, title]
    );
  };

  return (
    <aside className="w-64 shrink-0 sticky top-16 h-[calc(100vh-4rem)] overflow-y-auto border-r border-gray-200 bg-white hidden md:block">
      <nav className="flex flex-col gap-6 p-6 pb-10">
        {sidebarStructure.map((section) => (
          <div key={section.title}>
            {/* Section Title */}
            <button
              onClick={() => toggleSection(section.title)}
              className="text-sm font-bold text-gray-900 w-full text-left tracking-wide mb-2 hover:text-blue-600 transition"
            >
              {section.title}
            </button>

            {/* Section Links */}
            <div
              className={`space-y-1 ml-2 ${
                openSections.includes(section.title) ? "block" : "hidden"
              }`}
            >
              {section.items.map((item) => (
                <Link
                  key={item.slug}
                  to={`/docs/${item.slug}`}
                  className={`block text-sm px-2 py-1 rounded-md ${
                    location.pathname.includes(item.slug)
                      ? "text-blue-600 bg-blue-50 font-semibold"
                      : "text-gray-600 hover:text-blue-600 hover:bg-blue-50"
                  } transition`}
                >
                  {item.title}
                </Link>
              ))}
            </div>
          </div>
        ))}
      </nav>
    </aside>
  );
}
