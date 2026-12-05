(() => {
  const $ = (selector) => document.querySelector(selector);
  const list = $('#itemList');
  const search = $('#catalogSearch');
  const category = $('#categorySelect');
  const sort = $('#sortSelect');
  const detail = $('#itemDetail');
  const resultCount = $('#resultCount');
  const tabs = [...document.querySelectorAll('[data-kind]')];
  const labels = {
    price:'Precio',lvlreq:'Nivel requerido',atk:'ATQ',def:'DEF',hp:'PS',mp:'PM',str:'FUE',vit:'VIT',dex:'DES',
    agi:'AGI',avd:'EVA',int:'INT',mnd:'MND',res:'RES',lck:'SUE',wght:'Peso',rtcost:'Coste TE',
    dmgtamt:'Daño base',resphys:'Resistencia física',unique:'Objeto único',alch:'Alquimia',craftbk:'Receta'
  };
  const kindTitles={armas:'Armas',armaduras:'Armaduras',objetos:'Objetos'};
  let allItems=[];
  let kind=new URLSearchParams(location.search).get('tipo') || 'armas';
  let selectedId=null;

  const escapeHtml=(value)=>String(value??'').replace(/[&<>"']/g,(ch)=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const number=(value)=>Number.isFinite(Number(value))?Number(value).toLocaleString('es-ES'):'—';
  const shownName=(item)=>item.name_es||item.name;

  function statsForCard(item){
    const keys=item.kind==='armas'?['atk','wght','rtcost','price']:item.kind==='armaduras'?['def','wght','rtcost','price']:['price','alch'];
    return keys.filter(k=>item[k]!==undefined && item[k]!==null && item[k]!==0).slice(0,4)
      .map(k=>'<span>'+escapeHtml(labels[k]||k.toUpperCase())+': '+escapeHtml(number(item[k]))+'</span>').join('');
  }

  function updateCounts(){
    const counts={armas:0,armaduras:0,objetos:0};
    allItems.forEach(item=>counts[item.kind]++);
    $('#count-weapons').textContent=counts.armas;
    $('#count-armor').textContent=counts.armaduras;
    $('#count-sundries').textContent=counts.objetos;
  }

  function setKind(next){
    if(!['armas','armaduras','objetos'].includes(next))next='armas';
    kind=next;selectedId=null;
    tabs.forEach(tab=>tab.classList.toggle('active',tab.dataset.kind===kind));
    const url=new URL(location.href);url.searchParams.set('tipo',kind);history.replaceState({},'',url);
    search.value='';
    fillCategories();
    render();
    renderDetail(null);
  }

  function fillCategories(){
    const options=[...new Set(allItems.filter(item=>item.kind===kind).map(item=>item.type_label||'Otros'))].sort((a,b)=>a.localeCompare(b,'es'));
    category.innerHTML='<option value="all">Todas las categorías</option>'+options.map(value=>'<option value="'+escapeHtml(value)+'">'+escapeHtml(value)+'</option>').join('');
  }

  function filteredItems(){
    const q=search.value.trim().toLocaleLowerCase('es');
    const selectedCategory=category.value;
    const filtered=allItems.filter(item=>{
      if(item.kind!==kind)return false;
      if(selectedCategory!=='all'&&(item.type_label||'Otros')!==selectedCategory)return false;
      const haystack=[item.name,item.name_es,item.csv_name,item.type_label,item.subtype_label].join(' ').toLocaleLowerCase('es');
      return !q||haystack.includes(q);
    });
    const mode=sort.value;
    filtered.sort((a,b)=>{
      if(mode==='price')return (a.price??Infinity)-(b.price??Infinity)||shownName(a).localeCompare(shownName(b),'es');
      if(mode==='level')return (a.lvlreq??Infinity)-(b.lvlreq??Infinity)||shownName(a).localeCompare(shownName(b),'es');
      return shownName(a).localeCompare(shownName(b),'es');
    });
    return filtered;
  }

  function render(){
    const filtered=filteredItems();
    resultCount.textContent=filtered.length+' de '+allItems.filter(item=>item.kind===kind).length+' '+kindTitles[kind].toLocaleLowerCase('es');
    if(!filtered.length){
      list.innerHTML='<div class="no-results">No hay resultados para esos filtros.</div>';
      return;
    }
    list.innerHTML=filtered.map(item=>{
      const status=item.translation_status==='propuesta'?'proposal':'verified';
      const statusText=status==='proposal'?'Propuesta':(item.csv_name?'CSV · variante':'CSV');
      return '<button type="button" class="item-card '+(item.id===selectedId?'selected':'')+'" data-id="'+item.id+'">'+
        '<div class="item-card-top"><span class="item-category">'+escapeHtml(item.type_label||'Otros')+'</span><span class="item-status '+status+'">'+statusText+'</span></div>'+
        '<strong>'+escapeHtml(shownName(item))+'</strong>'+
        '<div class="item-original">'+escapeHtml(item.name)+'</div>'+
        '<div class="item-mini-stats">'+statsForCard(item)+'</div>'+
      '</button>';
    }).join('');
    if(selectedId!==null&&!filtered.some(item=>item.id===selectedId)){
      selectedId=null;renderDetail(null);
    }
  }

  function statCell(key,value){
    if(value===undefined||value===null||value===0)return '';
    return '<div class="detail-stat"><span>'+escapeHtml(labels[key]||key.toUpperCase())+'</span><strong>'+escapeHtml(number(value))+'</strong></div>';
  }

  function renderDetail(item){
    if(!item){
      detail.innerHTML='<div class="detail-empty"><span>⚔</span><h2>Selecciona un objeto</h2><p>Elige una entrada del catálogo para consultar sus estadísticas y detalles.</p></div>';
      return;
    }
    const proposal=item.translation_status==='propuesta';
    let keys=item.kind==='armas'?['atk','def','dmgtamt','wght','rtcost','lvlreq','price','hp','mp','str','vit','dex','agi','avd','int','mnd','res','lck','obstdmg']:
      item.kind==='armaduras'?['def','atk','hp','mp','str','vit','dex','agi','avd','int','mnd','res','lck','wght','rtcost','lvlreq','price','resphys','obstdmg']:
      ['price','lvlreq','alch','unique','craftbk','ing1','ing2','ing3','ing4'];
    const values=keys.map(k=>statCell(k,item[k])).filter(Boolean).join('');
    const sub=item.subtype_label?'<div class="detail-original">Tipo de armadura: '+escapeHtml(item.subtype_label)+'</div>':'';
    const status=proposal?
      '<div class="detail-audit proposal"><strong>Propuesta manual.</strong> No se ha localizado una entrada equivalente en el CSV; queda identificada para revisión.</div>':
      item.csv_name?
      '<div class="detail-audit"><strong>Entrada localizada en battle_text.xlc.</strong> El catálogo usa «'+escapeHtml(item.name)+'»; el CSV la registra como «'+escapeHtml(item.csv_name)+'» y la traduce como «'+escapeHtml(item.name_es)+'». '+escapeHtml(item.translation_note||'')+'</div>':
      '<div class="detail-audit"><strong>Coincidencia con el CSV.</strong> El nombre español coincide con una entrada de battle_text.xlc.</div>';
    detail.innerHTML='<div class="detail-topline"><span class="item-category">'+escapeHtml(item.type_label||kindTitles[kind])+'</span><span class="detail-id">ID '+escapeHtml(item.id)+'</span></div>'+
      '<h2>'+escapeHtml(shownName(item))+'</h2><div class="detail-original">'+escapeHtml(item.name)+'</div>'+sub+status+
      '<div class="detail-stats">'+values+'</div>'+
      '<p class="detail-note">Datos de One Vision v1.11d. Las abreviaturas de esta interfaz siguen el glosario español del proyecto. Las entradas no aplicables o con valor cero se omiten para facilitar la lectura.</p>';
  }

  list.addEventListener('click',event=>{
    const button=event.target.closest('[data-id]');
    if(!button)return;
    selectedId=Number(button.dataset.id);
    const item=allItems.find(entry=>entry.kind===kind&&entry.id===selectedId);
    render();renderDetail(item);
  });
  tabs.forEach(tab=>tab.addEventListener('click',()=>setKind(tab.dataset.kind)));
  search.addEventListener('input',render);
  category.addEventListener('change',render);
  sort.addEventListener('change',render);

  fetch('./data/equipo.json').then(response=>{
    if(!response.ok)throw new Error('No se pudo cargar el catálogo.');
    return response.json();
  }).then(data=>{
    allItems=data.items||[];
    updateCounts();
    setKind(kind);
  }).catch(error=>{
    list.innerHTML='<div class="no-results">'+escapeHtml(error.message)+'</div>';
    resultCount.textContent='Catálogo no disponible';
  });
})();