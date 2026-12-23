import { notFound } from "next/navigation";
import { getOutreachBySlug, OUTREACH_STORIES } from "@/data/outreach";
import OutreachReportClient from "@/components/OutreachReportClient";

export function generateStaticParams() {
  return OUTREACH_STORIES.map((story) => ({ slug: story.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const story = getOutreachBySlug(slug);
  if (!story) return { title: "Outreach Report | Quantum Minds Africa" };
  return {
    title: `${story.title} | Quantum Minds Africa Initiative`,
    description: story.excerpt,
  };
}

export default async function OutreachDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const story = getOutreachBySlug(slug);
  if (!story) notFound();

  const otherStories = OUTREACH_STORIES.filter((s) => s.slug !== story.slug);
  return <OutreachReportClient story={story} otherStories={otherStories} />;
}
