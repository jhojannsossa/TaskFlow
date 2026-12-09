import { X, RefreshCw } from "lucide-react";

export default function TaskFilters({ filter, setFilter, dueDateFilter, setDueDateFilter, loadData, loading }) {
  return (
        <div className="tasks-toolbar">
          <h2>Listado de tareas</h2>

          <div className="tasks-toolbar-actions">

            <select
              aria-label="Filtrar tareas por estado"
              value={filter}
              onChange={(event) =>
                setFilter(event.target.value)
              }
            >
              <option value="all">
                Todos los estados
              </option>

              <option value="todo">
                Por hacer
              </option>

              <option value="in_progress">
                En progreso
              </option>

              <option value="done">
                Hechas
              </option>
            </select>

            <input
            type="date"
            aria-label="Filtrar tareas por fecha límite"
            value={dueDateFilter}
            onChange={(event) =>
                setDueDateFilter(event.target.value)
            }
            />

            {dueDateFilter && (
            <button
                type="button"
                onClick={() => setDueDateFilter("")}
                title="Limpiar filtro de fecha"
            >
                <X size={17} />
                Limpiar fecha
            </button>
            )}

            <button
              type="button"
              onClick={loadData}
              disabled={loading}
              className="tasks-refresh"
            >
              <RefreshCw size={17} />
              Actualizar
            </button>

          </div>
        </div>
  );
}
