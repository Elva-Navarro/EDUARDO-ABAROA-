// script.js
document.addEventListener('DOMContentLoaded', () => {
  const overlayColegio = document.getElementById('overlayColegio');
  const overlayActiv = document.getElementById('overlayActividades');
  const btnNuestro = document.getElementById('btnNuestro');
  const btnActividades = document.getElementById('btnActividades');
  const btnCalendario = document.getElementById('btnCalendario');
  const btnCharlas = document.getElementById('btnCharlas');

  function openOverlay(el){ el.setAttribute('aria-hidden','false'); document.body.style.overflow='hidden' }
  function closeOverlay(el){ el.setAttribute('aria-hidden','true'); document.body.style.overflow='' }

  btnNuestro?.addEventListener('click', ()=> openOverlay(overlayColegio));
  btnActividades?.addEventListener('click', ()=> openOverlay(overlayActiv));
  btnCalendario?.addEventListener('click', ()=> window.location.href='calendario.html');
  btnCharlas?.addEventListener('click', ()=> {
    alert('Aquí puedes agregar información de charlas, talleres y capacitaciones. Edita el contenido en el HTML.');
  });

  // cerrar botones
  document.querySelectorAll('.close-overlay').forEach(btn=>{
    btn.addEventListener('click', e=>{
      const id = e.currentTarget.dataset.close;
      const el = document.getElementById(id);
      if(el) closeOverlay(el);
    })
  });

  // cerrar overlay clicando fuera del panel
  document.querySelectorAll('.overlay').forEach(o=>{
    o.addEventListener('click', (e)=>{
      if(e.target === o){ closeOverlay(o) }
    })
  });

  // scroll suave para enlaces con clase scroll-to
  document.querySelectorAll('.scroll-to').forEach(a=>{
    a.addEventListener('click', (e)=>{
      e.preventDefault();
      const target = document.querySelector(a.getAttribute('href'));
      if(target) target.scrollIntoView({behavior:'smooth'});
    })
  });

  // acordeón
  document.querySelectorAll('.acc-toggle').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const panel = btn.nextElementSibling;
      const open = panel.style.maxHeight && panel.style.maxHeight !== '0px';
      // cerramos todos
      document.querySelectorAll('.acc-panel').forEach(p => p.style.maxHeight = null);
      if(!open){
        panel.style.maxHeight = panel.scrollHeight + 'px';
      } else {
        panel.style.maxHeight = null;
      }
    })
  });

  // mostrar/ocultar menu top en móvil
  document.getElementById('menuToggle')?.addEventListener('click', ()=>{
    const mc = document.querySelector('.menu-content');
    if(mc) mc.style.display = mc.style.display === 'block' ? 'none' : 'block';
  });

  // búsqueda simple en overlays (filtra items de la overlay-list)
  document.getElementById('searchColegio')?.addEventListener('input', e=>{
    const q = e.target.value.toLowerCase();
    document.querySelectorAll('#overlayColegio .overlay-list li').forEach(li=>{
      li.style.display = li.textContent.toLowerCase().includes(q) ? '' : 'none';
    })
  });
  document.getElementById('searchActiv')?.addEventListener('input', e=>{
    const q = e.target.value.toLowerCase();
    document.querySelectorAll('#overlayActividades .overlay-list li').forEach(li=>{
      li.style.display = li.textContent.toLowerCase().includes(q) ? '' : 'none';
    })
  });
});
