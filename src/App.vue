<script setup lang="ts">
import { computed, ref } from 'vue'
import { ArrowDownRight, ArrowUpRight, ArrowUp, Menu, X, Globe2, Github, Mail, Copy, Check, Code2, Layers3, Database, Workflow } from 'lucide-vue-next'
import { content, type Locale } from './data'

const locale = ref<Locale>('zh')
const t = computed(() => content[locale.value])
const menuOpen = ref(false)
const copied = ref(false)
const email = 'wwb1126925@126.com' // TODO: Replace with your real public contact email.

function goTo(id: string) {
  menuOpen.value = false
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}
async function copyEmail() {
  try {
    await navigator.clipboard.writeText(email)
    copied.value = true
    window.setTimeout(() => (copied.value = false), 1800)
  } catch {
    window.location.href = `mailto:${email}`
  }
}
const navIds = ['about', 'skills', 'projects', 'approach', 'contact']
const skillIcons = [Code2, Database, Layers3, Workflow]
</script>

<template>
  <div class="site-shell">
    <header class="topbar">
      <a class="wordmark" href="#home" @click.prevent="goTo('home')"><span class="mark">W.</span><span>WANGBEN<span class="wordmark-dot">/</span></span></a>
      <nav class="desktop-nav" aria-label="Main navigation">
        <button v-for="(item, i) in t.nav" :key="item" @click="goTo(navIds[i])">{{ item }}</button>
      </nav>
      <div class="top-actions">
        <button class="language-toggle" @click="locale = locale === 'zh' ? 'en' : 'zh'" :aria-label="locale === 'zh' ? 'Switch to English' : '切换为中文'">
          <Globe2 :size="15" /><span>{{ locale === 'zh' ? 'EN' : '中文' }}</span>
        </button>
        <button class="menu-toggle" @click="menuOpen = !menuOpen" :aria-label="menuOpen ? 'Close menu' : 'Open menu'">
          <X v-if="menuOpen" :size="20" /><Menu v-else :size="20" />
        </button>
      </div>
    </header>

    <div v-if="menuOpen" class="mobile-menu">
      <button v-for="(item, i) in t.nav" :key="item" @click="goTo(navIds[i])">{{ item }} <ArrowUpRight :size="16" /></button>
    </div>

    <main>
      <section id="home" class="hero section-wrap">
        <div class="hero-meta mono"><span>PORTFOLIO / 2026</span><span class="availability"><i></i>{{ t.availability }}</span></div>
        <div class="hero-grid">
          <div class="hero-copy">
            <p class="eyebrow"><span class="eyebrow-line"></span>{{ t.eyebrow }}</p>
            <h1>{{ t.titleA }}<br>{{ t.titleB }}<br><em>{{ t.titleC }}</em></h1>
            <p class="hero-intro">{{ t.intro }}</p>
            <div class="hero-actions">
              <button class="button button-dark" @click="goTo('projects')">{{ t.cta }} <ArrowDownRight :size="17" /></button>
              <button class="text-link" @click="goTo('contact')">{{ t.contact }} <ArrowUpRight :size="16" /></button>
            </div>
          </div>
          <div class="hero-art" aria-label="Abstract geometric monogram W">
            <div class="art-index mono">FIG. 01 <span>— PERSONAL IDENTITY</span></div>
            <div class="art-grid"></div>
            <div class="art-circle circle-one"></div><div class="art-circle circle-two"></div>
            <div class="art-shape">W<span>.</span></div>
            <div class="art-caption mono"><span>WANGBEN</span><span>SOFTWARE / SYSTEMS / IDEAS</span></div>
            <div class="art-cross cross-a">+</div><div class="art-cross cross-b">+</div>
          </div>
        </div>
        <div class="hero-bottom mono"><span>{{ t.location }}</span><a href="#about" @click.prevent="goTo('about')">SCROLL TO EXPLORE <ArrowDownRight :size="14" /></a><span>01 — 05</span></div>
      </section>

      <section id="about" class="content-section section-wrap">
        <div class="section-kicker mono"><span>{{ t.aboutLabel }}</span><span>PROFILE</span></div>
        <div class="section-main about-layout">
          <h2>{{ t.aboutTitle }}</h2>
          <div class="about-detail"><p>{{ t.aboutText }}</p><div class="stat-grid"><div v-for="stat in t.stats" :key="stat.n" class="stat"><strong>{{ stat.n }}</strong><span>{{ stat.l }}</span></div></div></div>
        </div>
      </section>

      <section id="skills" class="content-section section-wrap tinted">
        <div class="section-kicker mono"><span>{{ t.skillsLabel }}</span><span>TOOLKIT</span></div>
        <div class="section-main">
          <h2 class="section-heading">{{ t.skillsTitle }}</h2>
          <div class="skill-list">
            <article v-for="(skill, i) in t.skills" :key="skill.name" class="skill-row">
              <div class="skill-number mono">0{{ i + 1 }}</div>
              <div class="skill-icon"><component :is="skillIcons[i]" :size="21" :stroke-width="1.6" /></div>
              <h3>{{ skill.name }}</h3><p>{{ skill.items }}</p><ArrowUpRight class="skill-arrow" :size="18" />
            </article>
          </div>
        </div>
      </section>

      <section id="projects" class="content-section section-wrap">
        <div class="section-kicker mono"><span>{{ t.projectsLabel }}</span><span>SELECTED DIRECTIONS</span></div>
        <div class="section-main">
          <div class="projects-heading"><h2>{{ t.projectsTitle }}</h2><p>{{ t.projectNote }}</p></div>
          <div class="project-grid">
            <article v-for="(project, i) in t.projects" :key="project.no" class="project-card">
              <div class="project-top mono"><span>{{ project.no }}</span><span>{{ project.type }}</span></div>
              <div class="project-visual" :class="`visual-${i + 1}`">
                <template v-if="i === 0"><div class="visual-lines"></div><div class="visual-block block-a"></div><div class="visual-block block-b"></div><div class="visual-label mono">PRODUCTION<br>CONTROL</div></template>
                <template v-else-if="i === 1"><div class="warehouse-grid"></div><div class="warehouse-box box-a"></div><div class="warehouse-box box-b"></div><div class="warehouse-box box-c"></div><div class="visual-label mono">INVENTORY<br>FLOW</div></template>
                <template v-else><div class="ai-orbit orbit-a"></div><div class="ai-orbit orbit-b"></div><div class="ai-core">AI</div><div class="visual-label mono">INTELLIGENCE<br>IN MOTION</div></template>
              </div>
              <div class="project-body"><h3>{{ project.title }}</h3><p>{{ project.desc }}</p><div class="tag-list"><span v-for="tag in project.tags" :key="tag">{{ tag }}</span></div></div>
              <div class="project-bottom mono"><span>CONCEPT / ENGINEERING</span><ArrowUpRight :size="17" /></div>
            </article>
          </div>
        </div>
      </section>

      <section id="approach" class="content-section section-wrap tinted">
        <div class="section-kicker mono"><span>{{ t.experienceLabel }}</span><span>PROCESS</span></div>
        <div class="section-main approach-layout">
          <h2>{{ t.experienceTitle }}</h2>
          <div class="timeline">
            <article v-for="item in t.timeline" :key="item.year" class="timeline-item">
              <span class="timeline-year mono">{{ item.year }}</span><div><h3>{{ item.title }}</h3><p>{{ item.desc }}</p></div><ArrowUpRight :size="17" />
            </article>
          </div>
        </div>
      </section>

      <section id="contact" class="contact-section section-wrap">
        <div class="section-kicker mono"><span>{{ t.contactLabel }}</span><span>LET'S TALK</span></div>
        <div class="contact-main">
          <p class="eyebrow"><span class="eyebrow-line"></span>OPEN FOR GOOD IDEAS</p>
          <h2>{{ t.contactTitle }}</h2><p class="contact-copy">{{ t.contactText }}</p>
          <div class="contact-actions"><a class="button button-light" :href="`mailto:${email}`"><Mail :size="17" /> {{ email }} <ArrowUpRight :size="17" /></a><button class="copy-button" @click="copyEmail"><Check v-if="copied" :size="16" /><Copy v-else :size="16" />{{ copied ? t.copied : t.copy }}</button></div>
          <div class="contact-social"><a href="https://github.com/codeInbpm" target="_blank" rel="noreferrer"><Github :size="17" /> GitHub <ArrowUpRight :size="13" /></a><span>{{ t.location }}</span></div>
        </div>
      </section>
    </main>

    <footer class="footer section-wrap"><a class="wordmark footer-mark" href="#home" @click.prevent="goTo('home')"><span class="mark">W.</span><span>WANGBEN<span class="wordmark-dot">/</span></span></a><p>{{ t.footer }}</p><button class="back-top mono" @click="goTo('home')">{{ t.top }} <ArrowUp :size="14" /></button><span class="copyright mono">© 2026 WANGBEN</span></footer>
  </div>
</template>
