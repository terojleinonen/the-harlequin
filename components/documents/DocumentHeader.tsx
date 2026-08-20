import styles from "./DocumentHeader.module.css";

type Props = {
  document: {
    author?: string;
    title: string;
  };
};

export default function DocumentHeader({ document }: Props) {
  return (
    <header className={styles.header}>
      {document.author && (
        <div className={styles.agency}>{document.author}</div>
      )}

      <h1 className={styles.title}>{document.title}</h1>
    </header>
  );
}
