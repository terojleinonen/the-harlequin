import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getBoard } from "@/lib/boards";
import EvidenceBoard from "@/features/evidence-board/components/EvidenceBoard";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const board = getBoard((await params).id);
  if (!board) return {};
  return {
    title: `${board.title} Investigation`,
    description: board.subtitle,
  };
}

export default async function Page({params,}: {params: Promise<{ id: string }>;}) {
  const { id } = await params;
  const board = getBoard(id);

  if (!board) notFound();

  return <EvidenceBoard board={board} />;
}
