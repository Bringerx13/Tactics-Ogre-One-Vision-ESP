(() => {
  const body = document.body;
  const search = document.getElementById('termSearch');
  const filter = document.getElementById('auditFilter');
  const rows = document.getElementById('termRows');
  const summary = document.getElementById('auditSummary');

  if (!search || !filter || !rows || !summary) return;

  let terms = [];

  const escapeHtml = (value) => String(value ?? '').replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[ch]);

  function render() {
    const query = search.value.trim().toLocaleLowerCase('es');
    const state = filter.value;
    const shown = terms.filter((term) => {
      const matchesQuery = [term.en, term.es, term.note, ...(term.variants || [])]
        .join(' ').toLocaleLowerCase('es').includes(query);
      const matchesState = state === 'all' || (state === 'ok' ? term.status === 'ok' : term.status === 'review');
      return matchesQuery && matchesState;
    });

    summary.textContent = shown.length + ' de ' + terms.length + ' términos';
    if (!shown.length) {
      rows.innerHTML = '<tr><td class="empty" colspan="3">No hay términos que coincidan con la búsqueda.</td></tr>';
      return;
    }

    rows.innerHTML = shown.map((term) => {
      const label = term.status === 'ok' ? 'Coherente' : 'Revisar';
      return '<tr>' +
        '<td>' + escapeHtml(term.en) + '</td>' +
        '<td>' + escapeHtml(term.es) + (term.variants?.length ? '<div class="muted-variant">Otras formas según el contexto: ' + escapeHtml(term.variants.join(', ')) + '</div>' : '') + '</td>' +
        '<td><span class="tag ' + (term.status === 'ok' ? 'ok' : 'review') + '">' + label + '</span><div>' + escapeHtml(term.note) + '</div></td>' +
      '</tr>';
    }).join('');
  }

  fetch('./data/terminos.json')
    .then((response) => {
      if (!response.ok) throw new Error('No se pudo cargar el glosario.');
      return response.json();
    })
    .then((data) => {
      terms = data.terms || [];
      render();
    })
    .catch((error) => {
      rows.innerHTML = '<tr><td class="empty" colspan="3">' + escapeHtml(error.message) + '</td></tr>';
      summary.textContent = 'Glosario no disponible';
    });

  search.addEventListener('input', render);
  filter.addEventListener('change', render);
})();