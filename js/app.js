
// Simple client-side routing and mock data for the prototype
const main = document.getElementById('main');

const routes = {
  home: renderHome,
  entradas: renderEntradas,
  ventas: renderVentas,
  perfil: renderPerfil,
  logout: ()=>{ alert('Sesión cerrada (mock)'); renderHome(); }
};

document.querySelectorAll('.nav-btn').forEach(b=>{
  b.addEventListener('click', ()=> {
    const r = b.getAttribute('data-route');
    navigate(r);
  });
});

document.getElementById('btn-login').addEventListener('click', ()=> navigate('login'));

function navigate(route){
  const fn = routes[route] || renderHome;
  fn();
}

function renderHome(){
  main.innerHTML = '';
  const h = document.createElement('h2');
  h.textContent = 'Eventos Principales';
  h.className = 'title';
  main.appendChild(h);

  const grid = document.createElement('div');
  grid.className = 'grid-2';
  for(let i=1;i<=4;i++){
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `<div>Evento ${i}</div><div style="margin-top:8px"><button class="btn" onclick="navigate(\'entradas\')">Ver entradas</button></div>`;
    grid.appendChild(card);
  }
  main.appendChild(grid);
}

function renderEntradas(){
  main.innerHTML = '';
  const h = document.createElement('h3'); h.textContent='Entradas Disponibles'; main.appendChild(h);

  const grid = document.createElement('div'); grid.className='small-grid';
  for(let i=1;i<=9;i++){
    const t = document.createElement('div'); t.className='ticket';
    t.innerHTML = `<div><strong>Entrada ${i}</strong><div class="muted">Tipo: General</div></div>
                   <div style="text-align:right"><div>Stock: ${50 - i*2}</div><button class="btn" onclick="alert('Compra simulada (mock)')">Seleccionar</button></div>`;
    grid.appendChild(t);
  }
  main.appendChild(grid);

  // Entradas compradas
  const h2 = document.createElement('h4'); h2.style.marginTop='20px'; h2.textContent='Entradas Compradas'; main.appendChild(h2);
  const purchased = document.createElement('div'); purchased.innerHTML = `<div class="ticket"><div>Entrada 101 - VIP</div><div><button class="btn" onclick="alert('Usar entrada (mock)')">Usar</button></div></div>`;
  main.appendChild(purchased);
}

function renderVentas(){
  main.innerHTML = '';
  const h = document.createElement('h3'); h.textContent='Venta de la más Popular'; main.appendChild(h);

  const grid = document.createElement('div'); grid.className='small-grid';
  for(let i=1;i<=6;i++){
    const p = document.createElement('div'); p.className='ticket';
    p.innerHTML = `<div><div>Entrada ${i}</div><div class="muted">Precio: $${20+i}</div></div><div><button class="btn" onclick="alert('Comprar (mock)')">Realizar compra</button></div>`;
    grid.appendChild(p);
  }
  main.appendChild(grid);
}

function renderPerfil(){
  main.innerHTML = '';
  const wrapper = document.createElement('div'); wrapper.style.display='flex'; wrapper.style.gap='20px';

  const side = document.createElement('div'); side.className='profile-side';
  side.innerHTML = `<div class="profile-avatar"></div><div style="text-align:center;font-weight:600">Nombre de Usuario</div><div style="margin-top:12px;text-align:center"><button class="btn" onclick="alert('Eliminar cuenta (mock)')" style="background:var(--accent)">Eliminar cuenta</button></div>`;
  wrapper.appendChild(side);

  const form = document.createElement('div'); form.style.flex=1; form.style.background='#fff'; form.style.padding='20px'; form.style.borderRadius='8px';
  form.innerHTML = `<label>Nombre de Usuario</label><input style="width:100%;padding:8px;margin:6px 0;border-radius:6px;border:1px solid #ccc" />
                    <label>Correo</label><input style="width:100%;padding:8px;margin:6px 0;border-radius:6px;border:1px solid #ccc" />
                    <label>Contraseña</label><input style="width:100%;padding:8px;margin:6px 0;border-radius:6px;border:1px solid #ccc" />
                    <div style="margin-top:12px"><button class="btn" onclick="alert('Guardar cambios (mock)')">Realizar cambios</button></div>`;
  wrapper.appendChild(form);

  main.appendChild(wrapper);
}

// initial
renderHome();
