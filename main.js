const fileInput = document.getElementById('fileInput');
const loadBtn = document.getElementById('loadBtn');
const diagnosticoArea = document.getElementById('diagnosticoArea');

let selectedFiles = [];

fileInput.addEventListener('change', (e) => {
  selectedFiles = Array.from(e.target.files);
  diagnosticoArea.innerHTML = `<p>${selectedFiles.length} arquivo(s) selecionado(s):<br>${selectedFiles.map(f => f.name).join('<br>')}</p>`;
});

loadBtn.addEventListener('click', () => {
  if (selectedFiles.length === 0) {
    diagnosticoArea.innerHTML = "<p>Selecione ao menos um arquivo Parquet.</p>";
    return;
  }
  diagnosticoArea.innerHTML += `<p>Arquivos prontos para o processamento!</p>`;
  // Aqui depois vamos iniciar o DuckDB e as queries
});
