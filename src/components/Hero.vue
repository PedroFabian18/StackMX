<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const words = ['Mexicali', 'Baja California', 'Donde sea']
const currentWordIndex = ref(0)
const displayText = ref('')
const isDeleting = ref(false)
const typeSpeed = ref(150)
let typingTimeout = null

const handleTyping = () => {
  const currentFullText = words[currentWordIndex.value]
  if (isDeleting.value) {
    displayText.value = currentFullText.substring(0, displayText.value.length - 1)
    typeSpeed.value = 80 
  } else {
    displayText.value = currentFullText.substring(0, displayText.value.length + 1)
    typeSpeed.value = 150
  }
  if (!isDeleting.value && displayText.value === currentFullText) {
    isDeleting.value = true
    typeSpeed.value = 2000 
  } else if (isDeleting.value && displayText.value === '') {
    isDeleting.value = false
    currentWordIndex.value = (currentWordIndex.value + 1) % words.length
    typeSpeed.value = 500
  }
  typingTimeout = setTimeout(handleTyping, typeSpeed.value)
}

onMounted(() => {
  setTimeout(() => { handleTyping() }, 1000)
})

onUnmounted(() => {
  if (typingTimeout) clearTimeout(typingTimeout)
})
</script>

<template>
  <section class="hero-simple">
    <div class="hero-content">
      <h1 class="hero-title">
        Creamos tu <span class="orange">Página Web</span> <br />
        en <span class="cursor">{{ displayText }}</span>
      </h1>
      
      <p class="hero-p">
        Especialistas en Páginas web, Landing pages, Desarrollo web e Ecommerce.
      </p>
      
      <div class="hero-btn-container">
        <a href="#servicios" class="hero-btn">
          Nuestros Servicios
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero-simple {
  /* Reserva espacio real para la barra fija superior, especialmente en móvil. */
  min-height: 100svh;
  padding: 150px 20px 80px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #0f1115;
  position: relative;
  text-align: center;
}

.hero-title {
  color: #ffffff;
  font-size: 2.5rem;
  font-weight: 900;
  line-height: 1.2;
  text-transform: uppercase;
  margin: 0;
}

.orange { color: #f97316; }

.cursor {
  border-right: 4px solid #f97316;
  padding-right: 5px;
  animation: blink 0.8s step-end infinite;
}

.hero-p {
  color: #9ca3af;
  margin: 30px auto;
  max-width: 600px;
  font-size: 1.1rem;
}

.hero-btn {
  display: inline-block;
  background: #f97316;
  color: white;
  padding: 15px 35px;
  border-radius: 50px;
  text-decoration: none;
  font-weight: bold;
  text-transform: uppercase;
}

@media (max-width: 767px) {
  .hero-simple {
    min-height: 100svh;
    padding: 155px 18px 70px;
    align-items: flex-start;
  }

  .hero-content {
    width: 100%;
    padding-top: 52px;
  }

  .hero-title {
    font-size: clamp(2.15rem, 10vw, 3rem);
    line-height: 1.12;
  }

  .hero-p {
    margin: 28px auto;
    max-width: 340px;
    font-size: 1rem;
    line-height: 1.55;
  }

  .hero-btn {
    width: min(100%, 300px);
    padding: 16px 24px;
  }
}

@media (min-width: 768px) {
  .hero-simple {
    min-height: 80vh;
    padding: 100px 20px;
  }

  .hero-title { font-size: 4.5rem; }
}

@keyframes blink {
  from, to { border-color: transparent }
  50% { border-color: #f97316; }
}
</style>