<template>
  <header class="fixed top-0 w-full z-[100] px-3 py-3 sm:px-4 sm:py-4 lg:py-6">
    <nav class="container mx-auto bg-[#161920]/90 border border-white/10 backdrop-blur-md rounded-2xl px-4 py-3 sm:px-5 sm:py-3.5 lg:px-6 lg:py-4 flex justify-between items-center shadow-2xl">
      
      <a href="#inicio" class="flex items-center gap-3 group cursor-pointer">
        <img :src="logoUrl" alt="Stack MX Mexicali" class="h-7 sm:h-8 lg:h-9 w-auto transition-transform group-hover:scale-110" />
      </a>
      
      <div class="hidden lg:flex gap-8 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">
        <a href="#servicios" class="hover:text-white transition-colors">Servicios</a>
        <a href="#proyectos" class="hover:text-white transition-colors">Proyectos</a>
        <a href="#porque-elegirnos" class="hover:text-white transition-colors">¿Porque elegirnos?</a>
        <a href="#contacto" class="hover:text-white transition-colors">Contacto</a>
      </div>

      <a 
        href="https://wa.me/526862335255?text=Hola!%20%F0%9F%91%8B%20Vi%20su%20p%C3%A1gina%20web%20y%20me%20interesa%20una%20cotizaci%C3%B3n%20para%20un%20proyecto.%20%C2%BFPodr%C3%ADan%20darme%20m%C3%A1s%20informaci%C3%B3n?" 
        target="_blank"
        class="bg-orange-500 hover:bg-orange-600 text-[#0f1115] font-black px-4 sm:px-5 lg:px-6 py-2 sm:py-2.5 rounded-xl text-[9px] sm:text-[10px] uppercase tracking-[0.14em] sm:tracking-widest transition-all shadow-lg shadow-orange-500/20 whitespace-nowrap"
      >
        Cotizar Proyecto
      </a>
    </nav>
  </header>
</template>

<script setup>
import logoUrl from '../assets/logo.png'
</script>