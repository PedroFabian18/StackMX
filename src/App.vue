<template>
  <div class="loader-overlay" :class="{ 'loader-gone': !isLoading }">
    <div class="flex flex-col items-center">
      <span class="text-orange-500 font-black tracking-widest uppercase mb-4">Stack MX</span>
      <div class="progress-bar-bg"><div class="progress-bar-fill"></div></div>
    </div>
  </div>

  <Navbar />
  
  <main class="app-container">
    <Hero id="inicio" class="reveal" />
    <Services id="servicios" class="reveal" />
    <Projects id="proyectos" class="reveal" />
    <WhyChooseUs id="porque-elegirnos" class="reveal" />
    <Faq id="faq" class="reveal" />
    <ContactForm id="contacto" class="reveal" />
    <Footer class="reveal" />
  </main>

  <WhatsApp />
</template>

<script setup>
import { ref, onMounted, nextTick } from 'vue'
import Navbar from './components/Navbar.vue'
import Hero from './components/Hero.vue'
import Services from './components/Services.vue'
import Projects from './components/Projects.vue'
import WhyChooseUs from './components/WhyChooseUs.vue'
import Faq from './components/Faq.vue'
import ContactForm from './components/ContactForm.vue'
import Footer from './components/Footer.vue'
import WhatsApp from './components/WhatsApp.vue'

const isLoading = ref(true)

onMounted(async () => {
  // Aseguramos que el scroll esté arriba al cargar
  window.scrollTo(0, 0);

  const observerOptions = { 
    threshold: 0.05,
    rootMargin: "0px 0px 50px 0px" 
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  setTimeout(() => {
    isLoading.value = false;
    // Buscamos los elementos después de que el loader se desvanezca
    nextTick(() => {
      const elements = document.querySelectorAll('.reveal');
      elements.forEach(el => observer.observe(el));
    });
  }, 500);
});
</script>

<style>
/* 1. RESET MAESTRO UNIFICADO */
html {
  /* Forzamos que el scroll ocurra solo en el HTML */
  overflow-x: hidden;
  overflow-y: auto !important; 
  height: 100%;
  background-color: #0d0d0d;
}

body {
  margin: 0;
  padding: 0;
  width: 100%;
  /* El body no debe tener scroll independiente */
  overflow: visible !important; 
  background-color: #0d0d0d;
  min-height: 100vh;
}

#app {
  /* Evita que el contenedor de Vue cree una "caja" con scroll */
  display: block;
  width: 100%;
}

.app-container {
  display: flex;
  flex-direction: column;
  width: 100%;
  /* No pongas overflow: hidden aquí */
}

/* 2. REVEAL OPTIMIZADO */
.reveal {
  opacity: 0;
  transform: translateY(50px);
  transition: opacity 0.8s ease-out, transform 0.8s ease-out;
  /* Evita que ocupen espacio interactivo antes de aparecer */
  pointer-events: none; 
  /* Mejora rendimiento en móvil */
  will-change: opacity, transform;
}

.reveal.is-visible {
  opacity: 1 !important;
  transform: translateY(0) !important;
  pointer-events: all;
}

/* 3. LOADER */
.loader-overlay {
  position: fixed;
  inset: 0;
  background: #0d0d0d;
  z-index: 99999;
  display: flex;
  justify-content: center;
  align-items: center;
  transition: opacity 0.4s ease, visibility 0.4s;
}

.loader-gone {
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
}

/* ... el resto de tus estilos del progress bar ... */
</style>