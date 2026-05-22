import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getConfig } from '../../../../lib/config-cache';
import { getAllTestimonials } from '../../../../lib/testimonials';
import { Section } from '../../../../components/atoms/Section';
import { PageHeader } from '../../../../components/molecules/PageHeader';
import { TestimonialGrid } from '../../../../components/organisms/TestimonialGrid';

export const dynamicParams = false;

export async function generateStaticParams() {
  const cfg = getConfig();
  const total = getAllTestimonials().length;
  const totalPages = Math.ceil(total / cfg.testimonials.itemsPerPage);
  return Array.from({ length: totalPages - 1 }, (_, i) => ({ page: String(i + 2) }));
}

export async function generateMetadata({ params }: { params: Promise<{ page: string }> }): Promise<Metadata> {
  const { page } = await params;
  const { testimonials } = getConfig();
  return {
    title: `${testimonials.metadata.title} — Page ${page}`,
    description: testimonials.metadata.description,
  };
}

export default async function TestimonialsPageN({ params }: { params: Promise<{ page: string }> }) {
  const { page: pageStr } = await params;
  const pageNum = parseInt(pageStr, 10);

  const { testimonials: cfg } = getConfig();
  const all = getAllTestimonials();
  const totalPages = Math.ceil(all.length / cfg.itemsPerPage);

  if (pageNum < 2 || pageNum > totalPages || isNaN(pageNum)) notFound();

  const start = (pageNum - 1) * cfg.itemsPerPage;
  const slice = all.slice(start, start + cfg.itemsPerPage);

  return (
    <Section width={cfg.sections.list}>
      <PageHeader title={cfg.hero.title} description={cfg.hero.description} />
      <TestimonialGrid testimonials={slice} currentPage={pageNum} totalPages={totalPages} basePath="/testimonials" />
    </Section>
  );
}
