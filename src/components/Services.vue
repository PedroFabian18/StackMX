<template>
  <section id="servicios" class="services-root">
    <div class="container-limit">
      <header class="header-section reveal">
        <span class="tag">Qué hacemos</span>
        <h2 class="main-title">Servicios de Desarrollo Web en Mexicali</h2>
      </header>

      <div class="services-stack">
        <article 
          v-for="(service, i) in services" 
          :key="i" 
          class="service-card reveal"
          :style="{ transitionDelay: `${i * 100}ms` }"
        >
          <div class="card-inner">
            <div class="icon-wrap animate-float-fast" aria-hidden="true">{{ service.icon }}</div>
            <h3 class="card-h3">{{ service.title }}</h3>
            <p class="card-p">{{ service.desc }}</p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup>
// Nota: La lógica de IntersectionObserver ya reside en App.vue, 
// así que este componente queda limpio y ligero.

const services = [
  { title: 'Diseño Web Profesional', desc: 'Sitios web de alto rendimiento optimizados para negocios en Mexicali y BC.', icon: '🌐' },
  { title: 'Landing Pages de Venta', desc: 'Páginas de aterrizaje estratégicas diseñadas para convertir clics en clientes.', icon: '🚀' },
  { title: 'Ecommerce / Tiendas Online', desc: 'Vende tus productos en todo México con pasarelas de pago seguras y rápidas.', icon: '🛒' },
  { title: 'SEO Local y Posicionamiento', desc: 'Aparece en los primeros resultados de Google cuando busquen tus servicios.', icon: '📈' },
  { title: 'Software y Sistemas', desc: 'Desarrollo de sistemas a medida para automatizar inventarios y procesos.', icon: '💻' },
  { title: 'Hosting de Alta Velocidad', desc: 'Infraestructura digital segura con servidores optimizados para México.', icon: '☁️' }
];
</script>

<style scoped>
.services-root {
  padding: 100px 0;
  background-color: #0d0d0d;
  width: 100%;
}

.container-limit {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
}

/* --- ANIMACIÓN DE ICONOS --- */
.icon-wrap {
  font-size: 50px;
  margin-bottom: 20px;
  display: inline-block;
  will-change: transform;
}

.animate-float-fast {
  animation: float-fast 2s ease-in-out infinite;
}

/* Desfase de animación para naturalidad */
.service-card:nth-child(2n) .animate-float-fast { animation-delay: 0.3s; }
.service-card:nth-child(3n) .animate-float-fast { animation-delay: 0.6s; }

@keyframes float-fast {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
}

/* Estructura de encabezado */
.header-section { text-align: center; margin-bottom: 80px; }
.tag { color: #f58435; font-weight: 800; text-transform: uppercase; letter-spacing: 3px; font-size: 14px; }
.main-title { color: white; font-size: clamp(1.8rem, 5vw, 2.5rem); font-weight: 900; text-transform: uppercase; margin-top: 15px; }

/* Grid de tarjetas */
.services-stack { display: flex; flex-direction: column; gap: 24px; }
.service-card { width: 100%; }

.card-inner {
  background: #161616;
  border: 1px solid rgba(255, 255, 255, 0.08);
  padding: 50px 40px;
  border-radius: 28px;
  text-align: center;
  height: 100%;
  transition: border-color 0.3s ease;
}

.card-inner:hover {
  border-color: rgba(245, 132, 53, 0.3);
}

.card-h3 { color: white; font-weight: 800; text-transform: uppercase; margin-bottom: 15px; font-size: 18px; letter-spacing: 1px; }
.card-p { color: #9ca3af; font-size: 14px; line-height: 1.7; }

/* Responsive Grid */
@media (min-width: 768px) {
  .services-stack { flex-direction: row; flex-wrap: wrap; }
  .service-card { width: calc(50% - 12px); }
}

@media (min-width: 1024px) {
  .service-card { width: calc(33.33% - 16px); }
}
</style>