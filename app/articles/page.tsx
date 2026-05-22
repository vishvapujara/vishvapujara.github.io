import type { Metadata } from 'next';
import { getConfig } from '../../lib/config-cache';
import { getAllArticles } from '../../lib/articles';
import { Section } from '../../components/atoms/Section';
import { ArticleGrid } from '../../components/organisms/ArticleGrid';

export function generateMetadata(): Metadata {
  const { articles } = getConfig();
  return {
    title: articles.metadata.title,
    description: articles.metadata.description,
  };
}

export default function ArticlesPage() {
  const { articles: cfg } = getConfig();
  const all = getAllArticles();
  const totalPages = Math.ceil(all.length / cfg.itemsPerPage);
  const page = all.slice(0, cfg.itemsPerPage);

  return (
    <Section width={cfg.sections.list}>
      <ArticleGrid articles={page} currentPage={1} totalPages={totalPages} basePath="/articles/page" />
    </Section>
  );
}
