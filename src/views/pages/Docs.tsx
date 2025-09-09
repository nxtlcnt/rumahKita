import { Routes, Route, Navigate } from "react-router-dom";
import DocsLayout from "../components/docs/Docs-Layout";
import { lazy } from "react";

const pages = import.meta.glob("../../content/docs/**/*.mdx");

// Buat dynamic routes array
const routes = Object.entries(pages).map(([path, resolver]) => {
  const cleanPath = path
    .replace("../../content/docs/", "")
    .replace(".mdx", "")
    .replace(/\/index$/, "");

  const Component = lazy(resolver as any);

  return { path: cleanPath, Component };
});

export default function DocsPage() {
  return (
    <DocsLayout>
      <Routes>
        <Route path="/" element={<Navigate to="getting-started" />} />
        {routes.map(({ path, Component }) => (
          <Route key={path} path={path} element={<Component />} />
        ))}
      </Routes>
    </DocsLayout>
  );
}
