const SESION_ID = "101";
let modo = "vuln";

const BASE_DATOS = {
  "101": { nombre: "Griz", materia: "Ingeniería de Software", nota: "18.5", periodo: "2026-1" },
  "102": { nombre: "Estudiante B", materia: "Ciberseguridad", nota: "16.0", periodo: "2026-1" },
  "103": { nombre: "Estudiante C", materia: "Bases de Datos", nota: "19.2", periodo: "2026-1" }
};

function setMode(m) {
  modo = m;
  document.getElementById('btnVuln').classList.toggle('active', m === 'vuln');
  document.getElementById('btnSafe').classList.toggle('active', m === 'safe');
  document.getElementById('demoOutput').className = 'demo-output-body';
  document.getElementById('demoOutput').textContent = 'Esperando solicitud…';
}

function enviarPeticion() {
  const id = document.getElementById('idInput').value.trim();
  const out = document.getElementById('demoOutput');
  const registro = BASE_DATOS[id];
  if (!registro) {
    out.className = 'demo-output-body err';
    out.textContent = '404 — No existe ningún estudiante con ese id.';
    return;
  }
  if (modo === 'vuln') {
    out.className = 'demo-output-body ok';
    out.innerHTML = `<table>
      <tr><td>Estado</td><td>200 OK</td></tr>
      <tr><td>Estudiante</td><td>${registro.nombre} (id ${id})</td></tr>
      <tr><td>Materia</td><td>${registro.materia}</td></tr>
      <tr><td>Nota</td><td>${registro.nota}</td></tr>
    </table>
    ${id !== SESION_ID ? '<p style="margin-top:0.6rem;color:#b13b4b;font-weight:600;">⚠ IDOR: la API entregó datos de otro estudiante sin verificar autorización.</p>' : ''}`;
  } else {
    if (id !== SESION_ID) {
      out.className = 'demo-output-body err';
      out.textContent = '403 Forbidden — Solo podés consultar tus propias calificaciones.';
    } else {
      out.className = 'demo-output-body ok';
      out.innerHTML = `<table>
        <tr><td>Estado</td><td>200 OK</td></tr>
        <tr><td>Estudiante</td><td>${registro.nombre} (id ${id})</td></tr>
        <tr><td>Materia</td><td>${registro.materia}</td></tr>
        <tr><td>Nota</td><td>${registro.nota}</td></tr>
      </table>
      <p style="margin-top:0.6rem;color:#1c6f4b;font-weight:600;">✓ Acceso autorizado: id de la sesión coincide con el id solicitado.</p>`;
    }
  }
}

// ── Crucigrama (layout según diseño final) ──
function fila(len, letras) {
  const row = new Array(len).fill(null);
  for (const i in letras) row[i] = letras[i];
  return row;
}

const CW_COLS = 23;

const CW_SOLUTION = [
  fila(CW_COLS, {}),                                    // 0  padding
  fila(CW_COLS, { 4: 'S' }),                             // 1
  fila(CW_COLS, { 4: 'O' }),                             // 2
  fila(CW_COLS, { 4: 'N' }),                             // 3
  fila(CW_COLS, { 4: 'A' }),                             // 4
  fila(CW_COLS, { 0:'A',1:'U',2:'T',3:'O',4:'R',5:'I',
                  6:'Z',7:'A',8:'C',9:'I',10:'O',11:'N' }), // 5  AUTORIZACION
  fila(CW_COLS, { 4:'Q', 10:'W', 15:'I' }),               // 6
  fila(CW_COLS, { 4:'U', 10:'A', 15:'D' }),               // 7
  fila(CW_COLS, { 4:'B', 10:'S', 15:'O', 21:'Z' }),       // 8
  fila(CW_COLS, { 4:'E', 10:'P',11:'A',12:'T',13:'H',
                  14:'T',15:'R',16:'A',17:'V',18:'E',
                  19:'R',20:'S',21:'A',22:'L' }),         // 9  PATHTRAVERSAL
  fila(CW_COLS, { 11:'P', 21:'P' }),                      // 10
  fila(CW_COLS, { 5:'B',6:'U',7:'R',8:'P',9:'S',10:'U',
                  11:'I',12:'T',13:'E' }),                // 11 BURPSUITE
  fila(CW_COLS, {})                                       // 12 padding
];

const CW_ROWS = CW_SOLUTION.length;

const CW_NUMBERS = {
  '1,4': 1,    // SONARQUBE (vertical)
  '5,0': 2,    // AUTORIZACION (horizontal)
  '5,10': 3,   // OWASP (vertical)
  '6,15': 4,   // IDOR (vertical)
  '8,21': 5,   // ZAP (vertical)
  '9,10': 6,   // PATHTRAVERSAL (horizontal)
  '9,11': 7,   // API (vertical)
  '11,5': 8    // BURPSUITE (horizontal)
};

const ACROSS_WORDS = [
  { cells: [[5,0],[5,1],[5,2],[5,3],[5,4],[5,5],[5,6],[5,7],[5,8],[5,9],[5,10],[5,11]] },       // 2 AUTORIZACION
  { cells: [[9,10],[9,11],[9,12],[9,13],[9,14],[9,15],[9,16],[9,17],[9,18],[9,19],[9,20],[9,21],[9,22]] }, // 6 PATHTRAVERSAL
  { cells: [[11,5],[11,6],[11,7],[11,8],[11,9],[11,10],[11,11],[11,12],[11,13]] }               // 8 BURPSUITE
];

const DOWN_WORDS = [
  { cells: [[1,4],[2,4],[3,4],[4,4],[5,4],[6,4],[7,4],[8,4],[9,4]] },   // 1 SONARQUBE
  { cells: [[5,10],[6,10],[7,10],[8,10],[9,10]] },                     // 3 OWASP
  { cells: [[6,15],[7,15],[8,15],[9,15]] },                            // 4 IDOR
  { cells: [[8,21],[9,21],[10,21]] },                                  // 5 ZAP
  { cells: [[9,11],[10,11],[11,11]] }                                  // 7 API
];

const acrossLookup = {};
ACROSS_WORDS.forEach(word => {
  word.cells.forEach(([r, c], i) => {
    acrossLookup[r + ',' + c] = { cells: word.cells, index: i };
  });
});
const downLookup = {};
DOWN_WORDS.forEach(word => {
  word.cells.forEach(([r, c], i) => {
    downLookup[r + ',' + c] = { cells: word.cells, index: i };
  });
});

function focusCell(r, c) {
  const el = document.getElementById('cw_' + r + '_' + c);
  if (el) { el.focus(); el.select && el.select(); }
}

function avanzarDesde(r, c) {
  const key = r + ',' + c;
  const a = acrossLookup[key];
  if (a && a.index < a.cells.length - 1) {
    const [nr, nc] = a.cells[a.index + 1];
    focusCell(nr, nc);
    return;
  }
  const d = downLookup[key];
  if (d && d.index < d.cells.length - 1) {
    const [nr, nc] = d.cells[d.index + 1];
    focusCell(nr, nc);
  }
}

function retrocederDesde(r, c) {
  const key = r + ',' + c;
  const a = acrossLookup[key];
  if (a && a.index > 0) {
    const [pr, pc] = a.cells[a.index - 1];
    focusCell(pr, pc);
    return;
  }
  const d = downLookup[key];
  if (d && d.index > 0) {
    const [pr, pc] = d.cells[d.index - 1];
    focusCell(pr, pc);
  }
}

function construirCrucigrama() {
  const grid = document.getElementById('cwGrid');
  grid.style.gridTemplateColumns = `repeat(${CW_COLS}, var(--cw-cell-size, 2rem))`;
  for (let r = 0; r < CW_ROWS; r++) {
    for (let c = 0; c < CW_COLS; c++) {
      const letra = CW_SOLUTION[r][c];
      const cell = document.createElement('div');
      if (letra === null) {
        cell.className = 'cw-cell blocked';
      } else {
        cell.className = 'cw-cell';
        const key = r + ',' + c;
        if (CW_NUMBERS[key]) {
          const num = document.createElement('span');
          num.className = 'cw-num';
          num.textContent = CW_NUMBERS[key];
          cell.appendChild(num);
        }
        const input = document.createElement('input');
        input.maxLength = 1;
        input.id = 'cw_' + r + '_' + c;
        input.autocomplete = 'off';
        input.addEventListener('input', function () {
          this.value = this.value.toUpperCase().replace(/[^A-ZÑ]/g, '');
          this.classList.remove('correct', 'incorrect');
          if (this.value) avanzarDesde(r, c);
        });
        input.addEventListener('keydown', function (e) {
          if (e.key === 'Backspace' && this.value === '') {
            e.preventDefault();
            retrocederDesde(r, c);
          }
        });
        cell.appendChild(input);
      }
      grid.appendChild(cell);
    }
  }
}

function verificarCrucigrama() {
  let correctas = 0, totales = 0;
  for (let r = 0; r < CW_ROWS; r++) {
    for (let c = 0; c < CW_COLS; c++) {
      const letra = CW_SOLUTION[r][c];
      if (letra === null) continue;
      totales++;
      const input = document.getElementById('cw_' + r + '_' + c);
      if (input.value.trim().toUpperCase() === letra) {
        input.classList.add('correct');
        input.classList.remove('incorrect');
        correctas++;
      } else {
        input.classList.add('incorrect');
        input.classList.remove('correct');
      }
    }
  }
  const result = document.getElementById('cwResult');
  if (correctas === totales) {
    result.textContent = '✓ ¡Completo! ' + correctas + '/' + totales + ' letras correctas.';
    result.style.color = '#1c6f4b';
  } else {
    result.textContent = correctas + '/' + totales + ' letras correctas. Seguí intentando.';
    result.style.color = '#b13b4b';
  }
}

construirCrucigrama();