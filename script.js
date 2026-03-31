// script.js
const form = document.getElementById('turnoForm');
const listaTurnos = document.getElementById('listaTurnos');

form.addEventListener('submit', function(e){
    e.preventDefault();

    const nombre = document.getElementById('nombre').value;
    const email = document.getElementById('email').value;
    const fecha = document.getElementById('fecha').value;
    const hora = document.getElementById('hora').value;

    const li = document.createElement('li');
    li.textContent = `${nombre} - ${email} - ${fecha} a las ${hora}`;
    listaTurnos.appendChild(li);

    // Limpiar formulario
    form.reset();
});