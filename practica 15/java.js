const campoTarea = document.querySelector("#campo-tarea");
const botonAgregar = document.querySelector("#boton-agregar");
const aviso = document.querySelector("#aviso");
const listaTareas = document.querySelector("#lista-tareas");

function agregarPendiente() {
  const texto = campoTarea.value.trim();

  if (texto === "") {
    aviso.textContent = "Escribe una actividad antes de presionar agregar.";
    campoTarea.focus();
    return;
  }

  aviso.textContent = "";

  const nuevaTarea = document.createElement("li");
  nuevaTarea.textContent = texto;
  nuevaTarea.classList.add("tarea-item");

  listaTareas.append(nuevaTarea);

  campoTarea.value = "";
  campoTarea.focus();
}

botonAgregar.addEventListener("click", agregarPendiente);

campoTarea.addEventListener("keydown", (evento) => {
  if (evento.key === "Enter") {
    agregarPendiente();
  }
});