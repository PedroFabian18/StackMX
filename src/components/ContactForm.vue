<template>
  <section id="contacto" class="container mx-auto px-4 py-24 reveal">
    <div class="max-w-6xl mx-auto bg-[#161920]/60 border border-white/10 rounded-[3rem] overflow-hidden backdrop-blur-2xl shadow-2xl">
      <div class="grid md:grid-cols-2">
        
        <div class="p-8 md:p-16 bg-gradient-to-br from-orange-500/10 to-transparent flex flex-col justify-center">
          <h2 class="text-[10px] font-black uppercase tracking-[0.4em] text-orange-500 mb-4">Contacto Directo</h2>
          <h3 class="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-8 leading-none">
            Inicia tu <br> <span class="text-white/40">Transformación</span> <br> <span class="text-orange-500 mb-4">Digital</span>
          </h3>
          
          <div class="space-y-8">
            </div>
        </div>

        <form @submit.prevent="handleSubmit" class="p-8 md:p-16 space-y-6 bg-white/5">
          <div class="grid grid-cols-1 gap-6">
            <div>
              <label class="text-[10px] font-black uppercase tracking-widest text-gray-500 block mb-2">Nombre Completo</label>
              <input type="text" v-model="form.name" name="name" required 
                class="w-full bg-black/40 border border-white/10 rounded-2xl px-5 py-4 text-sm text-white focus:border-orange-500 outline-none transition-all" 
                placeholder="Ej. Juan Pérez">
            </div>

            <div>
              <label class="text-[10px] font-black uppercase tracking-widest text-gray-500 block mb-2">Correo Electrónico</label>
              <input type="email" v-model="form.email" name="email" required 
                class="w-full bg-black/40 border border-white/10 rounded-2xl px-5 py-4 text-sm text-white focus:border-orange-500 outline-none transition-all" 
                placeholder="juan@empresa.com">
            </div>

            <div>
              <label class="text-[10px] font-black uppercase tracking-widest text-gray-500 block mb-2">Mensaje</label>
              <textarea v-model="form.message" name="message" rows="4" required
                class="w-full bg-black/40 border border-white/10 rounded-2xl px-5 py-4 text-sm text-white focus:border-orange-500 outline-none transition-all resize-none" 
                placeholder="Cuéntanos sobre tu proyecto en Mexicali..."></textarea>
            </div>
          </div>

          <button type="submit" :disabled="status === 'submitting'"
            class="w-full bg-orange-500 hover:bg-orange-600 disabled:bg-gray-700 text-[#0f1115] font-black py-5 rounded-2xl text-xs uppercase tracking-[0.2em] transition-all transform active:scale-95 shadow-xl shadow-orange-500/20">
            {{ status === 'submitting' ? 'Enviando...' : 'Enviar Solicitud' }}
          </button>
          
          <p v-if="status === 'success'" class="text-green-400 text-[10px] font-bold uppercase text-center mt-4">
            ¡Mensaje enviado con éxito! Nos vemos pronto.
          </p>
        </form>

      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'

const form = ref({
  name: '',
  email: '',
  message: ''
})

const status = ref('') // '', 'submitting', 'success', 'error'

const handleSubmit = async () => {
  status.value = 'submitting'
  
  try {
    const response = await fetch("https://formspree.io/f/mlgeyojy", { // <--- PEGA TU ID AQUÍ
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form.value)
    });

    if (response.ok) {
      status.value = 'success'
      form.value = { name: '', email: '', message: '' }
      // El mensaje de éxito desaparecerá después de 5 segundos
      setTimeout(() => status.value = '', 5000)
    } else {
      status.value = 'error'
      alert("Hubo un error al enviar. Inténtalo de nuevo.")
    }
  } catch (error) {
    status.value = 'error'
    alert("Error de conexión.")
  }
}
</script>