// --- Lógica para la navegación ---
const sections = document.querySelectorAll('.content-section');
const navLinks = document.querySelectorAll('.nav-link');

function showSection(id) {
    sections.forEach(section => section.classList.remove('active'));
    document.getElementById(id).classList.add('active');

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('onclick').includes(`'${id}'`)) {
            link.classList.add('active');
        }
    });
}

// --- Lógica para simular precios de trading ---
const priceUsdEur = document.getElementById('price-usdeur');
const changeUsdEur = document.getElementById('change-usdeur');
const priceEurUsd = document.getElementById('price-eurusd');
const changeEurUsd = document.getElementById('change-eurusd');
const updateTime = document.getElementById('update-time');
const updateTime2 = document.getElementById('update-time2');

let currentPrice = 0.9250;

function updatePrices() {
    const change = (Math.random() - 0.5) * 0.001;
    currentPrice += change;
    const inversePrice = 1 / currentPrice;

    priceUsdEur.textContent = currentPrice.toFixed(4);
    const changePercent = (change / (currentPrice - change)) * 100;
    changeUsdEur.textContent = `${change > 0 ? '+' : ''}${change.toFixed(4)} (${changePercent.toFixed(2)}%)`;
    
    if (change > 0) {
        changeUsdEur.classList.remove('currency-down');
        changeUsdEur.classList.add('currency-up');
    } else {
        changeUsdEur.classList.remove('currency-up');
        changeUsdEur.classList.add('currency-down');
    }

    const inverseChange = inversePrice - (1 / (currentPrice - change));
    const inverseChangePercent = (inverseChange / (1 / (currentPrice - change))) * 100;

    priceEurUsd.textContent = inversePrice.toFixed(4);
    changeEurUsd.textContent = `${inverseChange > 0 ? '+' : ''}${inverseChange.toFixed(4)} (${inverseChangePercent.toFixed(2)}%)`;

    if (inverseChange > 0) {
        changeEurUsd.classList.remove('currency-down');
        changeEurUsd.classList.add('currency-up');
    } else {
        changeEurUsd.classList.remove('currency-up');
        changeEurUsd.classList.add('currency-down');
    }

    const now = new Date();
    const timeString = now.toLocaleTimeString('es-ES');
    updateTime.textContent = timeString;
    updateTime2.textContent = timeString;
}

setInterval(updatePrices, 3000);

// --- Funciones para modales ---
 function showTradingModal() {
     console.log('Show trading modal clicked');
     const modal = document.getElementById('tradingModal');
     if (modal) {
         modal.classList.remove('hidden');
         updateModalPrices();
         console.log('Trading modal shown');
     } else {
         console.error('Trading modal not found');
     }
 }

function closeTradingModal() {
    document.getElementById('tradingModal').classList.add('hidden');
}

function showNewPostModal() {
    document.getElementById('newPostModal').classList.remove('hidden');
    // Establecer fecha actual por defecto
    document.getElementById('postDate').value = new Date().toISOString().split('T')[0];
}

function closeNewPostModal() {
    document.getElementById('newPostModal').classList.add('hidden');
    document.getElementById('newPostForm').reset();
}

function updateModalPrices() {
    const modalPriceUsdEur = document.getElementById('modal-price-usdeur');
    const modalChangeUsdEur = document.getElementById('modal-change-usdeur');
    const modalPriceEurUsd = document.getElementById('modal-price-eurusd');
    const modalChangeEurUsd = document.getElementById('modal-change-eurusd');
    
    if (modalPriceUsdEur && modalChangeUsdEur && modalPriceEurUsd && modalChangeEurUsd) {
        modalPriceUsdEur.textContent = priceUsdEur.textContent;
        modalChangeUsdEur.textContent = changeUsdEur.textContent;
        modalPriceEurUsd.textContent = priceEurUsd.textContent;
        modalChangeEurUsd.textContent = changeEurUsd.textContent;
    }
}

// --- Funciones para modal de artículos ---
function showArticleModal(articleId) {
    const articleModal = document.getElementById('articleModal');
    const articleModalTitle = document.getElementById('articleModalTitle');
    const articleModalImage = document.getElementById('articleModalImage');
    const articleModalDate = document.getElementById('articleModalDate');
    const articleModalContent = document.getElementById('articleModalContent');
    
    // Datos de ejemplo para los artículos
    const articles = {
                 'noticia1': {
             title: 'Finalizamos 2024 en Alpha',
             date: 'diciembre 31, 2024',
             image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDQwMCAzMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iMzAwIiBmaWxsPSJ1cmwoI2dyYWRpZW50KSIvPgo8ZGVmcz4KPGxpbmVhckdyYWRpZW50IGlkPSJncmFkaWVudCIgeDE9IjAlIiB5MT0iMCUiIHgyPSIxMDAlIiB5Mj0iMTAwJSI+CjxzdG9wIG9mZnNldD0iMCUiIHN0eWxlPSJzdG9wLWNvbG9yOiMyNTYzZWY7c3RvcC1vcGFjaXR5OjEiLz4KPHN0b3Agb2Zmc2V0PSIxMDAlIiBzdHlsZT0ic3RvcC1jb2xvcjojMWE0M2JmO3N0b3Atb3BhY2l0eToxIi8+CjwvbGluZWFyR3JhZGllbnQ+CjwvZGVmcz4KPHRleHQgeD0iMjAwIiB5PSIxNTAiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSI0OCIgZmlsbD0id2hpdGUiIHRleHQtYW5jaG9yPSJtaWRkbGUiPuKfqjwvdGV4dD4KPHRleHQgeD0iMjAwIiB5PSIyMDAiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxNCIgZmlsbD0id2hpdGUiIHRleHQtYW5jaG9yPSJtaWRkbGUiPlB1ZXJ0byBkZSBDYXJnYTwvdGV4dD4KPC9zdmc+',
            content: `
                <h3 class="text-xl font-bold mb-4">Reflexiones sobre el Comercio Exterior y la Logística en 2024</h3>
                <p class="mb-4">Al concluir el año 2024, es oportuno reflexionar sobre los acontecimientos más destacados en el ámbito del comercio exterior y la logística a nivel internacional y en Colombia.</p>
                
                <h4 class="text-lg font-semibold mb-3">Principales Noticias Internacionales de Comercio Exterior y Logística en 2024</h4>
                
                <h5 class="font-semibold mb-2">Operativos contra la piratería en México:</h5>
                <p class="mb-4">Durante este año, se han intensificado los operativos contra la piratería en las costas mexicanas, afectando significativamente las rutas comerciales del Pacífico.</p>
                
                <h5 class="font-semibold mb-2">Relaciones económicas entre Europa y Reino Unido:</h5>
                <p class="mb-4">Las tensiones comerciales post-Brexit han generado nuevos desafíos logísticos que requieren adaptación constante de las empresas del sector.</p>
                
                <h5 class="font-semibold mb-2">Desafíos en el Canal de Panamá:</h5>
                <p class="mb-4">La sequía histórica ha impactado las operaciones del Canal de Panamá, generando retrasos significativos en el transporte marítimo global.</p>
                
                <p class="mt-6 text-sm text-gray-600">En Alpha Logistics, hemos adaptado nuestras estrategias para enfrentar estos desafíos y continuar brindando servicios logísticos de excelencia a nuestros clientes.</p>
            `
        },
                 'noticia2': {
             title: 'REFRESCAMOS NUESTRA IDENTIDAD',
             date: 'noviembre 30, 2024',
             image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDQwMCAzMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iMzAwIiBmaWxsPSJ1cmwoI2dyYWRpZW50KSIvPgo8ZGVmcz4KPGxpbmVhckdyYWRpZW50IGlkPSJncmFkaWVudCIgeDE9IjAlIiB5MT0iMCUiIHgyPSIxMDAlIiB5Mj0iMTAwJSI+CjxzdG9wIG9mZnNldD0iMCUiIHN0eWxlPSJzdG9wLWNvbG9yOiNkYzI2MjY7c3RvcC1vcGFjaXR5OjEiLz4KPHN0b3Agb2Zmc2V0PSIxMDAlIiBzdHlsZT0ic3RvcC1jb2xvcjojYjIxODA0O3N0b3Atb3BhY2l0eToxIi8+CjwvbGluZWFyR3JhZGllbnQ+CjwvZGVmcz4KPHRleHQgeD0iMjAwIiB5PSIxNTAiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIzNiIgZm9udC13ZWlnaHQ9ImJvbGQiIGZpbGw9IndoaXRlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5BTE5IQTwvdGV4dD4KPHRleHQgeD0iMjAwIiB5PSIxODAiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIyNCIgZmlsbD0id2hpdGUiIHRleHQtYW5jaG9yPSJtaWRkbGUiPmxvZ2lzdGljczwvdGV4dD4KPHRleHQgeD0iMjAwIiB5PSIyMTAiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxNCIgZmlsbD0id2hpdGUiIHRleHQtYW5jaG9yPSJtaWRkbGUiPllvdSBmaXJzdDwvdGV4dD4KPC9zdmc+',
            content: `
                <h3 class="text-xl font-bold mb-4">Nueva Era para Alpha Logistics</h3>
                <p class="mb-4">Hoy presentamos con orgullo nuestra nueva identidad visual que refleja mejor nuestros valores y compromiso con la excelencia logística.</p>
                
                <h4 class="text-lg font-semibold mb-3">¿Qué representa nuestro nuevo logo?</h4>
                <p class="mb-4">El símbolo triangular rojo representa la convergencia de tres elementos fundamentales: innovación, confiabilidad y velocidad. Los tres trazos que se unen simbolizan la integración perfecta de nuestros servicios logísticos.</p>
                
                <h4 class="text-lg font-semibold mb-3">Nuestros valores renovados:</h4>
                <ul class="list-disc list-inside mb-4 space-y-2">
                    <li><strong>Innovación:</strong> Adoptamos las últimas tecnologías para optimizar cada proceso</li>
                    <li><strong>Confiabilidad:</strong> Nuestro compromiso inquebrantable con la puntualidad y seguridad</li>
                    <li><strong>Velocidad:</strong> Eficiencia en cada etapa del proceso logístico</li>
                </ul>
                
                <h4 class="text-lg font-semibold mb-3">"You First" - Nuestro compromiso</h4>
                <p class="mb-4">Esta frase resume nuestra filosofía: siempre ponemos a nuestros clientes primero. Cada decisión que tomamos está orientada a superar las expectativas de quienes confían en nosotros.</p>
                
                <p class="mt-6 text-sm text-gray-600">Esta nueva identidad marca el inicio de una era de crecimiento y expansión para Alpha Logistics, manteniendo siempre la calidad que nos ha caracterizado durante años.</p>
            `
        }
    };
    
    // Buscar en artículos estáticos primero
    let article = articles[articleId];
    
    // Si no se encuentra, buscar en artículos dinámicos
    if (!article && window.articles && window.articles[articleId]) {
        article = window.articles[articleId];
    }
    
    if (article) {
        articleModalTitle.textContent = article.title;
        articleModalImage.src = article.image;
        articleModalDate.textContent = article.date;
        articleModalContent.innerHTML = article.content;
        articleModal.classList.remove('hidden');
    }
}

function closeArticleModal() {
    document.getElementById('articleModal').classList.add('hidden');
}

 // --- Lógica para el modo oscuro ---
 function toggleDarkMode() {
     const html = document.documentElement;
     const sunIcon = document.getElementById('sun-icon');
     const moonIcon = document.getElementById('moon-icon');
     
     console.log('Toggle dark mode clicked');
     console.log('Current dark class:', html.classList.contains('dark'));
     
     if (html.classList.contains('dark')) {
         html.classList.remove('dark');
         sunIcon.classList.add('hidden');
         moonIcon.classList.remove('hidden');
         localStorage.setItem('theme', 'light');
         console.log('Switched to light mode');
     } else {
         html.classList.add('dark');
         moonIcon.classList.add('hidden');
         sunIcon.classList.remove('hidden');
         localStorage.setItem('theme', 'dark');
         console.log('Switched to dark mode');
     }
 }
 
 // Inicializar tema desde localStorage
 function initializeTheme() {
     const savedTheme = localStorage.getItem('theme');
     const html = document.documentElement;
     const sunIcon = document.getElementById('sun-icon');
     const moonIcon = document.getElementById('moon-icon');
     
     if (savedTheme === 'dark') {
         html.classList.add('dark');
         moonIcon.classList.add('hidden');
         sunIcon.classList.remove('hidden');
     } else {
         html.classList.remove('dark');
         sunIcon.classList.add('hidden');
         moonIcon.classList.remove('hidden');
     }
 }
 
 // --- Manejo del formulario de nueva noticia ---
 document.addEventListener('DOMContentLoaded', () => {
     initializeTheme();
     updatePrices();
     showSection('inicio');
    
    // Configurar el formulario de nueva noticia
    const newPostForm = document.getElementById('newPostForm');
    if (newPostForm) {
        newPostForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const title = document.getElementById('postTitle').value;
            const date = document.getElementById('postDate').value;
            const summary = document.getElementById('postSummary').value;
            const content = document.getElementById('postContent').value;
            const imageFile = document.getElementById('postImage').files[0];
            
            // Crear nueva noticia en el blog
            addNewArticle(title, date, summary, content, imageFile);
            
            // Cerrar modal y mostrar mensaje de éxito
            closeNewPostModal();
            alert('Noticia publicada exitosamente!');
        });
    }
    
    // Función para agregar nueva noticia al blog
    function addNewArticle(title, date, summary, content, imageFile) {
        const blogContainer = document.querySelector('.lg\\:col-span-2');
        const newArticleId = 'noticia-' + Date.now();
        
        // Crear elemento de imagen (usar imagen por defecto si no se subió una)
        const imageSrc = imageFile ? URL.createObjectURL(imageFile) : 'img/ALPHA_PRESENTACION_2024-1.png';
        
                 const newArticle = document.createElement('article');
         newArticle.className = 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 group';
         newArticle.innerHTML = `
             <div class="aspect-video bg-gray-200 relative overflow-hidden">
                 <div class="w-full h-full bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 flex items-center justify-center relative group-hover:scale-105 transition-transform duration-300">
                     <div class="absolute inset-0 bg-black bg-opacity-10"></div>
                     <div class="text-center text-white relative z-10">
                         <div class="text-6xl mb-2 animate-pulse">📰</div>
                         <div class="text-sm opacity-90 font-medium">Nueva Noticia</div>
                     </div>
                     <div class="absolute top-4 right-4 bg-green-600 text-white px-2 py-1 rounded-full text-xs font-semibold">
                         Nuevo
                     </div>
                 </div>
             </div>
            <div class="p-6">
                <div class="flex items-center mb-4">
                    <div class="flex items-center text-sm text-gray-600 dark:text-gray-400">
                        <svg class="w-4 h-4 text-red-600 mr-2" fill="currentColor" viewBox="0 0 20 20">
                            <path fill-rule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clip-rule="evenodd"></path>
                        </svg>
                        <span>${formatDate(date)}</span>
                    </div>
                    <div class="ml-auto">
                        <span class="bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 text-xs font-medium px-2.5 py-0.5 rounded-full">Nuevo</span>
                    </div>
                </div>
                <h2 class="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors">${title}</h2>
                <p class="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">${summary}</p>
                <button onclick="showArticleModal('${newArticleId}')" class="btn-primary group">
                    <span class="group-hover:mr-2 transition-all duration-200">Ver más</span>
                    <svg class="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="currentColor" viewBox="0 0 20 20">
                        <path fill-rule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clip-rule="evenodd"></path>
                    </svg>
                </button>
            </div>
        `;
        
        // Agregar el artículo al inicio del contenedor
        blogContainer.insertBefore(newArticle, blogContainer.firstChild);
        
        // Guardar el contenido completo para el modal
        window.articles = window.articles || {};
        window.articles[newArticleId] = {
            title: title,
            date: formatDate(date),
            image: imageSrc,
            content: content
        };
    }
    
    // Función para formatear fecha
    function formatDate(dateString) {
        const date = new Date(dateString);
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        return date.toLocaleDateString('es-ES', options);
    }
    
    // Cerrar modales al hacer clic fuera de ellos
    window.addEventListener('click', function(e) {
        const tradingModal = document.getElementById('tradingModal');
        const newPostModal = document.getElementById('newPostModal');
        
        if (e.target === tradingModal) {
            closeTradingModal();
        }
        if (e.target === newPostModal) {
            closeNewPostModal();
        }
    });
}); 