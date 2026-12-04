// Registros extraídos del archivo Excel de calificaciones
const initialStudents = [
  { matricula: "2632001", nombre: "Sofía Hernández García", grado: "3° B", primero: 7.2, segundo: 9.1, tercero: 7.7 },
  { matricula: "2632002", nombre: "Mateo Rodríguez López", grado: "1° B", primero: 9.2, segundo: 8.9, tercero: 9.7 },
  { matricula: "2632003", nombre: "Valentina Martínez Pérez", grado: "1° A", primero: 8.7, segundo: 6.6, tercero: 7.3 },
  { matricula: "2632004", nombre: "Santiago González Sánchez", grado: "1° B", primero: 8.4, segundo: 6.6, tercero: 7.6 },
  { matricula: "2632005", nombre: "Camila Ramírez Cruz", grado: "3° B", primero: 9.0, segundo: 8.0, tercero: 8.3 },
  { matricula: "2632006", nombre: "Sebastián Flores Gómez", grado: "2° A", primero: 9.4, segundo: 6.5, tercero: 9.4 },
  { matricula: "2632007", nombre: "Valeria Morales Díaz", grado: "3° B", primero: 5.5, segundo: 5.4, tercero: 5.5 },
  { matricula: "2632008", nombre: "Leonardo Reyes Ortiz", grado: "2° A", primero: 7.1, segundo: 7.8, tercero: 8.1 },
  { matricula: "2632009", nombre: "Ximena Gutiérrez Vargas", grado: "2° A", primero: 8.7, segundo: 9.3, tercero: 9.2 },
  { matricula: "2632010", nombre: "Matías Castillo Jiménez", grado: "3° A", primero: 7.2, segundo: 9.7, tercero: 7.2 },
  { matricula: "2632011", nombre: "Regina Torres Mendoza", grado: "2° A", primero: 9.5, segundo: 8.7, tercero: 9.6 },
  { matricula: "2632012", nombre: "Diego Ruiz Romero", grado: "3° A", primero: 7.4, segundo: 6.7, tercero: 9.0 },
  { matricula: "2632013", nombre: "Renata Álvarez Herrera", grado: "2° A", primero: 10.0, segundo: 9.5, tercero: 9.6 },
  { matricula: "2632014", nombre: "Emiliano Mendoza Medina", grado: "2° B", primero: 7.7, segundo: 8.7, tercero: 8.1 },
  { matricula: "2632015", nombre: "Victoria Chávez Aguilar", grado: "2° A", primero: 7.9, segundo: 8.8, tercero: 9.1 },
  { matricula: "2632016", nombre: "Daniel Ortiz Castro", grado: "3° B", primero: 8.9, segundo: 8.6, tercero: 7.5 },
  { matricula: "2632017", nombre: "Natalia Vargas Ramos", grado: "3° B", primero: 7.6, segundo: 8.1, tercero: 7.8 },
  { matricula: "2632018", nombre: "Alejandro Romero Delgado", grado: "3° B", primero: 5.8, segundo: 5.3, tercero: 5.6 },
  { matricula: "2632019", nombre: "María Fernanda Cruz Peña", grado: "1° A", primero: 7.5, segundo: 6.6, tercero: 7.9 },
  { matricula: "2632020", nombre: "Nicolás Jiménez Ríos", grado: "2° A", primero: 7.0, segundo: 9.7, tercero: 8.7 },
  { matricula: "2632021", nombre: "Andrea Silva Navarro", grado: "3° B", primero: 7.8, segundo: 8.8, tercero: 8.2 },
  { matricula: "2632022", nombre: "Gabriel Herrera Soto", grado: "3° B", primero: 8.3, segundo: 7.4, tercero: 7.7 },
  { matricula: "2632023", nombre: "Paula Domínguez Vega", grado: "3° A", primero: 8.5, segundo: 9.1, tercero: 8.3 },
  { matricula: "2632024", nombre: "Carlos Aguilar Campos", grado: "3° A", primero: 8.1, segundo: 7.3, tercero: 10.0 },
  { matricula: "2632025", nombre: "Mariana Medina Guzmán", grado: "3° A", primero: 5.6, segundo: 6.0, tercero: 6.2 },
  { matricula: "2632026", nombre: "Fernando Ríos Salazar", grado: "1° B", primero: 8.8, segundo: 9.3, tercero: 8.3 },
  { matricula: "2632027", nombre: "Fernanda Castro Fuentes", grado: "1° A", primero: 8.0, segundo: 8.6, tercero: 8.4 },
  { matricula: "2632028", nombre: "Javier Navarro Cabrera", grado: "2° A", primero: 9.9, segundo: 9.5, tercero: 7.0 }
];

let students = initialStudents.map((s) => enrichStudent(s));

function enrichStudent(student) {
  const promedio = Number(((student.primero + student.segundo + student.tercero) / 3).toFixed(1));
  const calificacion = promedio >= 6.0 ? "Aprobado" : "Reprobado";
  return { ...student, promedio, calificacion };
}

function getPerformanceLabel(score) {
  if (score >= 9.0) return "Excelente";
  if (score >= 8.0) return "Muy Bien";
  if (score >= 7.0) return "Bien";
  if (score >= 6.0) return "Suficiente";
  return "No Acreditado";
}

// Referencias al DOM
const tableBody = document.getElementById("gradesTableBody");
const emptyState = document.getElementById("emptyState");
const searchInput = document.getElementById("searchInput");
const gradoFilter = document.getElementById("gradoFilter");
const estatusFilter = document.getElementById("estatusFilter");
const sortFilter = document.getElementById("sortFilter");

// KPIs y Pie de Tabla
const kpiTotal = document.getElementById("kpiTotal");
const kpiPromedio = document.getElementById("kpiPromedio");
const kpiAprobados = document.getElementById("kpiAprobados");
const kpiPorcentajeAprob = document.getElementById("kpiPorcentajeAprob");
const kpiReprobados = document.getElementById("kpiReprobados");

const footP1 = document.getElementById("footP1");
const footP2 = document.getElementById("footP2");
const footP3 = document.getElementById("footP3");
const footProm = document.getElementById("footProm");

function getFilteredStudents() {
  const query = searchInput.value.trim().toLowerCase();
  const grado = gradoFilter.value;
  const estatus = estatusFilter.value;
  const sortBy = sortFilter.value;

  let list = students.filter((st) => {
    const matchesSearch =
      st.nombre.toLowerCase().includes(query) ||
      st.matricula.toLowerCase().includes(query);
    const matchesGrado = grado === "TODOS" || st.grado === grado;
    const matchesEstatus = estatus === "TODOS" || st.calificacion === estatus;
    return matchesSearch && matchesGrado && matchesEstatus;
  });

  if (sortBy === "nombre") {
    list.sort((a, b) => a.nombre.localeCompare(b.nombre, "es"));
  } else if (sortBy === "promedio_desc") {
    list.sort((a, b) => b.promedio - a.promedio);
  } else if (sortBy === "promedio_asc") {
    list.sort((a, b) => a.promedio - b.promedio);
  }

  return list;
}

function renderTable() {
  const filtered = getFilteredStudents();
  tableBody.innerHTML = "";

  if (filtered.length === 0) {
    emptyState.classList.remove("hidden");
    updateSummary([]);
    return;
  }

  emptyState.classList.add("hidden");

  filtered.forEach((st) => {
    const tr = document.createElement("tr");
    const isPass = st.calificacion === "Aprobado";
    const avgClass = st.promedio >= 9 ? "avg-high" : st.promedio < 6 ? "avg-fail" : "";

    tr.innerHTML = `
      <td><span class="matricula-code">${st.matricula}</span></td>
      <td><strong>${st.nombre}</strong></td>
      <td class="text-center">${st.grado}</td>
      <td class="text-center">
        <span class="grade-pill ${isPass ? "grade-pill--pass" : "grade-pill--fail"}">
          ${st.calificacion}
        </span>
      </td>
      <td class="text-right">${st.primero.toFixed(1)}</td>
      <td class="text-right">${st.segundo.toFixed(1)}</td>
      <td class="text-right">${st.tercero.toFixed(1)}</td>
      <td class="text-right ${avgClass}">${st.promedio.toFixed(1)}</td>
      <td class="text-center">
        <button type="button" class="btn btn--outline btn--sm">Ver Boleta</button>
      </td>
    `;

    tr.addEventListener("click", () => openBoletaModal(st));
    tableBody.appendChild(tr);
  });

  updateSummary(filtered);
}

function updateSummary(list) {
  const total = list.length;
  kpiTotal.textContent = total;

  if (total === 0) {
    kpiPromedio.textContent = "0.00";
    kpiAprobados.textContent = "0";
    kpiPorcentajeAprob.textContent = "0% de aprobación";
    kpiReprobados.textContent = "0";
    footP1.textContent = "0.00";
    footP2.textContent = "0.00";
    footP3.textContent = "0.00";
    footProm.textContent = "0.00";
    return;
  }

  const sumP1 = list.reduce((acc, s) => acc + s.primero, 0);
  const sumP2 = list.reduce((acc, s) => acc + s.segundo, 0);
  const sumP3 = list.reduce((acc, s) => acc + s.tercero, 0);
  const sumProm = list.reduce((acc, s) => acc + s.promedio, 0);
  const aprobados = list.filter((s) => s.calificacion === "Aprobado").length;
  const reprobados = total - aprobados;
  const pct = Math.round((aprobados / total) * 100);

  kpiPromedio.textContent = (sumProm / total).toFixed(2);
  kpiAprobados.textContent = aprobados;
  kpiPorcentajeAprob.textContent = `${pct}% de aprobación`;
  kpiReprobados.textContent = reprobados;

  footP1.textContent = (sumP1 / total).toFixed(2);
  footP2.textContent = (sumP2 / total).toFixed(2);
  footP3.textContent = (sumP3 / total).toFixed(2);
  footProm.textContent = (sumProm / total).toFixed(2);
}

// Modal Boleta Individual
const boletaModal = document.getElementById("boletaModal");

function openBoletaModal(student) {
  document.getElementById("bNombre").textContent = student.nombre;
  document.getElementById("bMatricula").textContent = student.matricula;
  document.getElementById("bGrado").textContent = student.grado;

  const estatusEl = document.getElementById("bEstatus");
  const isPass = student.calificacion === "Aprobado";
  estatusEl.textContent = student.calificacion;
  estatusEl.className = `grade-pill ${isPass ? "grade-pill--pass" : "grade-pill--fail"}`;

  document.getElementById("bP1").textContent = student.primero.toFixed(1);
  document.getElementById("bP2").textContent = student.segundo.toFixed(1);
  document.getElementById("bP3").textContent = student.tercero.toFixed(1);
  document.getElementById("bProm").textContent = student.promedio.toFixed(1);

  document.getElementById("bDesc1").textContent = getPerformanceLabel(student.primero);
  document.getElementById("bDesc2").textContent = getPerformanceLabel(student.segundo);
  document.getElementById("bDesc3").textContent = getPerformanceLabel(student.tercero);
  document.getElementById("bDescFinal").textContent = getPerformanceLabel(student.promedio);

  // Barras de progreso
  setBar("barP1", "barVal1", student.primero);
  setBar("barP2", "barVal2", student.segundo);
  setBar("barP3", "barVal3", student.tercero);

  document.getElementById("bFolio").textContent = `Folio: CECY-N2-${student.matricula}`;
  boletaModal.classList.remove("hidden");
}

function setBar(barId, valId, score) {
  const bar = document.getElementById(barId);
  const val = document.getElementById(valId);
  bar.style.width = `${Math.min(100, Math.max(0, score * 10))}%`;
  bar.style.backgroundColor = score < 6 ? "#8a1538" : "#006847";
  val.textContent = score.toFixed(1);
}

function closeBoletaModal() {
  boletaModal.classList.add("hidden");
}

document.getElementById("btnCloseBoleta").addEventListener("click", closeBoletaModal);
document.getElementById("btnCloseBoleta2").addEventListener("click", closeBoletaModal);
boletaModal.addEventListener("click", (e) => {
  if (e.target === boletaModal) closeBoletaModal();
});

// Modal Nuevo Registro
const addModal = document.getElementById("addModal");
const addStudentForm = document.getElementById("addStudentForm");

function openAddModal() {
  addModal.classList.remove("hidden");
}

function closeAddModal() {
  addModal.classList.add("hidden");
  addStudentForm.reset();
}

document.getElementById("btnOpenAddModal").addEventListener("click", openAddModal);
document.getElementById("btnCloseAdd").addEventListener("click", closeAddModal);
document.getElementById("btnCancelAdd").addEventListener("click", closeAddModal);
addModal.addEventListener("click", (e) => {
  if (e.target === addModal) closeAddModal();
});

addStudentForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const nombre = document.getElementById("inNombre").value.trim();
  const grado = document.getElementById("inGrado").value;
  const primero = parseFloat(document.getElementById("inP1").value);
  const segundo = parseFloat(document.getElementById("inP2").value);
  const tercero = parseFloat(document.getElementById("inP3").value);

  if (!nombre) return;

  const nextNumber = 2632001 + students.length;
  const newStudent = enrichStudent({
    matricula: String(nextNumber),
    nombre,
    grado,
    primero,
    segundo,
    tercero
  });

  students.unshift(newStudent);
  closeAddModal();
  renderTable();
});

// Exportar a CSV
document.getElementById("btnExportCsv").addEventListener("click", () => {
  const filtered = getFilteredStudents();
  const headers = ["Matricula", "Nombre", "Grado", "Calificacion", "Primero", "Segundo", "Tercero", "Promedio"];
  const rows = filtered.map((s) => [
    s.matricula,
    `"${s.nombre}"`,
    s.grado,
    s.calificacion,
    s.primero.toFixed(1),
    s.segundo.toFixed(1),
    s.tercero.toFixed(1),
    s.promedio.toFixed(1)
  ]);

  const csvContent = "\uFEFF" + [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "calificaciones_cecytem_neza2.csv";
  a.click();
  URL.revokeObjectURL(url);
});

// Eventos de filtros
searchInput.addEventListener("input", renderTable);
gradoFilter.addEventListener("change", renderTable);
estatusFilter.addEventListener("change", renderTable);
sortFilter.addEventListener("change", renderTable);

// Inicializar tabla
renderTable();