const statements = [
  // Technical Leadership
  { text: "Ensures assessment tools are statistically valid and reliable.", category: "Technical Leadership" },
  { text: "Implements data analysis to improve assessment accuracy.", category: "Technical Leadership" },
  { text: "Maintains up-to-date knowledge of assessment technologies.", category: "Technical Leadership" },
  // Tactical Leadership
  { text: "Coordinates assessment schedules to meet curriculum needs.", category: "Tactical Leadership" },
  { text: "Manages resources to support assessment delivery.", category: "Tactical Leadership" },
  { text: "Adapts assessment plans based on student performance data.", category: "Tactical Leadership" },
  // Ethical Leadership
  { text: "Ensures assessments are fair and unbiased for all students.", category: "Ethical Leadership" },
  { text: "Protects student privacy during assessment processes.", category: "Ethical Leadership" },
  { text: "Advocates for transparency in assessment criteria.", category: "Ethical Leadership" }
];

const feedbackDiv = document.getElementById('feedback');
const statementsDiv = document.getElementById('statements');

function renderStatements() {
  statementsDiv.innerHTML = '';
  statements.forEach((stmt, idx) => {
    if (!stmt.placed) {
      const el = document.createElement('div');
      el.className = 'statement';
      el.draggable = true;
      el.textContent = stmt.text;
      el.dataset.idx = idx;
      el.addEventListener('dragstart', handleDragStart);
      statementsDiv.appendChild(el);
    }
  });
}

function handleDragStart(e) {
  e.dataTransfer.setData('text/plain', e.target.dataset.idx);
}

function handleDrop(e) {
  e.preventDefault();
  const idx = e.dataTransfer.getData('text/plain');
  const stmt = statements[idx];
  const dropzone = e.currentTarget;
  const category = dropzone.parentElement.getAttribute('data-category');

  if (stmt.category === category) {
    stmt.placed = true;
    dropzone.appendChild(document.querySelector(`[data-idx='${idx}']`));
    feedbackDiv.textContent = 'Correct!';
    feedbackDiv.className = 'correct';
    setTimeout(() => {
      feedbackDiv.textContent = '';
      feedbackDiv.className = '';
      renderStatements();
    }, 1000);
  } else {
    feedbackDiv.textContent = 'Incorrect. Try again!';
    feedbackDiv.className = 'incorrect';
    setTimeout(() => {
      feedbackDiv.textContent = '';
      feedbackDiv.className = '';
    }, 1200);
  }
}

function handleDragOver(e) {
  e.preventDefault();
}

// Setup dropzones
['technical-drop', 'tactical-drop', 'ethical-drop'].forEach(id => {
  const dropzone = document.getElementById(id);
  dropzone.addEventListener('dragover', handleDragOver);
  dropzone.addEventListener('drop', handleDrop);
});

renderStatements();
