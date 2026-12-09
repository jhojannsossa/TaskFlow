import { Pencil, Trash2 } from "lucide-react";
import { statusLabels, priorityLabels } from "../taskConstants.js";

export default function TaskCard({ task, getListName, canEditList, changeStatus, openEdit, handleDelete }) {
  return (
              <article
                className="tasks-card"
                key={task.id}
              >

                <div className="tasks-card-top">

                  <span
                    className={`tasks-status ${task.status}`}
                  >
                    {statusLabels[task.status]}
                  </span>

                  <span
                    className={`tasks-priority ${task.priority}`}
                  >
                    {priorityLabels[task.priority]}
                  </span>

                </div>

                <h3>{task.title}</h3>

                <p className="tasks-description">
                  {task.description || "Sin descripción"}
                </p>

                <div className="tasks-meta">

                  <span>
                    Lista: {getListName(task.list_id)}
                  </span>

                  {task.due_date && (
                    <span>
                      Fecha límite:{" "}
                      {task.due_date.slice(0, 10)}
                    </span>
                  )}

                </div>

                {/* ACCIONES SEGÚN PERMISOS */}
                <div className="tasks-card-footer">

                  <select
                    aria-label={`Estado de ${task.title}`}
                    value={task.status}
                    disabled={!canEditList(task.list_id)}
                    onChange={(event) =>
                      changeStatus(
                        task,
                        event.target.value
                      )
                    }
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

                  {/* Ocultar edición y eliminación al Lector */}
                  {canEditList(task.list_id) && (

                    <div className="tasks-card-actions">

                      <button
                        type="button"
                        title="Editar tarea"
                        aria-label={`Editar ${task.title}`}
                        onClick={() => openEdit(task)}
                      >
                        <Pencil size={17} />
                      </button>

                      <button
                        type="button"
                        title="Eliminar tarea"
                        aria-label={`Eliminar ${task.title}`}
                        onClick={() =>
                          handleDelete(task)
                        }
                      >
                        <Trash2 size={17} />
                      </button>

                    </div>

                  )}

                </div>

              </article>
  );
}
