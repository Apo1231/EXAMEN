(function(){
  const form = document.getElementById('taskForm');
  const titleInput = document.getElementById('title');
  const dueDateInput = document.getElementById('dueDate');
  const prioritySelect = document.getElementById('priority');
  const tasksContainer = document.getElementById('tasks');
  const messageEl = document.getElementById('message');
  const KEY = 'tareas_guardadas';

  function hoy(d=new Date()){
    const y=d.getFullYear(), m=String(d.getMonth()+1).padStart(2,'0'), dd=String(d.getDate()).padStart(2,'0');
    return `${y}-${m}-${dd}`;
  }

  dueDateInput.setAttribute('min', hoy());

  function guardar(lista){ localStorage.setItem(KEY, JSON.stringify(lista)); }
  function cargar(){ try{const r=localStorage.getItem(KEY); return r?JSON.parse(r):[] }catch(e){return[]} }

  function mostrar(mensaje, t=2000){ messageEl.textContent=mensaje; messageEl.hidden=false; setTimeout(()=>{messageEl.hidden=true; messageEl.textContent=''}, t) }

  let tareas = cargar();

  function mostrarTareas(){
    tasksContainer.innerHTML='';
    if(tareas.length===0){
      const p=document.createElement('p');
      p.className='small';
      p.textContent='No hay tareas';
      tasksContainer.appendChild(p);
      return;
    }
    tareas.forEach(t=>{
        
      const a=document.createElement('div');
      a.className='task'+(t.completada?' completed':'');
      const izquierda=document.createElement('div');
      izquierda.style.display='flex';
      izquierda.style.gap='10px';
      izquierda.style.alignItems='center';
      const btn=document.createElement('button');
      btn.type='button';
      btn.textContent=t.completada?'✓':'';
      btn.style.width='26px';
      btn.style.height='26px';
      btn.addEventListener('click',()=>{ cambiarEstado(t.id) });
      const meta=document.createElement('div');
      const titulo=document.createElement('div');
      titulo.className='title';
      titulo.textContent=t.titulo;
      const pequeño=document.createElement('div');
      pequeño.className='small';
      pequeño.textContent=`Vence: ${t.fecha} • ${t.prioridad}`;
      meta.appendChild(titulo);
      meta.appendChild(pequeño);
      izquierda.appendChild(btn);
      izquierda.appendChild(meta);
      const derecha=document.createElement('div');
      derecha.style.display='flex';
      derecha.style.gap='8px';
      derecha.style.alignItems='center';
      const etiqueta=document.createElement('div');
      etiqueta.className='badge '+(t.prioridad==='alta'?'high':(t.prioridad==='media'?'med':'low'));
      etiqueta.textContent=t.prioridad.toUpperCase();
      const borrar=document.createElement('button');
      borrar.type='button';
      borrar.textContent='🗑';
      borrar.addEventListener('click',()=>{ eliminar(t.id) });
      derecha.appendChild(etiqueta);
      derecha.appendChild(borrar);
      a.appendChild(izquierda);
      a.appendChild(derecha);
      tasksContainer.appendChild(a);
    })
  }

  function agregar(titulo,fecha,prioridad){
    tareas.unshift({id:Date.now().toString(),titulo,fecha,prioridad,completada:false});
    guardar(tareas);
    mostrarTareas();
    mostrar('Tarea agregada correctamente');
  }

  function cambiarEstado(id){
    tareas = tareas.map(t=> t.id===id?Object.assign({},t,{completada:!t.completada}):t );
    guardar(tareas);
    mostrarTareas();
  }

  function eliminar(id){
    tareas = tareas.filter(t=> t.id!==id);
    guardar(tareas);
    mostrarTareas();
    mostrar('Tarea eliminada');
  }

  form.addEventListener('submit', function(e){
    e.preventDefault();
    if(!form.checkValidity()){ form.reportValidity(); return }
    const titulo = titleInput.value.trim();
    const fecha = dueDateInput.value;
    const prioridad = prioritySelect.value;
    if(fecha < dueDateInput.min){ mostrar('Fecha no válida'); return }
    agregar(titulo,fecha,prioridad);
    form.reset();
    dueDateInput.setAttribute('min', hoy());
    titleInput.focus();
  });

  form.addEventListener('reset', function(){
    setTimeout(()=>{ mostrar('Formulario limpiado') },10);
    dueDateInput.setAttribute('min', hoy());
  });

  mostrarTareas();
})();
