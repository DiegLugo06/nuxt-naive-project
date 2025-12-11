<template>
  <div class="login-container">
    <div class="login-header">
      <h1 class="login-title">Iniciar Sesión</h1>
      <p class="login-subtitle">Ingresa tus datos para acceder a tu cuenta</p>
    </div>

    <n-card class="login-card" :bordered="false">
      <n-form
        ref="formRef"
        :model="formData"
        :rules="rules"
        label-placement="top"
        require-mark-placement="right-hanging"
        size="large"
      >
        <n-space vertical size="large">
          <!-- Email -->
          <n-form-item path="email" label="Correo electrónico">
            <n-input
              v-model:value="formData.email"
              placeholder="Ingresa tu correo electrónico"
              type="email"
              clearable
            >
              <template #prefix>
                <n-icon :component="EmailIcon" />
              </template>
            </n-input>
          </n-form-item>

          <!-- Phone -->
          <n-form-item path="phone" label="Teléfono">
            <n-input
              v-model:value="formData.phone"
              placeholder="Ingresa tu teléfono"
              type="tel"
              clearable
              :maxlength="14"
              @input="formatPhone"
            >
              <template #prefix>
                <n-icon :component="PhoneIcon" />
              </template>
            </n-input>
          </n-form-item>
        </n-space>

        <!-- Submit Button -->
        <div class="form-actions">
          <n-button
            type="primary"
            size="large"
            block
            :loading="loading"
            :disabled="!isFormValid"
            @click="handleLogin"
            class="submit-button"
          >
            <template #icon>
              <n-icon :component="LoginIcon" />
            </template>
            Iniciar Sesión
          </n-button>
        </div>

        <!-- Register Link -->
        <div class="register-link">
          <p class="register-text">
            ¿No tienes una cuenta?
            <NuxtLink to="/contact-form" class="register-link-text">
              Regístrate aquí
            </NuxtLink>
          </p>
        </div>
      </n-form>

      <!-- Error Message -->
      <n-alert
        v-if="errorMessage"
        type="error"
        title="Error"
        class="error-alert"
        closable
        @close="errorMessage = ''"
      >
        {{ errorMessage }}
      </n-alert>
    </n-card>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, h, onMounted } from 'vue'
import { useClientStore } from '@/stores/clientStore'
import { useMessage } from 'naive-ui'
import { useRouter, useRoute } from 'vue-router'

// Add Inter font from Google Fonts
useHead({
  link: [
    {
      rel: 'preconnect',
      href: 'https://fonts.googleapis.com'
    },
    {
      rel: 'preconnect',
      href: 'https://fonts.gstatic.com',
      crossorigin: ''
    },
    {
      rel: 'stylesheet',
      href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap'
    }
  ]
})

// SSR-safe: Only use message on client side
const message = import.meta.client ? useMessage() : null
const clientStore = useClientStore()
const router = useRouter()
const route = useRoute()
const formRef = ref(null)

// Icons
const EmailIcon = () => h('svg', {
  xmlns: 'http://www.w3.org/2000/svg',
  width: '20',
  height: '20',
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: '2',
  strokeLinecap: 'round',
  strokeLinejoin: 'round'
}, [
  h('path', { d: 'M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z' }),
  h('polyline', { points: '22,6 12,13 2,6' })
])

const PhoneIcon = () => h('svg', {
  xmlns: 'http://www.w3.org/2000/svg',
  width: '20',
  height: '20',
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: '2',
  strokeLinecap: 'round',
  strokeLinejoin: 'round'
}, [
  h('path', { d: 'M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z' })
])

const LoginIcon = () => h('svg', {
  xmlns: 'http://www.w3.org/2000/svg',
  width: '20',
  height: '20',
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: '2',
  strokeLinecap: 'round',
  strokeLinejoin: 'round'
}, [
  h('path', { d: 'M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4' }),
  h('polyline', { points: '10 17 15 12 10 7' }),
  h('line', { x1: '15', y1: '12', x2: '3', y2: '12' })
])

// Form data
const formData = ref({
  email: '',
  phone: ''
})

// State
const loading = ref(false)
const errorMessage = ref('')

// Validation rules
const rules = {
  email: {
    required: true,
    type: 'email',
    message: 'Ingresa un correo electrónico válido',
    trigger: ['blur', 'input']
  },
  phone: {
    required: true,
    message: 'El teléfono es obligatorio',
    trigger: ['blur', 'input'],
    validator: (rule: any, value: string) => {
      if (!value) {
        return new Error('El teléfono es obligatorio')
      }
      const cleanPhone = value.replace(/\D/g, '')
      if (cleanPhone.length < 10) {
        return new Error('El teléfono debe tener al menos 10 dígitos')
      }
      return true
    }
  }
}

// Computed
const isFormValid = computed(() => {
  const cleanPhone = formData.value.phone?.replace(/\D/g, '') || ''
  return (
    formData.value.email &&
    /.+@.+\..+/.test(formData.value.email) &&
    cleanPhone.length >= 10
  )
})

// Methods
function formatPhone(value: string) {
  const digits = value.replace(/\D/g, '')
  
  if (digits.length <= 2) {
    formData.value.phone = digits
  } else if (digits.length <= 6) {
    formData.value.phone = `(${digits.slice(0, 2)}) ${digits.slice(2)}`
  } else if (digits.length <= 10) {
    formData.value.phone = `(${digits.slice(0, 2)}) ${digits.slice(2, 6)} ${digits.slice(6)}`
  } else {
    formData.value.phone = `(${digits.slice(0, 2)}) ${digits.slice(2, 6)} ${digits.slice(6, 10)}`
  }
}

async function handleLogin() {
  // Validate form
  try {
    await formRef.value?.validate()
  } catch (error) {
    if (message) message.error('Por favor, completa todos los campos correctamente')
    return
  }

  loading.value = true
  errorMessage.value = ''

  try {
    // Update client store with form data
    const cleanPhone = formData.value.phone.replace(/\D/g, '')
    clientStore.client.email = formData.value.email
    clientStore.client.phone = cleanPhone.length === 10 ? `+52${cleanPhone}` : cleanPhone

    // Validate phone and email
    const validation = await clientStore.validatePhoneAndEmail()
    
    if (validation.status === 'validated') {
      // Client exists, get full client data
      const clientData = await clientStore.getClient()
      
      if (clientData.client_id) {
        // Successfully logged in
        if (message) message.success('¡Bienvenido de nuevo!')
        
        // Redirect to documents page
        router.push('/my-documents')
      } else {
        throw new Error('No se pudo obtener la información del cliente')
      }
    } else {
      // Client doesn't exist or credentials don't match
      errorMessage.value = validation.type === 'email'
        ? 'El correo electrónico no coincide con nuestros registros'
        : validation.type === 'phone'
        ? 'El teléfono no coincide con nuestros registros'
        : 'Las credenciales no son válidas'
      if (message) message.error(errorMessage.value)
    }
  } catch (error: any) {
    console.error('Login error:', error)
    
    if (error.response?.status === 404) {
      // Client doesn't exist, redirect to registration
      if (message) message.info('No encontramos tu cuenta. Te redirigiremos al registro.')
      setTimeout(() => {
        router.push({
          path: '/contact-form',
          query: {
            email: formData.value.email,
            phone: formData.value.phone
          }
        })
      }, 1500)
    } else {
      errorMessage.value = error.response?.data?.error || 'Error al iniciar sesión. Por favor, intenta de nuevo.'
      if (message) message.error(errorMessage.value)
    }
  } finally {
    loading.value = false
  }
}

// Pre-fill form if coming from contact-form
onMounted(() => {
  const route = useRoute()
  if (route.query.email) {
    formData.value.email = route.query.email as string
  }
  if (route.query.phone) {
    formData.value.phone = route.query.phone as string
  }
})
</script>

<style scoped>
/* Inter Font - Global */
:deep(*) {
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}

.login-container {
  min-height: 100vh;
  background: linear-gradient(135deg, #f5f7fa 0%, #e8f5e9 100%);
  padding: 2rem 1rem;
  padding-bottom: 4rem;
}

/* Login Header */
.login-header {
  text-align: center;
  margin-bottom: 2rem;
  padding-top: 1rem;
}

.login-title {
  font-size: 2rem;
  font-weight: 800;
  color: #1a1a1a;
  margin: 0 0 0.5rem 0;
  letter-spacing: -0.02em;
}

.login-subtitle {
  font-size: 1rem;
  color: #6b7280;
  margin: 0;
}

/* Login Card */
.login-card {
  max-width: 28rem;
  margin: 0 auto;
  background: white;
  border-radius: 1.5rem;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
}

:deep(.login-card .n-card__content) {
  padding: 2rem;
}

/* Form Inputs */
:deep(.n-input),
:deep(.n-base-selection) {
  border-radius: 0.75rem;
  border: 2px solid #e5e7eb;
  transition: all 0.2s ease;
}

:deep(.n-input:focus-within),
:deep(.n-base-selection:focus-within) {
  border-color: #26e085;
  box-shadow: 0 0 0 3px rgba(38, 224, 133, 0.1);
}

:deep(.n-form-item-label) {
  font-weight: 600;
  color: #374151;
  font-size: 0.875rem;
  margin-bottom: 0.5rem;
}

/* Form Actions */
.form-actions {
  margin-top: 2rem;
  padding-top: 1.5rem;
  border-top: 1px solid #e5e7eb;
}

.submit-button {
  height: 3rem;
  font-weight: 600;
  font-size: 1rem;
  border-radius: 0.75rem;
  background: linear-gradient(135deg, #2FFF96 0%, #26e085 100%);
  border: none;
  box-shadow: 0 4px 12px rgba(38, 224, 133, 0.3);
}

:deep(.submit-button:hover:not(:disabled)) {
  background: linear-gradient(135deg, #26e085 0%, #2FFF96 100%);
  transform: translateY(-2px);
  box-shadow: 0 6px 16px rgba(38, 224, 133, 0.4);
}

:deep(.submit-button:active:not(:disabled)) {
  transform: translateY(0);
}

:deep(.submit-button:disabled) {
  background: #e5e7eb;
  color: #9ca3af;
  box-shadow: none;
}

/* Register Link */
.register-link {
  margin-top: 1.5rem;
  text-align: center;
}

.register-text {
  font-size: 0.875rem;
  color: #6b7280;
  margin: 0;
}

.register-link-text {
  color: #26e085;
  font-weight: 600;
  text-decoration: none;
  transition: color 0.2s;
}

.register-link-text:hover {
  color: #2FFF96;
  text-decoration: underline;
}

/* Alerts */
.error-alert {
  margin-top: 1.5rem;
  border-radius: 0.75rem;
}

/* Responsive */
@media (max-width: 640px) {
  .login-container {
    padding: 1rem 0.75rem;
  }

  .login-title {
    font-size: 1.75rem;
  }

  .login-subtitle {
    font-size: 0.9375rem;
  }

  :deep(.login-card .n-card__content) {
    padding: 1.5rem;
  }
}

/* Button Styling */
:deep(.n-button--primary-type) {
  background: linear-gradient(135deg, #2FFF96 0%, #26e085 100%) !important;
  border: none !important;
}

:deep(.n-button--primary-type:hover:not(:disabled)) {
  background: linear-gradient(135deg, #26e085 0%, #2FFF96 100%) !important;
}
</style>

