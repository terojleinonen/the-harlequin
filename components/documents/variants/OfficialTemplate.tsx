import styles from "./OfficialTemplate.module.css";

export default function OfficialTemplate({ document }: { document: any }) {
  return (
    <section className={styles.report}>
      <h2>OFFICIAL INCIDENT REPORT</h2>

      <table>
        <tbody>
          <tr>
            <td>Date</td>
            <td>{document.date}</td>
          </tr>

          <tr>
            <td>Status</td>
            <td>{document.status}</td>
          </tr>

          <tr>
            <td>Classification</td>
            <td>{document.classification}</td>
          </tr>
        </tbody>
      </table>

      <div className={styles.content}>{document.content}</div>
    </section>
  );
}
