import { ClipboardList } from "lucide-react";

export default function TaskSummary({ counts }) {
  return (
      <section className="tasks-summary">

        <article>
          <ClipboardList size={22} />
          <span>Por hacer</span>
          <strong>{counts.todo}</strong>
        </article>

        <article>
          <ClipboardList size={22} />
          <span>En progreso</span>
          <strong>{counts.in_progress}</strong>
        </article>

        <article>
          <ClipboardList size={22} />
          <span>Hechas</span>
          <strong>{counts.done}</strong>
        </article>

      </section>
  );
}
