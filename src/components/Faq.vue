<template>
  <section id="faq" class="container mx-auto px-6 py-24" itemscope itemtype="https://schema.org/FAQPage">
    <div class="max-w-4xl mx-auto">
      
      <header class="text-center mb-16 reveal">
        <h2 class="text-[10px] font-black uppercase tracking-[0.4em] text-orange-500 mb-4">
          Centro de Soporte
        </h2>
        <h3 class="text-4xl md:text-6xl font-black uppercase tracking-tighter text-white">
          Preguntas <span class="text-white/40">Frecuentes</span>
        </h3>
      </header>

      <div class="space-y-4">
        <div v-for="(item, index) in faqs" :key="index" 
             class="border border-white/10 rounded-[2rem] overflow-hidden bg-[#161920]/40 backdrop-blur-md transition-all reveal"
             :style="{ transitionDelay: `${index * 150}ms` }"
             itemscope itemprop="mainEntity" itemtype="https://schema.org/Question">
          
          <button @click="toggle(index)" 
                  class="w-full px-8 py-6 text-left flex justify-between items-center hover:bg-white/5 transition-colors focus:outline-none"
                  :aria-expanded="activeIndex === index"
                  aria-controls="faq-answer">
            <span class="text-sm md:text-base font-bold uppercase tracking-widest text-white/90" itemprop="name">
              {{ item.question }}
            </span>
            <span class="text-2xl text-orange-500 transform transition-transform duration-300" 
                  :class="{ 'rotate-45': activeIndex === index }"
                  aria-hidden="true">
              +
            </span>
          </button>

          <div v-show="activeIndex === index" 
               id="faq-answer"
               class="px-8 pb-8 text-gray-400 text-sm leading-relaxed animate-fade-in-down"
               itemscope itemprop="acceptedAnswer" itemtype="https://schema.org/Answer">
            <div itemprop="text">
              {{ item.answer }}
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'

const activeIndex = ref(null)
const toggle = (index) => {
  activeIndex.value = activeIndex.value === index ? null : index
}

const faqs = [
  { 
    question: "¿Cuánto tiempo tardan en entregar una página web en Mexicali?", 
    answer: "Nuestro tiempo promedio de entrega en Mexicali es de 7 a 10 días para Landing Pages estratégicas y de 3 a 6 semanas para proyectos de Ecommerce o software a medida." 
  },
  { 
    question: "¿Mi sitio web aparecerá en los primeros resultados de búsqueda?", 
    answer: "Implementamos SEO Local avanzado optimizado para el mercado de Mexicali y Baja California. Diseñamos la estructura técnica para que Google indexe tu negocio rápidamente." 
  },
  { 
    question: "¿El servicio incluye dominio y hosting?", 
    answer: "Sí, todos nuestros paquetes de diseño web incluyen el registro de dominio (.com o .mx) y hosting de alta velocidad optimizado para dispositivos móviles por el primer año." 
  },
  { 
    question: "¿Ofrecen mantenimiento para sitios web ya existentes?", 
    answer: "Ofrecemos planes de mantenimiento mensual, actualizaciones de seguridad y capacitación para que puedas gestionar tu contenido de forma autónoma en Mexicali." 
  }
]
</script>

<style scoped>
.animate-fade-in-down {
  animation: fadeInDown 0.4s ease-out;
}

@keyframes fadeInDown {
  0% { opacity: 0; transform: translateY(-10px); }
  100% { opacity: 1; transform: translateY(0); }
}
</style>