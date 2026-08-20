import "DocumentContent.module.css";

export default function DocumentContent({ document }: { document: any }) {
  return (
    <section>
      {document.content.split("\\n").map((paragraph: string) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
    </section>
  );
}
