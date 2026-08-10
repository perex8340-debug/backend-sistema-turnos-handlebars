const socket = io();

socket.on('newService', (service) => {
  const list = document.getElementById('services-list');
  if (!list) return;

  const li = document.createElement('li');
  li.className = 'service-card' + (service.available === false ? ' unavailable' : '');
  li.setAttribute('data-id', service._id);

  const status = service.available === false ? 'No disponible' : 'Disponible';
  const statusClass = service.available === false ? 'no' : 'ok';

  li.innerHTML = `
    <h2>${service.name}</h2>
    <p class="description">${service.description || ''}</p>
    <p class="meta">Categoría: ${service.category || 'General'} · Duración: ${service.duration} min · Precio: $${service.price}</p>
    <span class="badge ${statusClass}">${status}</span>
  `;

  list.appendChild(li);
});
