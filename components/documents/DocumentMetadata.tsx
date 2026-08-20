import "./DocumentMetadata.module.css";

export default function DocumentMetadata({ document }: { document: any }) {
  return (
    <dl className="metadata">
      <div>
        <dt>Classification</dt>
        <dd>{document.classification}</dd>
      </div>

      <div>
        <dt>Date</dt>
        <dd>{document.date}</dd>
      </div>

      <div>
        <dt>Status</dt>
        <dd>{document.status}</dd>
      </div>
    </dl>
  );
}
