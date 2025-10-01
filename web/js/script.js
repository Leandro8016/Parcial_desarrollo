let carrito = [];

function login(event) {
    event.preventDefault();
    const usuario = document.getElementById('usuario').value;
    const clave = document.getElementById('clave').value;
    // Usuario y clave requeridos
    if (usuario === 'usuario' && clave === '111') {
        document.getElementById('login-container').style.display = 'none';
        document.getElementById('tienda').style.display = 'block';
    } else {
        document.getElementById('login-error').style.display = 'block';
    }
    return false;
}

function agregarAlCarrito(nombre, precio) {
    carrito.push({ nombre, precio });
    actualizarCarrito();
}

function actualizarCarrito() {
    const lista = document.getElementById('lista-carrito');
    lista.innerHTML = '';
    let total = 0;
    carrito.forEach((item, idx) => {
        const li = document.createElement('li');
        li.textContent = `${item.nombre} - $${item.precio}`;
        lista.appendChild(li);
        total += item.precio;
    });
    document.getElementById('total').textContent = `Total: $${total}`;
}

function vaciarCarrito() {
    carrito = [];
    actualizarCarrito();
}
