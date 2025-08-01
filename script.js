document.addEventListener("DOMContentLoaded", function () {
    // ===== MENÚ RESPONSIVE UNIVERSAL =====
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('nav ul');
    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', function () {
            navMenu.classList.toggle('mostrar');
            document.body.classList.toggle('mostrar-menu');
        });
        // Cerrar menú al hacer click fuera del menú (opcional)
        document.addEventListener('click', function (e) {
            if (window.innerWidth <= 900 && navMenu.classList.contains('mostrar')) {
                if (!navMenu.contains(e.target) && !menuToggle.contains(e.target)) {
                    navMenu.classList.remove('mostrar');
                    document.body.classList.remove('mostrar-menu');
                }
            }
        });
        // Cerrar menú al hacer click en un enlace
        navMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', function () {
                navMenu.classList.remove('mostrar');
                document.body.classList.remove('mostrar-menu');
            });
        });
    }
    // ===== SISTEMA DE FILTRADO DE PRODUCTOS =====
    const selectorCategoria = document.getElementById("categoria");
    const productos = document.querySelectorAll(".producto");

    if (selectorCategoria) {
        selectorCategoria.addEventListener("change", function () {
            const seleccion = this.value;
            productos.forEach(producto => {
                const categoria = producto.getAttribute("data-categoria");
                producto.style.display = (seleccion === "todos" || categoria === seleccion) ? "block" : "none";
            });
        });
    }

    // ===== ANIMACIONES DE PRODUCTOS =====
    productos.forEach(producto => {
        producto.addEventListener("mouseenter", function () {
            this.style.transform = "scale(1.04)";
            this.style.transition = "transform 0.25s ease";
        });
        producto.addEventListener("mouseleave", function () {
            this.style.transform = "scale(1)";
        });
    });

    // ===== VALIDACIÓN DE FORMULARIO DE CONTACTO =====
    const formularioContacto = document.getElementById("contactoForm");
    if (formularioContacto) {
        formularioContacto.addEventListener("submit", function (event) {
            const nombre = document.getElementById("contactoNombre").value.trim();
            const email = document.getElementById("contactoEmail").value.trim();
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!nombre || !email) {
                alert("Por favor, completa todos los campos.");
                event.preventDefault();
            } else if (!emailRegex.test(email)) {
                alert("Por favor, introduce un correo válido.");
                event.preventDefault();
            } else {
                alert("¡Formulario enviado correctamente!");
            }
        });
    }

    // ===== SISTEMA DE AUTENTICACIÓN =====
    // 1. Verificación de sesión
    const usuarioActivo = JSON.parse(localStorage.getItem("usuarioActivo"));
    const paginasProtegidas = ["catalogo.html", "comparativa.html", "servicio.html", "index.html"];
    const paginaActual = window.location.pathname.split("/").pop();

    if (paginasProtegidas.includes(paginaActual) && !usuarioActivo) {
        window.location.href = "login.html";
        return;
    }

    // 2. Sistema de Registro
    const registerForm = document.getElementById("registerForm");
    if (registerForm) {
        registerForm.addEventListener("submit", function (e) {
            e.preventDefault();
            const user = {
                nombre: document.getElementById("nombre").value.trim(),
                correo: document.getElementById("correo").value.trim(),
                password: document.getElementById("password").value,
                direccion: document.getElementById("direccion").value.trim()
            };
            // Validaciones
            if (!validarUsuario(user)) return;
            // Procesar registro
            try {
                const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
                if (usuarios.some(u => u.correo === user.correo)) {
                    alert("Este correo ya está registrado");
                    return;
                }
                usuarios.push(user);
                localStorage.setItem("usuarios", JSON.stringify(usuarios));
                // Guardar usuario como logueado automáticamente tras registro
                localStorage.setItem("usuarioActivo", JSON.stringify(user));
                localStorage.setItem("usuarioLogueado", "true");
                alert(`¡Registro exitoso, ${user.nombre}!`);
                window.location.href = "index.html";
            } catch (error) {
                console.error("Error en registro:", error);
                alert("Error al registrar usuario");
            }
        });
    }

    // 3. Sistema de Login
    const loginForm = document.getElementById("loginForm");
    if (loginForm) {
        loginForm.addEventListener("submit", function (e) {
            e.preventDefault();
            const correo = document.getElementById("loginCorreo").value.trim();
            const password = document.getElementById("loginPassword").value;
            try {
                const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
                const usuario = usuarios.find(u => u.correo === correo && u.password === password);
                if (!usuario) {
                    alert("Correo o contraseña incorrectos");
                    return;
                }
                localStorage.setItem("usuarioActivo", JSON.stringify(usuario));
                localStorage.setItem("usuarioLogueado", "true");
                window.location.href = "index.html";
            } catch (error) {
                console.error("Error en login:", error);
                alert("Error al iniciar sesión");
            }
        });
    }

    // 4. Mostrar información de usuario
    const saludoUsuario = document.getElementById("saludoUsuario");
    const usuarioLogueado = localStorage.getItem("usuarioLogueado") === "true";
    if (saludoUsuario) {
        if (usuarioLogueado && usuarioActivo) {
            saludoUsuario.textContent = `Bienvenido, ${usuarioActivo.nombre}`;
        } else {
            saludoUsuario.textContent = "";
        }
    }

    // 5. Sistema de Logout
    const logoutBtn = document.getElementById("logoutBtn");
    if (logoutBtn) {
        logoutBtn.addEventListener("click", function () {
            localStorage.removeItem("usuarioActivo");
            window.location.href = "login.html";
        });
    }

    // ===== FUNCIONES AUXILIARES =====
    function validarUsuario(user) {
        if (!user.nombre || !user.correo || !user.password || !user.direccion) {
            alert("Todos los campos son obligatorios");
            return false;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(user.correo)) {
            alert("Correo electrónico no válido");
            return false;
        }

        if (user.password.length < 6) {
            alert("La contraseña debe tener al menos 6 caracteres");
            return false;
        }

        return true;
    }

    // --- LÓGICA PARA NOTICIAS ALEATORIAS Y ROTATIVAS ---
    if (paginaActual === "noticias.html") {
        const contenedorNoticias = document.getElementById('contenedorNoticias');

        const allNews = [
            {
                id: 1, title: "Agentes de IA: Asistentes autónomos que revolucionarán 2025",
                image: "Img noticia/01.jpg",
                description: "La IA agéntica o los Modelos de Acción Amplificada (LAMs) son la nueva generación de IA capaces de ejecutar acciones de forma autónoma, trascendiendo a los LLMs.",
                link: "https://goo.su/ULBV47Z"
            },
            {
                id: 2, title: "Computación Cuántica: Avances prometedores y desafíos clave",
                image: "Img noticia/02.jpg",
                description: "Grandes pasos hacia ordenadores que resuelven problemas inabordables, pero aún quedan retos técnicos y de escalabilidad por superar.",
                link: "https://goo.su/HJTz"
            },
            {
                id: 3, title: "IA Generativa: Impulsando la creatividad y la innovación",
                image: "Img noticia/03.jpg",
                description: "Desde la creación de imágenes y texto hasta música, la IA generativa está abriendo nuevas avenidas para artistas, diseñadores y desarrolladores.",
                link: "https://goo.su/e54p4"
            },
            {
                id: 4, title: "Smartwatches: El futuro de la salud en tu muñeca",
                image: "Img noticia/04.jpg",
                description: "Los relojes inteligentes integran cada vez más sensores avanzados para monitorear la salud, desde el sueño hasta la actividad cardíaca.",
                link: "https://goo.su/3oXUUG"
            },
            {
                id: 5, title: "Realidad Mixta y Aumentada: Más allá de los videojuegos",
                image: "Img noticia/05.jpg",
                description: "La combinación de lo real y lo virtual se expande a la educación, la medicina y el diseño industrial, transformando la forma en que interactuamos.",
                link: "https://goo.su/IOqJtTg"
            },
            {
                id: 6, title: "Laptops con IA Integrada: Una nueva era de rendimiento y eficiencia",
                image: "Img noticia/06.jpg",
                description: "Los nuevos procesadores con unidades de IA dedicadas prometen optimizar tareas cotidianas, desde videoconferencias hasta edición de contenido.",
                link: "https://goo.su/oVPv5s"
            },
            {
                id: 7, title: "Baterías de Estado Sólido: La próxima revolución energética",
                image: "Img noticia/07.jpg",
                description: "Investigadores logran avances significativos en el desarrollo de baterías más seguras, duraderas y con mayor densidad energética para vehículos y dispositivos.",
                link: "https://goo.su/kcuR"
            },
            {
                id: 8, title: "Ciberseguridad Cuántica: Preparándose para el futuro digital",
                image: "Img noticia/08.jpg",
                description: "Ante la amenaza de la computación cuántica a la criptografía actual, expertos ya trabajan en métodos de ciberseguridad post-cuántica para proteger nuestros datos.",
                link: "https://goo.su/yRiI2"
            },
            {
                id: 9, title: "Cohetes Reutilizables: El auge de la nueva era espacial",
                image: "Img noticia/09.jpg",
                description: "Empresas como SpaceX están revolucionando la exploración espacial con tecnologías que reducen drásticamente los costes de lanzamiento.",
                link: "https://goo.su/z83sdXM"
            },
            {
                id: 10, title: "6G y más allá: Conectividad ultra rápida para el 2030",
                image: "Img noticia/10.jpg",
                description: "Se anticipa que la próxima generación de redes móviles, 6G, ofrecerá velocidades sin precedentes y una latencia mínima, habilitando nuevas aplicaciones.",
                link: "https://goo.su/1NUgX"
            },
            {
                id: 11, title: "Vehículos Autónomos: Integración y desafíos en la ciudad",
                image: "Img noticia/11.jpg",
                description: "Los coches sin conductor avanzan, pero la legislación, la ética y la infraestructura urbana presentan retos complejos para su adopción masiva.",
                link: "https://goo.su/jRCl"
            },
            {
                id: 12, title: "Iluminación Inteligente: Eficiencia y personalización en el hogar",
                image: "Img noticia/12.jpg",
                description: "Sistemas de iluminación conectados que se adaptan al estado de ánimo, la hora del día y el consumo energético, transformando los espacios interiores.",
                link: "https://goo.su/hZIfzU"
            },
            {
                id: 13, title: "Agricultura Tecnológica: Sensores y drones para cultivos del futuro",
                image: "Img noticia/13.jpg",
                description: "La tecnología ayuda a optimizar el uso de recursos y aumentar la producción agrícola, combatiendo el cambio climático y la escasez de alimentos.",
                link: "https://goo.su/g2af"
            },
            {
                id: 14, title: "Purificación de Agua con IA: Soluciones innovadoras para la escasez",
                image: "Img noticia/14.jpg",
                description: "Nuevos sistemas que utilizan inteligencia artificial para optimizar los procesos de filtrado y desalinización, haciendo el agua potable más accesible.",
                link: "https://goo.su/W5TId"
            },
            {
                id: 15, title: "Robótica Avanzada: Colaboración humano-robot en la industria",
                image: "Img noticia/15.jpg",
                description: "Los robots colaborativos están redefiniendo el trabajo en fábricas, aumentando la seguridad y la eficiencia al interactuar directamente con los operarios.",
                link: "https://goo.su/YRIK9jw"
            },
            {
                id: 16, title: "Consolas de Nueva Generación: Más allá de los gráficos",
                image: "Img noticia/16.jpg",
                description: "Las últimas consolas prometen experiencias inmersivas con ray tracing, SSDs ultrarrápidos y feedback háptico avanzado.",
                link: "https://goo.su/LuHptcX"
            },
            {
                id: 17, title: "Nanotecnología en Medicina: Pequeñas soluciones para grandes problemas",
                image: "Img noticia/17.jpg",
                description: "Desde la entrega dirigida de fármacos hasta diagnósticos ultraprecisos, la nanotecnología está transformando el campo de la salud.",
                link: "https://goo.su/VYfHq"
            },
            {
                id: 18, title: "Computación en la Nube: El motor detrás de la transformación digital",
                image: "Img noticia/18.jpg",
                description: "La infraestructura en la nube sigue evolucionando, ofreciendo escalabilidad, seguridad y flexibilidad para empresas de todos los tamaños.",
                link: "https://goo.su/HAs8"
            },
            {
                id: 19, title: "Hogares Sostenibles: Tecnología para un impacto ambiental mínimo",
                image: "Img noticia/19.jpg",
                description: "Dispositivos inteligentes y sistemas energéticos renovables se combinan para crear casas eficientes que reducen la huella de carbono.",
                link: "https://goo.su/4ZZqH9H"
            },
            {
                id: 20, title: "Satélites de Internet: Acceso global a la banda ancha",
                image: "Img noticia/20.jpg",
                description: "Proyectos como Starlink buscan llevar internet de alta velocidad a zonas remotas, cerrando la brecha digital en todo el mundo.",
                link: "https://goo.su/Tkp4"
            },
            {
                id: 21, title: "Fintech y Blockchain: Revolucionando el sector financiero",
                image: "Img noticia/21.jpg",
                description: "Las tecnologías descentralizadas están haciendo las transacciones más seguras, transparentes y accesibles para todos.",
                link: "https://goo.su/0ucSt"
            },
            {
                id: 22, title: "Impresión 3D Industrial: Fabricación a la medida del futuro",
                image: "Img noticia/22.jpg",
                description: "La manufactura aditiva permite crear prototipos rápidos y productos personalizados con materiales avanzados, optimizando cadenas de suministro.",
                link: "https://goo.su/7UJ89"
            },
            {
                id: 23, title: "Energía Solar Perovskita: Avances en células fotovoltaicas",
                image: "Img noticia/23.jpg",
                description: "Nuevos materiales prometen paneles solares más eficientes, flexibles y económicos, ampliando el potencial de la energía renovable.",
                link: "https://goo.su/os3VfRk"
            },
            {
                id: 24, title: "Asistentes de Voz Contextuales: Más inteligentes y conversacionales",
                image: "Img noticia/24.jpg",
                description: "Los asistentes de voz evolucionan para entender mejor el contexto, lo que permite interacciones más naturales y eficientes con los dispositivos.",
                link: "https://goo.su/gCdVjp5"
            },
            {
                id: 25, title: "Bioimpresión de Órganos: Esperanza para la medicina regenerativa",
                image: "Img noticia/25.jpg",
                description: "Investigadores están dando pasos agigantados en la creación de tejidos y órganos funcionales mediante tecnología de impresión 3D.",
                link: "https://goo.su/9iZ56MW"
            },
            {
                id: 26, title: "Cargadores Ultra-rápidos: Reduciendo tiempos de espera",
                image: "Img noticia/26.jpg",
                description: "Nuevas tecnologías de carga para dispositivos móviles y vehículos eléctricos que prometen recargas completas en minutos, no horas.",
                link: "https://goo.su/a21o7oX"
            },
            {
                id: 27, title: "EdTech: La tecnología transforma la educación y el aprendizaje",
                image: "Img noticia/27.jpg",
                description: "Plataformas interactivas, realidad virtual y IA están personalizando la experiencia educativa y haciendo el conocimiento más accesible.",
                link: "https://goo.su/MuZORJS"
            },
            {
                id: 28, title: "Drones de Reparto: El futuro de la logística urbana",
                image: "Img noticia/28.jpg",
                description: "Empresas exploran el uso de drones para la entrega de paquetes pequeños, prometiendo mayor rapidez y reducción del tráfico.",
                link: "https://goo.su/ENUYFQ"
            },
            {
                id: 29, title: "Web3 y el Metaverso: La próxima frontera de internet",
                image: "Img noticia/29.jpg",
                description: "Explorando los conceptos de la web descentralizada y los mundos virtuales inmersivos que prometen cambiar nuestra forma de interactuar online.",
                link: "https://goo.su/t8D9mU"
            },
            {
                id: 30, title: "Robots de Servicio Doméstico: Ayudantes para el día a día",
                image: "Img noticia/30.jpg",
                description: "Desde aspiradoras inteligentes hasta asistentes que organizan tu hogar, la robótica se integra cada vez más en la vida cotidiana.",
                link: "https://goo.su/UHyZoN"
            }
        ];

        let shuffledNews = [...allNews];
        let currentIndex = 0;
        const NEWS_PER_PAGE = 6;
        const ROTATION_INTERVAL = 15000;

        function shuffleArray(array) {
            for (let i = array.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [array[i], array[j]] = [array[j], array[i]];
            }
            return array;
        }

        function renderNews(newsToDisplay) {
            contenedorNoticias.innerHTML = '';
            newsToDisplay.forEach((news, index) => {
                const newsCard = document.createElement('article');
                newsCard.classList.add('noticia');
                newsCard.style.animationDelay = `${0.3 + (index * 0.1)}s`;
                newsCard.style.opacity = '0';
                newsCard.style.animation = 'fadeIn 0.8s ease-out forwards';

                newsCard.innerHTML = `
                    <img src="${news.image}" alt="${news.title}" style="width: 100%; height: 180px; object-fit: cover; border-radius: 0.8rem 0.8rem 0 0;">
                    <div class="news-card-content">
                        <h3><a href="${news.link}" target="_blank" rel="noopener noreferrer">${news.title}</a></h3>
                        <p>${news.description}</p>
                        <a href="${news.link}" class="btn-leer-mas" target="_blank" rel="noopener noreferrer">Leer más</a>
                    </div>
                `;
                contenedorNoticias.appendChild(newsCard);
            });
        }

        function showNewsSet(direction) {
            if (direction === 'next') {
                currentIndex += NEWS_PER_PAGE;
                if (currentIndex >= shuffledNews.length) {
                    currentIndex = 0;
                }
            } else if (direction === 'prev') {
                currentIndex -= NEWS_PER_PAGE;
                if (currentIndex < 0) {
                    currentIndex = Math.floor(shuffledNews.length / NEWS_PER_PAGE) * NEWS_PER_PAGE;
                    if (currentIndex >= shuffledNews.length) {
                        currentIndex -= NEWS_PER_PAGE;
                    }
                }
            }
            const newsToDisplay = shuffledNews.slice(currentIndex, currentIndex + NEWS_PER_PAGE);
            renderNews(newsToDisplay);
            
            // Actualizar indicador de página
            const currentPage = Math.floor(currentIndex / NEWS_PER_PAGE) + 1;
            const totalPages = Math.ceil(shuffledNews.length / NEWS_PER_PAGE);
            const pageIndicator = document.querySelector('.page-indicator');
            if (pageIndicator) {
                pageIndicator.textContent = `Página ${currentPage} de ${totalPages}`;
            }
        }

        // Crear botones de navegación
        const navigationButtons = document.createElement('div');
        navigationButtons.classList.add('news-navigation');
        navigationButtons.style.cssText = 'text-align: center; margin: 20px 0; display: flex; justify-content: center; gap: 20px;';
        navigationButtons.innerHTML = `
            <button id="prevNews" class="nav-button" style="
                width: 50px;
                height: 50px;
                border-radius: 50%;
                border: none;
                background-color: #2196F3;
                color: white;
                cursor: pointer;
                transition: transform 0.3s, background-color 0.3s;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 20px;
                box-shadow: 0 3px 6px rgba(0,0,0,0.16);
            ">
                <i class="fa fa-chevron-left"></i>
            </button>
            <div style="
                display: flex;
                align-items: center;
                gap: 8px;
            ">
                <span class="page-indicator" style="
                    font-size: 14px;
                    color: #666;
                "></span>
            </div>
            <button id="nextNews" class="nav-button" style="
                width: 50px;
                height: 50px;
                border-radius: 50%;
                border: none;
                background-color: #2196F3;
                color: white;
                cursor: pointer;
                transition: transform 0.3s, background-color 0.3s;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 20px;
                box-shadow: 0 3px 6px rgba(0,0,0,0.16);
            ">
                <i class="fa fa-chevron-right"></i>
            </button>
        `;
        contenedorNoticias.parentNode.insertBefore(navigationButtons, contenedorNoticias.nextSibling);

        // Agregar efectos hover a los botones
        const navButtons = navigationButtons.querySelectorAll('.nav-button');
        navButtons.forEach(button => {
            button.addEventListener('mouseenter', () => {
                button.style.transform = 'scale(1.1)';
                button.style.backgroundColor = '#1976D2';
            });
            button.addEventListener('mouseleave', () => {
                button.style.transform = 'scale(1)';
                button.style.backgroundColor = '#2196F3';
            });
        });

        // Agregar eventos a los botones
        document.getElementById('prevNews').addEventListener('click', () => showNewsSet('prev'));
        document.getElementById('nextNews').addEventListener('click', () => showNewsSet('next'));

        // Mostrar el primer conjunto de noticias
        shuffledNews = shuffleArray([...allNews]);
        showNewsSet('next');
    }
});