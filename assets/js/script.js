// Array inicial con 3 tareas
let tareas = [
  { id: 1, descripcion: "Estudiar JavaScript", completada: false },
  { id: 2, descripcion: "Hacer ejercicio", completada: true },
  { id: 3, descripcion: "Leer un libro", completada: false },
];

// Referencias al DOM
const listaTareas = document.getElementById("listaTareas");
const total = document.getElementById("total");
const realizadas = document.getElementById("realizadas");
const inputTarea = document.getElementById("nuevaTarea");
const btnAgregar = document.getElementById("btnAgregar");

// Renderizar la lista de tareas
function renderTareas() {
  listaTareas.innerHTML = "";

  tareas.forEach((tarea) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <span class="${tarea.completada ? "realizada" : ""}">${tarea.descripcion}</span>
      <div>
        <button onclick="toggleCompletada(${tarea.id})">✔️</button>
        <button onclick="borrarTarea(${tarea.id})">🗑️</button>
      </div>
    `;
    listaTareas.appendChild(li);
  });

  actualizarResumen();
}

// Agregar una nueva tarea
btnAgregar.addEventListener("click", () => {
  const texto = inputTarea.value.trim();
  if (texto === "") return alert("Por favor, escribe una tarea.");

  const nuevaTarea = {
    id: Date.now(),
    descripcion: texto,
    completada: false,
  };

  tareas.push(nuevaTarea);
  inputTarea.value = "";
  renderTareas();
});

// Eliminar tarea
function borrarTarea(id) {
  tareas = tareas.filter((t) => t.id !== id);
  renderTareas();
}

// Marcar como completada o no
function toggleCompletada(id) {
  const tarea = tareas.find((t) => t.id === id);
  tarea.completada = !tarea.completada;
  renderTareas();
}

// Actualizar resumen
function actualizarResumen() {
  total.textContent = tareas.length;
  realizadas.textContent = tareas.filter((t) => t.completada).length;
}

// Render inicial
renderTareas();
