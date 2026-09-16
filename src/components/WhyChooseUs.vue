<template>
  <section id="porque-elegirnos" class="container mx-auto px-6 py-24 reveal">
    <div class="max-w-6xl mx-auto bg-[#161920]/60 border border-white/10 rounded-[3rem] p-8 md:p-16 backdrop-blur-2xl shadow-2xl">
      
      <div class="text-center mb-16">
        <h2 class="text-[10px] font-black uppercase tracking-[0.4em] text-orange-500 mb-4">
          Valor Diferencial
        </h2>
        <h3 class="text-4xl md:text-5xl font-black uppercase tracking-tighter text-white">
          ¿Por qué elegir <span class="text-white/40">Stack MX?</span>
        </h3>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-12 gap-x-8">
        <div 
          v-for="(reason, index) in reasons" 
          :key="index"
          class="group relative"
        >
          <div class="absolute -left-4 top-0 h-full w-1 bg-orange-500 scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-bottom"></div>
          
          <div class="flex flex-col">
            <span class="text-3xl mb-4 transition-transform duration-300 group-hover:-translate-y-1">
              {{ reason.icon }}
            </span>
            <h4 class="text-white font-bold uppercase tracking-widest text-xs mb-3 group-hover:text-orange-500 transition-colors">
              {{ reason.title }}
            </h4>
            <p class="text-gray-400 text-sm leading-relaxed pr-4">
              {{ reason.description }}
            </p>
          </div>
        </div>
      </div>

      <div class="mt-16 pt-8 border-t border-white/5 text-center">
        <p class="text-gray-500 text-[10px] font-bold uppercase tracking-widest">
          Comprometidos con el éxito digital de tu negocio
        </p>
      </div>
    </div>
  </section>
</template>

<script setup>
const reasons = [
  {
    title: "Desarrollo web a la medida",
    description: "Creamos páginas web funcionales, modernas y adaptadas a las necesidades reales de tu negocio.",
    icon: "💻"
  },
  {
    title: "Velocidad Extrema",
    description: "Sitios optimizados para cargar rápido y ofrecer una mejor experiencia al usuario.",
    icon: "⚡"
  },
  {
    title: "Mobile-First",
    description: "Optimización total para celulares, donde ocurre el 80% de tus ventas.",
    icon: "📱"
  },
  {
    title: "Código Profesional",
    description: "Estructuras limpias, escalables y mantenibles para proyectos serios y duraderos.",
    icon: "🛠️"
  },
  {
    title: "SEO Técnico Real",
    description: "Tu sitio se construye con bases técnicas correctas para facilitar su indexación en buscadores",
    icon: "🔍"
  },
  {
    title: "Acompañamiento",
    description: "Te apoyamos en mejoras, ajustes y crecimiento de tu sitio conforme evolucione tu proyecto.",
    icon: "🤝"
  }
];
</script>

<style scoped>
/* La animación reveal se maneja desde App.vue */
.group:hover p {
  color: #e5e7eb; /* El texto se aclara un poco al pasar el mouse */
  transition: color 0.3s ease;
}
</style>