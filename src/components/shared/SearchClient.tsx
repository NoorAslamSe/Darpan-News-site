"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { articles, searchArticles } from "@/data/articles";
import { PostCard } from "./PostCard";

export function SearchClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") ?? "";
  const [query, setQuery] = useState(initialQuery);
  const results = useMemo(() => (query.trim() ? searchArticles(query) : articles.slice(0, 12)), [query]);

  return (
    <section className="site-container section-space">
      <div className="section-heading">
        <h2>
          <span className="accent-bar" />
          Buscar noticias
        </h2>
      </div>
      <form
        className="newsletter-form"
        style={{ maxWidth: 720, margin: "0 0 28px" }}
        onSubmit={(event) => {
          event.preventDefault();
          router.replace(query.trim() ? `/search?q=${encodeURIComponent(query.trim())}` : "/search");
        }}
      >
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Escribe una palabra o un tema"
          aria-label="Buscar noticias"
        />
        <button type="submit">Buscar</button>
      </form>
      <p style={{ color: "var(--text-muted)", marginBottom: 18 }}>
        {query.trim() ? `${results.length} resultados para “${query}”` : "Noticias destacadas para ti"}
      </p>
      {results.length > 0 ? (
        <div className="archive-grid">
          {results.map((article) => (
            <PostCard key={article.slug} article={article} />
          ))}
        </div>
      ) : (
        <p>No encontramos noticias con esa búsqueda. Prueba con otra palabra.</p>
      )}
      <div style={{ marginTop: 24 }}>
        <Link href="/" style={{ color: "var(--accent-primary)" }}>
          Volver al inicio
        </Link>
      </div>
    </section>
  );
}
