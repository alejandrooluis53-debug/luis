// ===============================
// SCRIPT PRINCIPAL - GALERÍA PROFESIONAL DE AUTOS DE LUJO
// ===============================

let currentCar = '';
let carrosDatabase = {
    'Ferrari 488 Spider': {
        precio: 330000,
        imagen: 'https://s1.cdn.autoevolution.com/images/gallery/FERRARI-488-Spider-5480_20.jpg',
        motor: 'V8 Twin-Turbo',
        potencia: '670 HP',
        velocidad: '330 km/h',
        aceleracion: '3.0s'
    },
    'Porsche Panamera': {
        precio: 95000,
        imagen: 'https://cdn.motor1.com/images/mgl/rKEwG9/s1/2025-porsche-panamera-turbo-s-e-hybrid-review.jpg',
        motor: 'V6 Turbo',
        potencia: '440 HP',
        velocidad: '295 km/h',
        aceleracion: '4.1s'
    },
    'Rimac Nevera': {
        precio: 55000,
        imagen: 'https://www.cnet.com/a/img/resize/38c8e04e2dcbbc501911e0fc50927b3d56f42490/hub/2022/10/19/b72dadd6-cd59-4807-a029-faf2695a0645/rimac-nevera-ev-hypercar-ogi-1.jpg?auto=webp&fit=crop&height=675&width=1200',
        motor: 'Eléctrico',
        potencia: '1914 HP',
        velocidad: '352 km/h',
        aceleracion: '1.85s'
    },
    'Lamborghini Uracan': {
        precio: 250000,
        imagen: 'https://www.mvpmiami.com/wp-content/uploads/2019/01/504EDF2D-AB58-485D-B714-F9E89A9152BF.jpeg',
        motor: 'V10 5.2L',
        potencia: '640 HP',
        velocidad: '325 km/h',
        aceleracion: '2.9s'
    },
    'Porsche 911 GT3 RS': {
        precio: 200000,
        imagen: 'https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a',
        motor: 'Boxer 4.0L',
        potencia: '520 HP',
        velocidad: '310 km/h',
        aceleracion: '3.2s'
    },
    'Ferrari LaFerrari': {
        precio: 1500000,
        imagen: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888',
        motor: 'V12 Híbrido',
        potencia: '986 HP',
        velocidad: '350 km/h',
        aceleracion: '2.4s'
    },
    'BMW M3': {
        precio: 70000,
        imagen: 'https://mediapool.bmwgroup.com/cache/P9/202405/P90551010/P90551010-the-new-bmw-m3-sedan-05-2024-2000px.jpg',
        motor: '3.0L Twin-Turbo I6',
        potencia: '473 HP',
        velocidad: '290 km/h',
        aceleracion: '4.1s'
    },
    'BMW M4': {
        precio: 75000,
        imagen: 'https://cdn.motor1.com/images/mgl/NG8yrn/s1/bmw-m4-kith-1.jpg',
        motor: '3.0L Twin-Turbo I6',
        potencia: '503 HP',
        velocidad: '290 km/h',
        aceleracion: '3.9s'
    },
    'Audi RS6': {
        precio: 120000,
        imagen: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6',
        motor: '4.0L V8 Twin-Turbo',
        potencia: '591 HP',
        velocidad: '305 km/h',
        aceleracion: '3.6s'
    }
};

document.addEventListener('DOMContentLoaded', function() {
    // Inicializar event listeners
    initEventListeners();
});

function initEventListeners() {
    // Event listeners para botones de la sección introductoria
    const explorarBtn = document.getElementById('explorarBtn');
    const subastasIntroBtn = document.getElementById('subastasIntroBtn');

    if (explorarBtn) {
        explorarBtn.addEventListener('click', function() {
            document.getElementById('galeria').scrollIntoView({
                behavior: 'smooth'
            });
        });
    }

    if (subastasIntroBtn) {
        subastasIntroBtn.addEventListener('click', function() {
            document.getElementById('subastas').scrollIntoView({
                behavior: 'smooth'
            });
        });
    }

    // Event listeners para botones de pujas
    const pujarButtons = document.querySelectorAll('.pujar-btn');
    pujarButtons.forEach(button => {
        button.addEventListener('click', function() {
            const carro = this.getAttribute('data-carro');
            pujarEnSubasta(carro);
        });
    });

    // Event listeners para botones de ver info
    const verInfoButtons = document.querySelectorAll('.ver-info');
    verInfoButtons.forEach(button => {
        button.addEventListener('click', function() {
            const titulo = this.getAttribute('data-titulo');
            const info = this.getAttribute('data-info');
            verInfo(titulo, info);
        });
    });

    // Event listeners para botones de comprar
    const comprarButtons = document.querySelectorAll('.comprar');
    comprarButtons.forEach(button => {
        button.addEventListener('click', function() {
            const carro = this.getAttribute('data-carro');
            comprarCarro(carro);
        });
    });

    // Event listener para el formulario de contacto
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleContactForm();
        });
    }

    // Event listener para el modal de pago - limpiar cuando se cierre
    const paymentModal = document.getElementById('paymentModal');
    if (paymentModal) {
        paymentModal.addEventListener('hidden.bs.modal', function() {
            // Limpiar el contenido y restaurar el formulario original
            const modalBody = paymentModal.querySelector('.modal-body');
            const modalTitle = paymentModal.querySelector('.modal-title');
            
            modalTitle.innerHTML = 'Método de Pago';
            modalBody.innerHTML = `
                <form id="paymentForm">
                    <div class="mb-3">
                        <label for="cardName" class="form-label">Nombre en la Tarjeta</label>
                        <input type="text" class="form-control" id="cardName" required>
                    </div>
                    <div class="mb-3">
                        <label for="cardNumber" class="form-label">Número de Tarjeta</label>
                        <input type="text" class="form-control" id="cardNumber" required>
                    </div>
                    <div class="row">
                        <div class="col-md-6 mb-3">
                            <label for="expiry" class="form-label">Fecha de Expiración</label>
                            <input type="text" class="form-control" id="expiry" placeholder="MM/YY" required>
                        </div>
                        <div class="col-md-6 mb-3">
                            <label for="cvv" class="form-label">CVV</label>
                            <input type="text" class="form-control" id="cvv" required>
                        </div>
                    </div>
                    <button type="submit" class="btn btn-success">Pagar</button>
                </form>
            `;
            
            // Re-registrar el evento del formulario
            const newPaymentForm = document.getElementById('paymentForm');
            if (newPaymentForm) {
                newPaymentForm.addEventListener('submit', function(e) {
                    e.preventDefault();
                    processPayment();
                });
            }
        });
    }
}

// Función para mostrar las especificaciones en el modal
function verInfo(titulo, info) {
    // Validar que los elementos existan
    const tituloElement = document.getElementById("titulo");
    const descripcionElement = document.getElementById("descripcion");
    const modalElement = document.getElementById("infoModal");

    if (!tituloElement || !descripcionElement || !modalElement) {
        console.error('Elementos del modal no encontrados');
        return;
    }

    // Obtener datos del carro
    const carData = carrosDatabase[titulo];
    
    // Construir contenido mejorado con especificaciones
    let contenidoHTML = `
        <div class="car-specs-detailed">
            <div class="row mb-4">
                <div class="col-12">
                    <img src="${carData.imagen}" alt="${titulo}" class="img-fluid rounded mb-3" style="max-height: 300px; object-fit: cover;">
                </div>
            </div>
            <div class="row">
                <div class="col-12 mb-3">
                    <h6 class="text-primary fw-bold mb-2">📋 ESPECIFICACIONES TÉCNICAS</h6>
                    <div class="specs-grid">
                        <div class="spec-item d-flex justify-content-between align-items-center mb-2 pb-2 border-bottom">
                            <span class="fw-bold">Motor:</span>
                            <span class="text-end">${carData.motor}</span>
                        </div>
                        <div class="spec-item d-flex justify-content-between align-items-center mb-2 pb-2 border-bottom">
                            <span class="fw-bold">Potencia:</span>
                            <span class="text-end">${carData.potencia}</span>
                        </div>
                        <div class="spec-item d-flex justify-content-between align-items-center mb-2 pb-2 border-bottom">
                            <span class="fw-bold">Velocidad Máxima:</span>
                            <span class="text-end">${carData.velocidad}</span>
                        </div>
                        <div class="spec-item d-flex justify-content-between align-items-center mb-2 pb-2 border-bottom">
                            <span class="fw-bold">0-100 km/h:</span>
                            <span class="text-end">${carData.aceleracion}</span>
                        </div>
                        <div class="spec-item d-flex justify-content-between align-items-center mb-2 pb-2 border-bottom">
                            <span class="fw-bold text-success">💰 Precio:</span>
                            <span class="text-end text-success fw-bold">$${carData.precio.toLocaleString('es-ES')}</span>
                        </div>
                    </div>
                </div>
            </div>
            <div class="row mt-3">
                <div class="col-12">
                    <button class="btn btn-success w-100" onclick="comprarCarroDesdEspecificaciones('${titulo}')">
                        <i class="fas fa-shopping-cart me-2"></i>Comprar Ahora
                    </button>
                </div>
            </div>
        </div>
    `;

    // Cambia el título del modal
    tituloElement.innerHTML = `<i class="fas fa-car me-2"></i>${titulo}`;

    // Cambia el contenido del modal con HTML mejorado
    descripcionElement.innerHTML = contenidoHTML;

    // Muestra el modal usando Bootstrap
    const modal = new bootstrap.Modal(modalElement);
    modal.show();
}

// Función para comprar un carro
function comprarCarro(carro) {
    currentCar = carro;
    const carData = carrosDatabase[carro];
    
    // Construir contenido del modal de pago
    let modalContent = document.querySelector('#paymentModal .modal-body');
    let modalTitle = document.querySelector('#paymentModal .modal-title');
    let closeButton = document.querySelector('#paymentModal .btn-close');
    
    // Actualizar título
    modalTitle.innerHTML = `<i class="fas fa-credit-card me-2"></i>Compra de ${carro}`;
    
    // Construir formulario mejorado
    const formHTML = `
        <div class="payment-summary mb-4 p-3 bg-light rounded">
            <div class="d-flex justify-content-between mb-2">
                <span class="fw-bold">Vehículo:</span>
                <span>${carro}</span>
            </div>
            <div class="d-flex justify-content-between mb-2">
                <span class="fw-bold">Motor:</span>
                <span>${carData.motor}</span>
            </div>
            <div class="d-flex justify-content-between mb-2">
                <span class="fw-bold">Potencia:</span>
                <span>${carData.potencia}</span>
            </div>
            <div class="d-flex justify-content-between mb-3 pt-3 border-top">
                <span class="fw-bold text-success fs-5">Total a Pagar:</span>
                <span class="fw-bold text-success fs-5">$${carData.precio.toLocaleString('es-ES')}</span>
            </div>
        </div>
        
        <h6 class="mb-3 fw-bold">Información de Pago</h6>
        <form id="paymentForm">
            <div class="mb-3">
                <label for="cardName" class="form-label">Nombre en la Tarjeta</label>
                <input type="text" class="form-control" id="cardName" required>
            </div>
            <div class="mb-3">
                <label for="cardNumber" class="form-label">Número de Tarjeta</label>
                <input type="text" class="form-control" id="cardNumber" placeholder="1234 5678 9012 3456" required>
            </div>
            <div class="row">
                <div class="col-md-6 mb-3">
                    <label for="expiry" class="form-label">Fecha de Expiración</label>
                    <input type="text" class="form-control" id="expiry" placeholder="MM/YY" required>
                </div>
                <div class="col-md-6 mb-3">
                    <label for="cvv" class="form-label">CVV</label>
                    <input type="text" class="form-control" id="cvv" placeholder="123" required>
                </div>
            </div>
            <div class="d-grid gap-2">
                <button type="submit" class="btn btn-success btn-lg">
                    <i class="fas fa-lock me-2"></i>Procesar Pago - $${carData.precio.toLocaleString('es-ES')}
                </button>
            </div>
        </form>
    `;
    
    modalContent.innerHTML = formHTML;
    
    // Crear instancia del modal
    const paymentModal = document.getElementById('paymentModal');
    const modal = new bootstrap.Modal(paymentModal);
    
    // Añadir evento al formulario después de crear el contenido
    setTimeout(() => {
        const newPaymentForm = document.getElementById('paymentForm');
        if (newPaymentForm) {
            newPaymentForm.addEventListener('submit', function(e) {
                e.preventDefault();
                processPayment();
            });
        }
    }, 100);
    
    modal.show();
}

// Nueva función para comprar desde especificaciones
function comprarCarroDesdEspecificaciones(carro) {
    // Cerrar modal de especificaciones
    const especificacionesModal = bootstrap.Modal.getInstance(document.getElementById('infoModal'));
    if (especificacionesModal) {
        especificacionesModal.hide();
    }
    
    // Mostrar modal de pago después de cerrar el anterior
    setTimeout(() => {
        comprarCarro(carro);
    }, 300);
}

// Función para procesar el pago
function processPayment() {
    const cardName = document.getElementById('cardName').value.trim();
    const cardNumber = document.getElementById('cardNumber').value.trim();
    const expiry = document.getElementById('expiry').value.trim();
    const cvv = document.getElementById('cvv').value.trim();
    const carData = carrosDatabase[currentCar];

    // Validación básica
    if (!cardName || !cardNumber || !expiry || !cvv) {
        alert('Por favor, completa todos los campos de pago.');
        return;
    }

    if (cardNumber.replace(/\s/g, '').length !== 16) {
        alert('El número de tarjeta debe tener 16 dígitos.');
        return;
    }

    if (!/^\d{2}\/\d{2}$/.test(expiry)) {
        alert('La fecha debe estar en formato MM/YY.');
        return;
    }

    if (!/^\d{3}$/.test(cvv)) {
        alert('El CVV debe tener 3 dígitos.');
        return;
    }

    // Crear resumen de compra
    const resumenCompra = `
    ✅ ¡COMPRA EXITOSA!

    Vehículo: ${currentCar}
    Precio: $${carData.precio.toLocaleString('es-ES')}
    Titular: ${cardName}
    Tarjeta: ****${cardNumber.slice(-4)}
    
    Su compra ha sido procesada correctamente.
    Recibirá un correo de confirmación con los detalles.
    
    ¡Gracias por confiar en Galería Profesional de Autos de Lujo!
    `;

    alert(resumenCompra);
    
    // Obtener la instancia actual del modal
    const paymentModalElement = document.getElementById('paymentModal');
    const modalInstance = bootstrap.Modal.getInstance(paymentModalElement);
    
    // Cerrar el modal si existe la instancia
    if (modalInstance) {
        modalInstance.hide();
    }
    
    // Limpiar el formulario
    const paymentForm = document.getElementById('paymentForm');
    if (paymentForm) {
        paymentForm.reset();
    }
}

// Función para manejar el envío del formulario de contacto
function handleContactForm() {
    const nombre = document.getElementById('nombre').value.trim();
    const email = document.getElementById('email').value.trim();
    const mensaje = document.getElementById('mensaje').value.trim();

    // Validación básica
    if (!nombre || !email || !mensaje) {
        alert('Por favor, completa todos los campos.');
        return;
    }

    if (!isValidEmail(email)) {
        alert('Por favor, ingresa un email válido.');
        return;
    }

    if (nombre.length < 3) {
        alert('El nombre debe tener al menos 3 caracteres.');
        return;
    }

    if (mensaje.length < 10) {
        alert('El mensaje debe tener al menos 10 caracteres.');
        return;
    }

    // Simular envío (en un sitio real, aquí iría una petición AJAX)
    const confirmacion = `
    ✅ ¡Mensaje enviado correctamente!
    
    Nombre: ${nombre}
    Email: ${email}
    
    Nos pondremos en contacto pronto.
    ¡Gracias por tu interés en Galería Profesional de Autos de Lujo!
    `;
    
    alert(confirmacion);

    // Limpiar formulario
    document.getElementById('contactForm').reset();
}

// Función para validar email
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Función para pujar en una subasta
function pujarEnSubasta(carro) {
    const carData = carrosDatabase[carro];
    let puja = null;
    
    // Mostrar diálogo personalizado con información
    const precioActual = (carData.precio * 0.8).toFixed(2); // Precio estimado en subasta
    puja = prompt(`
🏆 SUBASTA: ${carro}

Motor: ${carData.motor}
Potencia: ${carData.potencia}

Puja Actual: $${parseFloat(precioActual).toLocaleString('es-ES')}

¿Cuánto deseas pujar? (en USD)`);

    if (puja) {
        puja = puja.trim();
        
        if (isNaN(puja) || parseFloat(puja) <= 0) {
            alert('Por favor, ingresa un monto válido.');
            return;
        }

        const montoPuja = parseFloat(puja);
        const montoMinimo = parseFloat(precioActual);

        if (montoPuja <= montoMinimo) {
            alert(`La puja debe ser mayor a $${montoMinimo.toLocaleString('es-ES')}`);
            return;
        }

        const confirmacionPuja = `
        ✅ ¡PUJA REGISTRADA EXITOSAMENTE!
        
        Vehículo: ${carro}
        Tu Puja: $${montoPuja.toLocaleString('es-ES')}
        Puja Anterior: $${montoMinimo.toLocaleString('es-ES')}
        
        📧 Te notificaremos si tu puja es ganadora.
        ¡Mucho éxito en la subasta!
        `;
        
        alert(confirmacionPuja);
    }
}

// Función para actualizar el countdown (simulado)
function actualizarCountdown() {
    const countdownElement = document.getElementById('countdown');
    if (countdownElement) {
        // Simulación de countdown - en un sitio real esto sería dinámico
        let tiempo = "02:15:45:30"; // días:horas:minutos:segundos
        countdownElement.textContent = tiempo;
    }
}

// Inicializar countdown cuando se carga la página
document.addEventListener('DOMContentLoaded', function() {
    initEventListeners();
    actualizarCountdown();

    // Actualizar countdown cada segundo
    setInterval(actualizarCountdown, 1000);
});