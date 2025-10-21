// Menú móvil (Hamburguesa)
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Cerrar menú al hacer clic en un enlace
document.querySelectorAll('.nav-menu a').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

// Función para formatear números como precios en pesos uruguayos
function formatPrice(price) {
    return new Intl.NumberFormat('es-UY', {
        style: 'currency',
        currency: 'UYU'
    }).format(price);
}

// Función para generar el mensaje de WhatsApp
function generateWhatsAppMessage(productName, action) {
    const baseMessage = `Hola, Óptica Cordon. `;
    
    if (action === 'comprar') {
        return `${baseMessage}Me interesa COMPRAR el producto: ${productName}. Por favor, necesito información sobre el proceso de pago y envío.`;
    } else if (action === 'info') {
        return `${baseMessage}Me interesa saber MÁS INFORMACIÓN sobre el producto: ${productName}. ¿Podrían enviarme detalles?`;
    }
    return baseMessage;
}

// Función para redirigir a WhatsApp
function redirectToWhatsApp(productName, action) {
    const phoneNumber = '59892505107';
    const message = encodeURIComponent(generateWhatsAppMessage(productName, action));
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
}

// Cargar productos desde el JSON
document.addEventListener('DOMContentLoaded', () => {
    const productsContainer = document.getElementById('products-container');

    fetch('productos.json')
        .then(response => {
            if (!response.ok) {
                throw new Error('No se pudo cargar el archivo de productos.');
            }
            return response.json();
        })
        .then(products => {
            productsContainer.innerHTML = ''; // Limpiar contenedor

            products.forEach(product => {
                const productCard = document.createElement('div');
                productCard.className = 'product-card';

                productCard.innerHTML = `
                    <img src="${product.imagen}" alt="${product.nombre}" class="product-image">
                    <div class="product-info">
                        <h3>${product.nombre}</h3>
                        <p class="product-description">${product.descripcion}</p>
                        <p class="product-price">${formatPrice(product.precio)}</p>
                        <div class="product-buttons">
                            <button class="btn btn-comprar" onclick="redirectToWhatsApp('${product.nombre}', 'comprar')">
                                <i class="fas fa-shopping-cart"></i> Comprar
                            </button>
                            <button class="btn btn-info" onclick="redirectToWhatsApp('${product.nombre}', 'info')">
                                <i class="fas fa-info-circle"></i> Más Info
                            </button>
                        </div>
                    </div>
                `;

                productsContainer.appendChild(productCard);
            });
        })
        .catch(error => {
            console.error('Error:', error);
            productsContainer.innerHTML = '<p>No se pudieron cargar los productos en este momento.</p>';
        });
});