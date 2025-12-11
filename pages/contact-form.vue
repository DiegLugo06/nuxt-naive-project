<template>
  <div class="contact-form-container">
    <div class="form-header">
      <h1 class="form-title">Registro de cliente</h1>
    </div>

    <n-card class="form-card" :bordered="false">
      <n-form
        ref="formRef"
        :model="formData"
        :rules="rules"
        label-placement="top"
        require-mark-placement="right-hanging"
        size="large"
      >
        <n-space vertical size="large">
          <!-- Nombre -->
          <n-form-item path="name" label="Nombre completo">
            <n-input
              v-model:value="formData.name"
              placeholder="Ingresa tu nombre completo"
              clearable
            />
          </n-form-item>

          <!-- Teléfono -->
          <n-form-item path="phone" label="Teléfono">
            <n-input
              v-model:value="formData.phone"
              placeholder="Ingresa tu teléfono"
              type="tel"
              clearable
              :maxlength="14"
              @input="formatPhone"
            />
          </n-form-item>

          <!-- Correo -->
          <n-form-item path="email" label="Correo electrónico">
            <n-input
              v-model:value="formData.email"
              placeholder="Ingresa tu correo electrónico"
              type="email"
              clearable
            />
          </n-form-item>

          <!-- Dirección -->
          <n-form-item path="street_address" label="Dirección">
            <n-input
              v-model:value="formData.street_address"
              placeholder="Ingresa tu dirección"
              clearable
            />
          </n-form-item>

          <!-- Código Postal -->
          <n-form-item path="zip_code" label="Código Postal">
            <n-input
              v-model:value="formData.zip_code"
              placeholder="Ingresa tu código postal"
              :maxlength="5"
              clearable
              @blur="handleZipCodeBlur"
              @input="handleZipCodeInput"
            />
            <template #feedback>
              <div v-if="loadingNeighborhoods" class="loading-feedback">
                <n-spin size="small" />
                <span>Cargando colonias...</span>
              </div>
              <div v-else-if="zipCodeError" class="error-feedback">
                {{ zipCodeError }}
              </div>
            </template>
          </n-form-item>

          <!-- Colonia -->
          <n-form-item path="suburb_colonia" label="Colonia">
            <n-select
              v-model:value="formData.suburb_colonia"
              :options="neighborhoodOptions"
              placeholder="Selecciona tu colonia"
              filterable
              :disabled="!neighborhoodOptions.length || loadingNeighborhoods"
              clearable
            />
            <template #feedback>
              <div v-if="formData.zip_code && !neighborhoodOptions.length && !loadingNeighborhoods" class="hint-feedback">
                Ingresa un código postal válido para ver las colonias disponibles
              </div>
            </template>
          </n-form-item>
        </n-space>

        <!-- Submit Button -->
        <div class="form-actions">
          <n-button
            type="primary"
            size="large"
            block
            :loading="submitting"
            :disabled="!isFormValid"
            @click="handleSubmit"
            class="submit-button"
          >
            Enviar
          </n-button>
        </div>
      </n-form>

      <!-- Success Message -->
      <n-alert
        v-if="showSuccess"
        type="success"
        title="¡Éxito!"
        class="success-alert"
        closable
        @close="showSuccess = false"
      >
        Tus datos han sido enviados correctamente. Nos pondremos en contacto contigo pronto.
      </n-alert>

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

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useClientStore } from '@/stores/clientStore'
import { useMessage } from 'naive-ui'
import { useRoute, useRouter } from 'vue-router'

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
const route = useRoute()
const router = useRouter()
const formRef = ref(null)

// Form data
const formData = ref({
  name: '',
  phone: '',
  email: '',
  street_address: '',
  zip_code: '',
  suburb_colonia: null
})

// State
const loadingNeighborhoods = ref(false)
const submitting = ref(false)
const showSuccess = ref(false)
const errorMessage = ref('')
const zipCodeError = ref('')

// Validation rules
const rules = {
  name: {
    required: true,
    message: 'El nombre es obligatorio',
    trigger: ['blur', 'input']
  },
  phone: {
    required: true,
    message: 'El teléfono es obligatorio',
    trigger: ['blur', 'input'],
    validator: (rule, value) => {
      if (!value) {
        return new Error('El teléfono es obligatorio')
      }
      const cleanPhone = value.replace(/\D/g, '')
      if (cleanPhone.length < 10) {
        return new Error('El teléfono debe tener al menos 10 dígitos')
      }
      return true
    }
  },
  email: {
    required: true,
    type: 'email',
    message: 'Ingresa un correo electrónico válido',
    trigger: ['blur', 'input']
  },
  street_address: {
    required: true,
    message: 'La dirección es obligatoria',
    trigger: ['blur', 'input']
  },
  zip_code: {
    required: true,
    message: 'El código postal es obligatorio',
    trigger: ['blur', 'input'],
    validator: (rule, value) => {
      if (!value) return false
      return value.length === 5 && /^\d+$/.test(value)
    }
  },
  suburb_colonia: {
    required: true,
    message: 'La colonia es obligatoria',
    trigger: ['blur', 'change']
  }
}

// Computed
const neighborhoodOptions = computed(() => {
  return clientStore.neighborhoods.map((neighborhood) => ({
    label: neighborhood,
    value: neighborhood
  }))
})

const isFormValid = computed(() => {
  const cleanPhone = formData.value.phone?.replace(/\D/g, '') || ''
  return (
    formData.value.name &&
    cleanPhone.length >= 10 &&
    formData.value.email &&
    formData.value.street_address &&
    formData.value.zip_code?.length === 5 &&
    formData.value.suburb_colonia
  )
})

// Methods
function formatPhone(value) {
  // Remove all non-digits
  const digits = value.replace(/\D/g, '')
  
  // Format as (XX) XXXX XXXX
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

async function handleZipCodeInput(value) {
  // Only allow numbers
  formData.value.zip_code = value.replace(/\D/g, '').slice(0, 5)
  
  // Clear colonia when zip code changes
  if (formData.value.suburb_colonia) {
    formData.value.suburb_colonia = null
  }
  
  // Clear error
  zipCodeError.value = ''
}

async function handleZipCodeBlur() {
  const zipCode = formData.value.zip_code
  
  if (!zipCode || zipCode.length !== 5) {
    return
  }

  loadingNeighborhoods.value = true
  zipCodeError.value = ''
  
  try {
    // Update client store zip_code to fetch neighborhoods
    clientStore.client.zip_code = zipCode
    await clientStore.getNeighborhoods(zipCode)
    
    if (clientStore.neighborhoods.length === 0) {
      zipCodeError.value = 'Código postal no encontrado. Por favor, verifica el código.'
    }
  } catch (error) {
    console.error('Error fetching neighborhoods:', error)
    zipCodeError.value = error.response?.data?.error || 'Error al cargar las colonias. Por favor, intenta de nuevo.'
    clientStore.neighborhoods = []
  } finally {
    loadingNeighborhoods.value = false
  }
}

async function handleSubmit() {
  // Validate form
  try {
    await formRef.value?.validate()
  } catch (error) {
    if (message) message.error('Por favor, completa todos los campos correctamente')
    return
  }

  submitting.value = true
  errorMessage.value = ''
  showSuccess.value = false

  try {
    // Update client store with form data
    clientStore.client.name = formData.value.name
    clientStore.client.phone = formData.value.phone.replace(/\D/g, '')
    clientStore.client.email = formData.value.email
    clientStore.client.street_address = formData.value.street_address
    clientStore.client.zip_code = formData.value.zip_code
    clientStore.client.suburb_colonia = formData.value.suburb_colonia

    // Get user_id from client store if available (for logged-in users)
    // Note: In nuxt-naive-project, we don't have useUserStore, so we'll use clientStore
    const user_id = clientStore.client?.id || null

    // Create client using the store method
    const nuxtApp = useNuxtApp()
    const axios = nuxtApp.$axios

    // Format phone number (remove formatting, keep only digits)
    const cleanPhone = formData.value.phone.replace(/\D/g, '')
    
    const clientData = {
      name: formData.value.name,
      phone: cleanPhone.length === 10 ? `+52${cleanPhone}` : cleanPhone,
      email: formData.value.email,
      street_address: formData.value.street_address,
      zip_code: formData.value.zip_code,
      suburb_colonia: formData.value.suburb_colonia,
      flow_process: 'onCreditWeb',
      finva_user_id: 91,
      user_id: user_id || 90  // Default to 90 if no user_id
    }
    
    // Only add user_id if it exists and is valid
    if (user_id && user_id !== 90) {
      clientData.user_id = user_id
    }

    // Call the client creation endpoint
    // Note: FastAPI endpoint is /api/client/cliente based on router prefix
    // baseURL already includes /api, so we use /client/cliente
    const response = await axios.post('/client/cliente', clientData)

    if (response.data) {
      showSuccess.value = true
      if (message) message.success('¡Tus datos han sido enviados correctamente!')
      
      // Redirect to login after successful registration
      setTimeout(() => {
        router.push({
          path: '/login',
          query: {
            email: formData.value.email,
            phone: formData.value.phone
          }
        })
      }, 2000)
    }
  } catch (error) {
    console.error('Error creating client:', error)
    
    if (error.response?.data?.detail?.includes('already exists') || 
        error.response?.data?.error?.includes('already exists')) {
      errorMessage.value = 'Ya existe un cliente con este teléfono o correo electrónico.'
    } else {
      errorMessage.value = error.response?.data?.detail || 
                          error.response?.data?.error || 
                          'Error al enviar los datos. Por favor, intenta de nuevo.'
    }
    
    if (message) message.error(errorMessage.value)
  } finally {
    submitting.value = false
  }
}

function resetForm() {
  formData.value = {
    name: '',
    phone: '',
    email: '',
    street_address: '',
    zip_code: '',
    suburb_colonia: null
  }
  clientStore.neighborhoods = []
  zipCodeError.value = ''
  formRef.value?.restoreValidation()
}

// Pre-fill form if coming from login
onMounted(() => {
  if (route.query.email) {
    formData.value.email = route.query.email
  }
  if (route.query.phone) {
    formData.value.phone = route.query.phone
    // Format the phone if it's already formatted
    if (formData.value.phone && !formData.value.phone.includes('(')) {
      formatPhone(formData.value.phone)
    }
  }
})
</script>

<style scoped>
/* Inter Font - Global */
:deep(*) {
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}

.contact-form-container {
  min-height: 100vh;
  background: linear-gradient(135deg, #f5f7fa 0%, #e8f5e9 100%);
  padding: 2rem 1rem;
  padding-bottom: 4rem;
}

/* Form Header */
.form-header {
  text-align: center;
  margin-bottom: 2rem;
  padding-top: 1rem;
}

.form-title {
  font-size: 2rem;
  font-weight: 800;
  color: #1a1a1a;
  margin: 0 0 0.5rem 0;
  letter-spacing: -0.02em;
}

.form-subtitle {
  font-size: 1rem;
  color: #6b7280;
  margin: 0;
}

/* Form Card */
.form-card {
  max-width: 32rem;
  margin: 0 auto;
  background: white;
  border-radius: 1.5rem;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
}

:deep(.form-card .n-card__content) {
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

:deep(.n-form-item-feedback-wrapper) {
  margin-top: 0.25rem;
}

.loading-feedback {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #6b7280;
  font-size: 0.875rem;
}

.error-feedback {
  color: #ef4444;
  font-size: 0.875rem;
}

.hint-feedback {
  color: #9ca3af;
  font-size: 0.875rem;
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

/* Alerts */
.success-alert,
.error-alert {
  margin-top: 1.5rem;
  border-radius: 0.75rem;
}

/* Responsive */
@media (max-width: 640px) {
  .contact-form-container {
    padding: 1rem 0.75rem;
  }

  .form-title {
    font-size: 1.75rem;
  }

  .form-subtitle {
    font-size: 0.9375rem;
  }

  :deep(.form-card .n-card__content) {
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

