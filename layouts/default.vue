<template>
  <div class="min-h-screen flex flex-col">

    <!-- Spacer to maintain navbar height when fixed -->
    <div 
      v-if="isScrolled" 
      class="navbar-spacer"
      :style="{ height: navbarHeight + 'px' }"
    ></div>

    <!-- FINVA NAVBAR -->
    <header 
      ref="navbarRef"
      :class="['navbar-finva flex flex-col md:flex-row items-center justify-between px-4 md:px-8 py-3 md:py-4 gap-3 md:gap-0', { 'navbar-floating': isScrolled }]"
    >
      <!-- Top Row: Logo + Mobile Menu Toggle + Icons -->
      <div class="flex items-center justify-between w-full md:w-auto">
        <!-- Logo -->
        <NuxtLink to="/marketplace_landing" class="logo-link" @click="mobileMenuOpen = false">
          <img src="/assets/fnv_logo_word.png" class="h-8 md:h-12" alt="Finva Logo" />
        </NuxtLink>

        <!-- Mobile Menu Toggle -->
        <button
          @click="mobileMenuOpen = !mobileMenuOpen"
          class="md:hidden text-white p-2 menu-toggle-button"
          aria-label="Toggle menu"
          :aria-expanded="mobileMenuOpen"
        >
          <svg v-if="!mobileMenuOpen" xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
          <svg v-else xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

      </div>

      <!-- Center Menu (Desktop) / Mobile Menu -->
      <nav 
        :class="[
          'gap-4 md:gap-8 font-medium text-white w-full md:w-auto',
          mobileMenuOpen ? 'flex flex-col' : 'hidden md:flex md:flex-row'
        ]"
      >
        <!-- Login Link (when not logged in) - SSR safe -->
        <NuxtLink 
          v-if="!isLoggedIn" 
          class="nav-link flex items-center gap-1" 
          to="/login" 
          @click="mobileMenuOpen = false"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
          </svg>
          Iniciar Sesión
        </NuxtLink>
        
        <!-- User Menu (when logged in) - SSR safe -->
        <div v-if="isLoggedIn" class="flex items-center gap-2">
          <!-- Client Name -->
          <span class="nav-link text-sm">
            {{ clientName }}
          </span>
          
          <!-- Documents Link -->
          <NuxtLink 
            class="nav-link flex items-center gap-1" 
            to="/my-documents" 
            @click="mobileMenuOpen = false"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Mis Documentos
          </NuxtLink>
          
          <!-- Logout Button -->
          <button
            class="nav-link flex items-center gap-1"
            @click="handleLogout"
            title="Cerrar Sesión"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            Salir
          </button>
        </div>
        <NuxtLink class="nav-link" to="#" @click="mobileMenuOpen = false">Motos</NuxtLink>
        <NuxtLink class="nav-link" to="/marketplace_landing" @click="mobileMenuOpen = false">Marketplace</NuxtLink>
        <NuxtLink class="nav-link" to="/quote-generator" @click="mobileMenuOpen = false">Cotizaciones</NuxtLink>
        <NuxtLink class="nav-link text-finva-secondary" to="#" @click="mobileMenuOpen = false">Créditos</NuxtLink>
        <NuxtLink class="nav-link font-semibold nav-link-ofertas" to="#" @click="mobileMenuOpen = false">
          Ofertas
        </NuxtLink>
        <!-- Marcas Dropdown -->
        <div 
          class="relative nav-link-marcas" 
          @mouseenter="showMarcasDropdown = true" 
          @mouseleave="showMarcasDropdown = false"
          @click.stop
        >
          <button 
            class="nav-link font-medium cursor-pointer flex items-center"
            @click="showMarcasDropdown = !showMarcasDropdown"
          >
            Marcas
            <svg xmlns="http://www.w3.org/2000/svg" class="inline-block h-4 w-4 ml-1 transition-transform" :class="{ 'rotate-180': showMarcasDropdown }" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          <ClientOnly>
            <BrandsModelsDropdown 
              v-if="showMarcasDropdown"
              @close="showMarcasDropdown = false"
            />
            <template #fallback>
              <div></div>
            </template>
          </ClientOnly>
        </div>
      </nav>

      <!-- Search -->
      <div class="flex items-center gap-2 sm:gap-3 md:gap-6 text-white w-full md:w-auto">
        <!-- Finva Search -->
        <div class="flex-1 md:flex-initial md:w-64 min-w-0 search-container">
          <ClientOnly>
            <n-input
              round
              placeholder="Buscar motocicletas"
              size="large"
              class="w-full max-w-full finva-search-input"
            >
              <template #prefix>
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </template>
            </n-input>
            <template #fallback>
              <div class="w-full max-w-full h-10 bg-white/10 rounded-full flex items-center px-4">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-white/70" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </template>
          </ClientOnly>
        </div>
      </div>
    </header>

    <!-- PAGE CONTENT -->
    <main>
      <slot />
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, nextTick, computed } from 'vue'
import { useClientStore } from '@/stores/clientStore'

// Debug: Log during SSR to identify issues
if (import.meta.server) {
  console.log('[SSR Debug] Layout default.vue script setup starting')
}

// SSR-safe: Always initialize clientStore, but handle errors gracefully
let clientStore = null
try {
  clientStore = useClientStore()
  // Ensure client property exists even if it's empty
  if (clientStore && !clientStore.client) {
    clientStore.client = {}
  }
  if (import.meta.server) {
    console.log('[SSR Debug] ClientStore initialized:', {
      hasClient: !!clientStore?.client,
      clientId: clientStore?.client?.id,
      clientKeys: clientStore?.client ? Object.keys(clientStore.client) : []
    })
  }
} catch (error) {
  console.error('[SSR Debug] Error initializing ClientStore:', error)
  // Create a minimal fallback store structure
  clientStore = {
    client: {}
  }
}

const isScrolled = ref(false)
const mobileMenuOpen = ref(false)
const navbarRef = ref(null)
const navbarHeight = ref(80) // Default height, will be measured
const showMarcasDropdown = ref(false)

// Check if user is logged in
const isLoggedIn = computed(() => {
  // SSR-safe: ensure clientStore exists and has valid structure
  try {
    if (!clientStore) {
      return false
    }
    if (!clientStore.client) {
      return false
    }
    return !!(clientStore.client.id)
  } catch (error) {
    console.error('[SSR Debug] Error in isLoggedIn computed:', error)
    return false
  }
})

// Get client name for display
const clientName = computed(() => {
  // SSR-safe: ensure clientStore exists and has valid structure
  try {
    if (!clientStore || !clientStore.client) {
      return 'Usuario'
    }
    const name = clientStore.client.name || ''
    const lastName = clientStore.client.first_last_name || ''
    if (name && lastName) {
      return `${name} ${lastName}`.trim()
    }
    return name || lastName || 'Usuario'
  } catch (error) {
    console.error('[SSR Debug] Error in clientName computed:', error)
    return 'Usuario'
  }
})

// Handle logout
const handleLogout = () => {
  if (import.meta.server) return // Don't run on server
  
  // Reset client store (preserve phone and email if resetStore exists)
  if (clientStore && clientStore.resetStore) {
    const { phone, email } = clientStore.client || {}
    clientStore.resetStore()
    // Optionally preserve phone/email for easier re-login
    // clientStore.client.phone = phone
    // clientStore.client.email = email
  } else if (clientStore && clientStore.client) {
    // Manual reset if resetStore doesn't exist
    clientStore.client.id = null
    clientStore.client.name = ''
    clientStore.client.first_last_name = ''
  }
  
  // Close mobile menu
  mobileMenuOpen.value = false
  
  // Redirect to login
  navigateTo('/login')
}

// Throttle function for performance (only on client)
const throttle = (func, limit) => {
  let inThrottle
  return function() {
    const args = arguments
    const context = this
    if (!inThrottle) {
      func.apply(context, args)
      inThrottle = true
      setTimeout(() => inThrottle = false, limit)
    }
  }
}

const handleScroll = () => {
  if (import.meta.client && window) {
    isScrolled.value = window.scrollY > 50
  }
}

const measureNavbarHeight = () => {
  if (import.meta.client && navbarRef.value) {
    navbarHeight.value = navbarRef.value.offsetHeight
  }
}

// Store throttled functions in refs so they can be accessed in onUnmounted
const throttledScroll = ref(null)
const throttledResize = ref(null)

onMounted(() => {
  if (import.meta.client && window) {
    // Define throttled functions only on client side
    throttledScroll.value = throttle(handleScroll, 16) // ~60fps
    throttledResize.value = throttle(measureNavbarHeight, 100) // 10fps for resize
    
    window.addEventListener('scroll', throttledScroll.value, { passive: true })
    handleScroll() // Check initial scroll position
    
    nextTick(() => {
      measureNavbarHeight()
      // Re-measure on resize (throttled)
      window.addEventListener('resize', throttledResize.value, { passive: true })
    })
  }
})

onUnmounted(() => {
  if (import.meta.client && window && throttledScroll.value && throttledResize.value) {
    window.removeEventListener('scroll', throttledScroll.value)
    window.removeEventListener('resize', throttledResize.value)
  }
})
</script>

<style>
:root {
--brand-green-light: #2FFF96;
--brand-green-dark: #26e085;
--text-dark: #1d4e39;
--eerie-black: #242424;
--background-light: #f7fcf9;
--border-light: #e5e7eb;
--finva-primary: var(--brand-green-dark);
--finva-primary-light: var(--brand-green-light);
--finva-info: #38bdf8;
--finva-success: #10b981;
--finva-warning: #fbbf24;
--finva-danger: #ef4444;
--finva-secondary: #9ca3af;
--finva-text-muted: #6b7280;
}

html, body {
background-color: var(--background-light);
font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
overflow-x: hidden;
max-width: 100vw;
}

body {
position: relative;
}

.navbar-finva {
background-color: var(--eerie-black) !important;
box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1), 
            width 0.3s cubic-bezier(0.4, 0, 0.2, 1),
            border-radius 0.3s cubic-bezier(0.4, 0, 0.2, 1);
will-change: transform;
contain: layout style paint;
}

.navbar-spacer {
width: 100%;
flex-shrink: 0;
}

.navbar-finva.navbar-floating {
position: fixed;
top: 8px;
left: 50%;
transform: translateX(-50%);
width: calc(100% - 16px);
max-width: 1400px;
border-radius: 12px;
box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
z-index: 1000;
/* Reduced backdrop-filter for better performance */
backdrop-filter: blur(5px);
-webkit-backdrop-filter: blur(5px);
background-color: rgba(36, 36, 36, 0.98) !important;
will-change: transform;
}

@media (max-width: 640px) {
.navbar-finva.navbar-floating {
width: calc(100% - 8px);
top: 4px;
}
}

@media (min-width: 768px) {
.navbar-finva.navbar-floating {
top: 16px;
width: calc(100% - 32px);
}
}

.navbar-finva .navbar-brand,
.navbar-finva .nav-link {
font-weight: 500;
color: #ffffff !important;
transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
position: relative;
padding: 0.5rem 0.75rem;
border-radius: 0.5rem;
display: inline-block;
}

.navbar-finva .nav-link::after {
content: '';
position: absolute;
bottom: 0.25rem;
left: 50%;
transform: translateX(-50%) scaleX(0);
width: 0;
height: 2px;
background: linear-gradient(90deg, var(--brand-green-light), var(--brand-green-dark));
border-radius: 2px;
transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

/* Hover effects only for devices that support hover */
@media (hover: hover) and (pointer: fine) {
.navbar-finva .nav-link:hover {
color: var(--brand-green-light) !important;
background-color: rgba(47, 255, 150, 0.1);
transform: translateY(-1px);
}

.navbar-finva .nav-link:hover::after {
width: 80%;
transform: translateX(-50%) scaleX(1);
}

/* Ofertas hover - only applies on actual hover, not default state */
.navbar-finva .nav-link-ofertas:hover {
color: var(--brand-green-light) !important;
background-color: rgba(47, 255, 150, 0.2) !important;
transform: translateY(-1px) !important;
box-shadow: 0 2px 8px rgba(47, 255, 150, 0.2) !important;
}

.navbar-finva .nav-link-ofertas:hover::after {
display: block !important;
width: 80% !important;
opacity: 1 !important;
transform: translateX(-50%) scaleX(1) !important;
}

.navbar-finva .nav-link.text-finva-secondary:hover {
color: var(--brand-green-light) !important;
}
}

.navbar-finva .nav-link.active {
color: var(--brand-green-light) !important;
font-weight: 600;
background-color: rgba(47, 255, 150, 0.15);
}

.navbar-finva .nav-link.active::after {
width: 80%;
transform: translateX(-50%) scaleX(1);
}

/* Ensure Ofertas is not active by default unless it actually is */
.navbar-finva .nav-link-ofertas:not(.active) {
background-color: transparent !important;
}

/* Ofertas link special styling - default state (green text, no background, no hover effects) */
.navbar-finva .nav-link-ofertas {
color: var(--brand-green-light) !important;
background-color: transparent !important;
transform: none !important;
box-shadow: none !important;
}

.navbar-finva .nav-link-ofertas::after {
display: none !important;
width: 0 !important;
opacity: 0 !important;
}

/* Mobile touch feedback */
@media (hover: none) and (pointer: coarse) {
.navbar-finva .nav-link:active {
color: var(--brand-green-light) !important;
background-color: rgba(47, 255, 150, 0.15);
transform: scale(0.98);
}

.navbar-finva .nav-link-ofertas:active {
background-color: rgba(47, 255, 150, 0.25);
}

.navbar-finva .nav-link.text-finva-secondary:active {
color: var(--brand-green-light) !important;
}
}

.text-finva-secondary {
color: var(--finva-secondary);
}

/* Mobile responsive fixes */
@media (max-width: 767px) {
.navbar-finva nav.hidden {
display: none !important;
}

.navbar-finva nav:not(.hidden) {
display: flex !important;
}

.navbar-finva {
padding-left: 0.75rem;
padding-right: 0.75rem;
}

.navbar-finva .nav-link {
font-size: 0.875rem;
padding: 0.5rem 0.75rem;
-webkit-tap-highlight-color: transparent;
}

.navbar-finva .nav-link::after {
bottom: 0.125rem;
}

/* Mobile menu link styling */
@media (max-width: 767px) {
.navbar-finva .nav-link {
width: 100%;
text-align: left;
padding: 0.75rem 1rem;
border-radius: 0.5rem;
}

.navbar-finva .nav-link::after {
display: none;
}

.navbar-finva .nav-link.active::after {
display: block;
}
}
}

@media (min-width: 768px) {
  .navbar-finva nav {
    display: flex !important;
  }
}

/* Logo Link Styling */
.logo-link {
  display: inline-block;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  cursor: pointer;
  border-radius: 0.5rem;
  padding: 0.25rem;
  -webkit-tap-highlight-color: transparent;
}

.logo-link:hover {
  transform: scale(1.05);
  opacity: 0.9;
}

.logo-link:active {
  transform: scale(0.98);
}

.logo-link img {
  transition: filter 0.3s ease;
}

.logo-link:hover img {
  filter: brightness(1.1);
}

/* Prevent content overflow */
main {
max-width: 100%;
overflow-x: hidden;
}

/* Enhanced Search Input Styling */
.search-container {
position: relative;
}

.finva-search-input :deep(.n-input__input-el) {
background-color: rgba(255, 255, 255, 0.1) !important;
border: 1px solid rgba(255, 255, 255, 0.2) !important;
color: white !important;
transition: all 0.3s ease;
}

.finva-search-input :deep(.n-input__input-el::placeholder) {
color: rgba(255, 255, 255, 0.6) !important;
}

.finva-search-input :deep(.n-input__input-el):focus {
background-color: rgba(255, 255, 255, 0.15) !important;
border-color: var(--brand-green-light) !important;
box-shadow: 0 0 0 2px rgba(47, 255, 150, 0.2) !important;
}

.finva-search-input :deep(.n-input__prefix) {
color: rgba(255, 255, 255, 0.7);
transition: color 0.3s ease;
}

.finva-search-input :deep(.n-input__input-el):focus ~ .n-input__prefix,
.finva-search-input:focus-within :deep(.n-input__prefix) {
color: var(--brand-green-light);
}

/* Menu Toggle Button */
.menu-toggle-button {
transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
border-radius: 0.5rem;
-webkit-tap-highlight-color: transparent;
}

.menu-toggle-button:hover {
background-color: rgba(255, 255, 255, 0.1);
color: var(--brand-green-light);
}

.menu-toggle-button:active {
transform: scale(0.95);
}

.menu-toggle-button svg {
transition: transform 0.3s ease;
}

.menu-toggle-button:hover svg {
  transform: rotate(90deg);
}

/* Marcas Dropdown Styling */
.nav-link-marcas {
  position: relative;
}

.nav-link-marcas .nav-link {
  display: flex;
  align-items: center;
}

@media (max-width: 767px) {
  .nav-link-marcas {
    width: 100%;
  }
  
  .nav-link-marcas .nav-link {
    width: 100%;
    text-align: left;
  }
}
</style>

