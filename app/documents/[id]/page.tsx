import type { Metadata } from "next";
import { notFound } from "next/navigation";
import DocumentReader from "@/components/documents/DocumentReader";
import { getRecord } from "@/lib/archive";
import { getRecordMetadata } from "@/lib/record-metadata";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  return getRecordMetadata("document", (await params).id);
}

export default async function Page({params,}: {params: Promise<{id: string;}>;}) {
  const { id } = await params;
  const document = getRecord("document", id);

  if (!document) {notFound();}

  return <main><DocumentReader document={document as any} /></main>;
}
