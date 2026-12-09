import { X } from "lucide-react";

export default function TaskFormModal({ editingId, closeForm, saving, handleSubmit, form, handleChange, editableLists }) {
  return (
        <div className="tasks-modal-backdrop">

          <section
            className="tasks-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="tasks-modal-title"
          >

            <div className="tasks-modal-heading">

              <h2 id="tasks-modal-title">
                {editingId !== null
                  ? "Editar tarea"
                  : "Nueva tarea"}
              </h2>

              <button
                type="button"
                onClick={closeForm}
                disabled={saving}
                aria-label="Cerrar formulario"
              >
                <X size={20} />
              </button>

            </div>

            <form onSubmit={handleSubmit}>

              {/* TÍTULO */}
              <label htmlFor="task-title">
                Título
              </label>

              <input
                id="task-title"
                name="title"
                value={form.title}
                onChange={handleChange}
                maxLength={200}
                required
                placeholder="Ej. Diseñar página de inicio"
              />

              {/* DESCRIPCIÓN */}
              <label htmlFor="task-description">
                Descripción
              </label>

              <textarea
                id="task-description"
                name="description"
                value={form.description}
                onChange={handleChange}
                rows={3}
                placeholder="Describe la tarea"
              />

              {/* LISTA */}
              <label htmlFor="task-list">
                Lista
              </label>

              <select
                id="task-list"
                name="list_id"
                value={form.list_id}
                onChange={handleChange}
                disabled={editingId !== null}
                required
              >

                <option value="">
                  Selecciona una lista
                </option>

                {editableLists.map((list) => (

                  <option
                    key={list.id}
                    value={list.id}
                  >
                    {list.name}
                  </option>

                ))}

              </select>

              {/* ESTADO Y PRIORIDAD */}
              <div className="tasks-form-row">

                <div>
                  <label htmlFor="task-status">
                    Estado
                  </label>

                  <select
                    id="task-status"
                    name="status"
                    value={form.status}
                    onChange={handleChange}
                  >
                    <option value="todo">
                      Por hacer
                    </option>

                    <option value="in_progress">
                      En progreso
                    </option>

                    <option value="done">
                      Hecha
                    </option>
                  </select>
                </div>

                <div>
                  <label htmlFor="task-priority">
                    Prioridad
                  </label>

                  <select
                    id="task-priority"
                    name="priority"
                    value={form.priority}
                    onChange={handleChange}
                  >
                    <option value="low">
                      Baja
                    </option>

                    <option value="medium">
                      Media
                    </option>

                    <option value="high">
                      Alta
                    </option>

                    <option value="urgent">
                      Urgente
                    </option>
                  </select>
                </div>

              </div>

              {/* FECHA LÍMITE */}
              <label htmlFor="task-due-date">
                Fecha límite
              </label>

              <input
                id="task-due-date"
                type="date"
                name="due_date"
                value={form.due_date}
                onChange={handleChange}
              />

              {/* BOTONES DEL FORMULARIO */}
              <div className="tasks-form-actions">

                <button
                  type="button"
                  className="tasks-cancel-button"
                  onClick={closeForm}
                  disabled={saving}
                >
                  Cancelar
                </button>

                <button
                  type="submit"
                  className="tasks-primary-button"
                  disabled={saving}
                >
                  {saving
                    ? "Guardando..."
                    : editingId !== null
                      ? "Guardar cambios"
                      : "Crear tarea"}
                </button>

              </div>

            </form>

          </section>

        </div>
  );
}
