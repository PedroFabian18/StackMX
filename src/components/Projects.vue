<template>
  <section id="proyectos" class="projects-root">
    <div class="projects-container">
      <header class="projects-header">
        <span class="projects-tag">Portafolio</span>
        <h2 class="projects-title">Proyectos realizados</h2>
        <p class="projects-subtitle">
          Soluciones reales desarrolladas para necesidades reales.
        </p>
      </header>

      <div class="carousel-shell">
        <Transition :name="direction === 'next' ? 'project-next' : 'project-prev'" mode="out-in">
          <article :key="activeProject.id" class="project-card">
            <div class="project-copy">
              <div>
                <span class="featured-label">Proyecto destacado</span>
                <p class="project-number">{{ projectCounter }}</p>
                <h3 class="project-name">{{ activeProject.name }}</h3>
                <p class="project-kicker">{{ activeProject.kicker }}</p>
                <p class="project-description">{{ activeProject.description }}</p>

                <div class="project-tags" aria-label="Tecnologías y tipo de proyecto">
                  <span v-for="tag in activeProject.tags" :key="tag" class="project-tag">
                    {{ tag }}
                  </span>
                </div>
              </div>

              <a
                :href="activeProject.url"
                target="_blank"
                rel="noopener noreferrer"
                class="project-button"
              >
                Ver proyecto
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M7 17 17 7M9 7h8v8" />
                </svg>
              </a>
            </div>

            <div class="project-preview-wrap">
              <div class="browser-frame">
                <div class="browser-toolbar">
                  <div class="browser-dots" aria-hidden="true">
                    <span></span><span></span><span></span>
                  </div>
                  <div class="browser-address">puricontrol.com</div>
                  <a
                    :href="activeProject.url"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="browser-open"
                    aria-label="Abrir PuriControl en una nueva pestaña"
                  >
                    ↗
                  </a>
                </div>

                <div class="browser-viewport">
                  <iframe
                    :src="activeProject.previewUrl"
                    :title="`Vista previa de ${activeProject.name}`"
                    loading="lazy"
                    tabindex="-1"
                  ></iframe>
                  <a
                    :href="activeProject.url"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="preview-overlay"
                    :aria-label="`Visitar ${activeProject.name}`"
                  ></a>
                </div>
              </div>

              <div class="preview-caption">
                <span class="status-dot"></span>
                Proyecto publicado
                <span class="caption-divider"></span>
                puricontrol.com
              </div>
            </div>
          </article>
        </Transition>

        <div v-if="projects.length > 1" class="carousel-controls">
          <button type="button" class="carousel-button" aria-label="Proyecto anterior" @click="previousProject">
            ←
          </button>

          <div class="carousel-progress" aria-label="Indicadores del carrusel">
            <button
              v-for="(project, index) in projects"
              :key="project.id"
              type="button"
              class="carousel-dot"
              :class="{ active: index === activeIndex }"
              :aria-label="`Ver proyecto ${index + 1}`"
              @click="goToProject(index)"
            ></button>
          </div>

          <button type="button" class="carousel-button" aria-label="Proyecto siguiente" @click="nextProject">
            →
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed, ref } from 'vue'

const projects = [
  {
    id: 'puricontrol',
    name: 'PuriControl',
    kicker: 'Software para plantas purificadoras de agua',
    description:
      'Sistema desarrollado para administrar las operaciones de una planta purificadora desde un solo lugar: ventas, inventario, clientes, cobranza, reparto, gastos y mantenimiento.',
    tags: ['Software', 'Sistema de gestión', 'Desarrollo a medida'],
    url: 'https://puricontrol.com/',
    previewUrl: 'https://puricontrol.com/'
  }
]

const activeIndex = ref(0)
const direction = ref('next')

const activeProject = computed(() => projects[activeIndex.value])
const projectCounter = computed(
  () => `${String(activeIndex.value + 1).padStart(2, '0')} / ${String(projects.length).padStart(2, '0')}`
)

const nextProject = () => {
  direction.value = 'next'
  activeIndex.value = (activeIndex.value + 1) % projects.length
}

const previousProject = () => {
  direction.value = 'prev'
  activeIndex.value = (activeIndex.value - 1 + projects.length) % projects.length
}

const goToProject = (index) => {
  if (index === activeIndex.value) return
  direction.value = index > activeIndex.value ? 'next' : 'prev'
  activeIndex.value = index
}
</script>

<style scoped>
.projects-root {
  width: 100%;
  scroll-margin-top: 110px;
  padding: 112px 0;
  background:
    radial-gradient(circle at 15% 20%, rgba(245, 132, 53, 0.08), transparent 28%),
    #0d0d0d;
}

.projects-container {
  width: min(1200px, calc(100% - 48px));
  margin: 0 auto;
}

.projects-header {
  text-align: center;
  max-width: 760px;
  margin: 0 auto 56px;
}

.projects-tag {
  display: inline-block;
  color: #f58435;
  font-size: 12px;
  font-weight: 900;
  letter-spacing: 0.34em;
  text-transform: uppercase;
  margin-bottom: 14px;
}

.projects-title {
  margin: 0;
  color: #fff;
  font-size: clamp(2.2rem, 6vw, 4.6rem);
  line-height: 0.98;
  font-weight: 950;
  letter-spacing: -0.055em;
  text-transform: uppercase;
}

.projects-subtitle {
  margin: 22px auto 0;
  color: #8f96a3;
  font-size: 15px;
  line-height: 1.7;
}

.carousel-shell {
  position: relative;
}

.project-card {
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.25fr);
  gap: 54px;
  align-items: stretch;
  overflow: hidden;
  padding: 26px;
  border: 1px solid rgba(255, 255, 255, 0.09);
  border-radius: 36px;
  background:
    linear-gradient(135deg, rgba(255, 255, 255, 0.035), transparent 40%),
    #14171d;
  box-shadow: 0 30px 80px rgba(0, 0, 0, 0.28);
}

.project-copy {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-height: 510px;
  padding: 38px 18px 38px 30px;
}

.featured-label {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  border: 1px solid rgba(245, 132, 53, 0.28);
  border-radius: 999px;
  background: rgba(245, 132, 53, 0.08);
  color: #f58435;
  font-size: 9px;
  font-weight: 900;
  letter-spacing: 0.24em;
  text-transform: uppercase;
}

.featured-label::before {
  content: '';
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #f58435;
  box-shadow: 0 0 14px rgba(245, 132, 53, 0.8);
}

.project-number {
  margin: 34px 0 8px;
  color: #5f6570;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.22em;
}

.project-name {
  margin: 0;
  color: #fff;
  font-size: clamp(2.5rem, 5vw, 4.7rem);
  line-height: 0.95;
  font-weight: 950;
  letter-spacing: -0.055em;
  text-transform: uppercase;
}

.project-kicker {
  margin: 20px 0 0;
  color: #f58435;
  font-size: 12px;
  line-height: 1.5;
  font-weight: 900;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.project-description {
  max-width: 480px;
  margin: 24px 0 0;
  color: #a4aab4;
  font-size: 14px;
  line-height: 1.85;
}

.project-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 9px;
  margin-top: 28px;
}

.project-tag {
  padding: 8px 10px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 8px;
  color: #a9afb9;
  background: rgba(255, 255, 255, 0.025);
  font-size: 8px;
  font-weight: 800;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.project-button {
  width: fit-content;
  display: inline-flex;
  align-items: center;
  gap: 12px;
  margin-top: 40px;
  padding: 15px 20px;
  border-radius: 12px;
  background: #f58435;
  color: #111318;
  text-decoration: none;
  font-size: 10px;
  font-weight: 950;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  transition: transform 0.25s ease, background-color 0.25s ease, box-shadow 0.25s ease;
  box-shadow: 0 10px 30px rgba(245, 132, 53, 0.16);
}

.project-button:hover {
  transform: translateY(-2px);
  background: #ff934a;
  box-shadow: 0 14px 34px rgba(245, 132, 53, 0.24);
}

.project-button svg {
  width: 16px;
  height: 16px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2.2;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.project-preview-wrap {
  min-width: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 14px 0;
}

.browser-frame {
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.11);
  border-radius: 22px;
  background: #090b0f;
  box-shadow: 0 35px 80px rgba(0, 0, 0, 0.45);
  transform: perspective(1200px) rotateY(-1.5deg) rotateX(0.6deg);
  transition: transform 0.35s ease, border-color 0.35s ease;
}

.project-card:hover .browser-frame {
  transform: perspective(1200px) rotateY(0) rotateX(0) translateY(-3px);
  border-color: rgba(245, 132, 53, 0.28);
}

.browser-toolbar {
  height: 48px;
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: 14px;
  padding: 0 16px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.075);
  background: #11141a;
}

.browser-dots {
  display: flex;
  gap: 6px;
}

.browser-dots span {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #3f444e;
}

.browser-dots span:first-child { background: #f58435; }

.browser-address {
  overflow: hidden;
  padding: 7px 12px;
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 8px;
  color: #7e8590;
  background: #0b0d11;
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-align: center;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.browser-open {
  display: grid;
  place-items: center;
  width: 28px;
  height: 28px;
  border-radius: 7px;
  color: #9ca3af;
  text-decoration: none;
  font-size: 16px;
  transition: color 0.2s ease, background-color 0.2s ease;
}

.browser-open:hover {
  color: #fff;
  background: rgba(255, 255, 255, 0.06);
}

.browser-viewport {
  position: relative;
  height: 430px;
  overflow: hidden;
  background:
    radial-gradient(circle at 50% 30%, rgba(245, 132, 53, 0.12), transparent 36%),
    #0d0f13;
}

.browser-viewport iframe {
  display: block;
  width: 100%;
  height: 100%;
  border: 0;
  background: #0d0d0d;
  pointer-events: none;
}

.preview-overlay {
  position: absolute;
  inset: 0;
  z-index: 2;
}

.preview-caption {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  margin-top: 14px;
  color: #6f7681;
  font-size: 8px;
  font-weight: 800;
  letter-spacing: 0.13em;
  text-transform: uppercase;
}

.status-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #34d399;
  box-shadow: 0 0 12px rgba(52, 211, 153, 0.55);
}

.caption-divider {
  width: 1px;
  height: 10px;
  margin: 0 2px;
  background: rgba(255, 255, 255, 0.08);
}

.carousel-controls {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 18px;
  margin-top: 28px;
}

.carousel-button {
  width: 42px;
  height: 42px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 50%;
  color: #fff;
  background: #15181e;
  cursor: pointer;
  transition: border-color 0.2s ease, color 0.2s ease, transform 0.2s ease;
}

.carousel-button:hover {
  transform: translateY(-2px);
  border-color: rgba(245, 132, 53, 0.55);
  color: #f58435;
}

.carousel-progress {
  display: flex;
  align-items: center;
  gap: 7px;
}

.carousel-dot {
  width: 7px;
  height: 7px;
  padding: 0;
  border: 0;
  border-radius: 999px;
  background: #4b505a;
  cursor: pointer;
  transition: width 0.25s ease, background-color 0.25s ease;
}

.carousel-dot.active {
  width: 24px;
  background: #f58435;
}

.project-next-enter-active,
.project-next-leave-active,
.project-prev-enter-active,
.project-prev-leave-active {
  transition: opacity 0.3s ease, transform 0.3s ease;
}

.project-next-enter-from,
.project-prev-leave-to {
  opacity: 0;
  transform: translateX(24px);
}

.project-next-leave-to,
.project-prev-enter-from {
  opacity: 0;
  transform: translateX(-24px);
}

@media (max-width: 900px) {
  .projects-root { padding: 90px 0; }

  .project-card {
    grid-template-columns: 1fr;
    gap: 14px;
    padding: 18px;
    border-radius: 28px;
  }

  .project-copy {
    min-height: auto;
    padding: 28px 18px 20px;
  }

  .project-preview-wrap {
    order: -1;
    padding: 0;
  }

  .browser-viewport { height: 360px; }
}

@media (max-width: 640px) {
  .projects-root {
    padding: 76px 0 86px;
  }

  .projects-container {
    width: calc(100% - 24px);
  }

  .projects-header {
    margin-bottom: 30px;
    padding: 0 6px;
  }

  .projects-title {
    font-size: clamp(2rem, 10vw, 2.8rem);
    line-height: 1.02;
  }

  .projects-subtitle {
    margin-top: 16px;
    font-size: 14px;
    line-height: 1.55;
  }

  .project-card {
    gap: 0;
    padding: 8px;
    border-radius: 24px;
  }

  .project-copy {
    min-width: 0;
    padding: 24px 14px 14px;
  }

  .featured-label {
    padding: 8px 10px;
    font-size: 8px;
    letter-spacing: 0.18em;
  }

  .project-number {
    margin-top: 28px;
  }

  .project-name {
    max-width: 100%;
    font-size: clamp(2rem, 10.6vw, 2.85rem);
    line-height: 0.98;
    letter-spacing: -0.06em;
    overflow-wrap: anywhere;
  }

  .project-kicker {
    margin-top: 18px;
    font-size: 10px;
    line-height: 1.55;
    letter-spacing: 0.1em;
  }

  .project-description {
    margin-top: 20px;
    font-size: 13px;
    line-height: 1.7;
  }

  .project-tags {
    gap: 8px;
    margin-top: 22px;
  }

  .project-tag {
    padding: 8px 9px;
    font-size: 7.5px;
    letter-spacing: 0.1em;
  }

  .project-button {
    width: 100%;
    justify-content: center;
    margin-top: 30px;
    padding: 16px 18px;
  }

  .project-preview-wrap {
    width: 100%;
  }

  .browser-frame {
    width: 100%;
    border-radius: 17px;
    transform: none;
  }

  .browser-toolbar {
    height: 40px;
    grid-template-columns: auto minmax(0, 1fr) auto;
    gap: 8px;
    padding: 0 10px;
  }

  .browser-dots { gap: 5px; }
  .browser-dots span { width: 6px; height: 6px; }

  .browser-address {
    padding: 6px 8px;
    font-size: 8px;
  }

  .browser-open {
    width: 24px;
    height: 24px;
    font-size: 14px;
  }

  /* Miniatura de escritorio dentro del ancho real del teléfono.
     Usamos un viewport virtual de 1280 px y lo escalamos, evitando
     que el sitio se renderice como móvil o quede cortado lateralmente. */
  .browser-viewport {
    height: auto;
    aspect-ratio: 16 / 9;
    overflow: hidden;
  }

  .browser-viewport iframe {
    width: 400%;
    height: 400%;
    transform: scale(0.25);
    transform-origin: top left;
  }

  .preview-caption {
    justify-content: center;
    flex-wrap: wrap;
    gap: 6px;
    margin: 12px 4px 2px;
    font-size: 7px;
    letter-spacing: 0.11em;
  }
}

@media (max-width: 380px) {
  .project-name {
    font-size: clamp(1.85rem, 10vw, 2.35rem);
  }

  .project-kicker {
    font-size: 9px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .browser-frame,
  .project-button,
  .carousel-button,
  .project-next-enter-active,
  .project-next-leave-active,
  .project-prev-enter-active,
  .project-prev-leave-active {
    transition: none;
  }
}
</style>
