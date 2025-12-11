<template>
  <div class="documents-container">
    <div class="documents-header">
      <!-- Client Name Display -->
      <div v-if="clientName" class="client-name-section">
        <n-icon :component="UserIcon" size="24" />
        <h2 class="client-name">Bienvenido, {{ clientName }}</h2>
      </div>
      
      <h1 class="documents-title">Mis Documentos</h1>
      <p class="documents-subtitle">Gestiona y visualiza el estado de tus documentos</p>
    </div>

    <n-card class="documents-card" :bordered="false" v-if="!loading">
      <!-- Progress Section -->
      <div class="progress-section">
        <n-progress
          type="line"
          :percentage="uploadProgress"
          :height="12"
          status="success"
          :show-indicator="false"
        />
        <p class="progress-text">
          {{ uploadProgress === 100
            ? '¡Todos los documentos han sido subidos!'
            : `${uploadedCount} de ${totalRequired} documentos listos`
          }}
        </p>
      </div>

      <!-- Document Categories -->
      <n-space vertical size="large" class="documents-list">
        <!-- Identification Documents -->
        <div class="document-category">
          <div class="category-header">
            <n-icon :component="IdIcon" size="24" />
            <h2 class="category-title">Identificación Oficial</h2>
            <n-tag :type="idDocumentsComplete ? 'success' : 'warning'" size="small">
              {{ idDocumentsComplete ? 'Completo' : 'Pendiente' }}
            </n-tag>
          </div>

          <div class="document-items">
            <!-- ID Front -->
            <n-card class="document-item" :bordered="true">
              <div class="document-item-content">
                <div class="document-info">
                  <h3 class="document-name">Frente de la INE/IFE</h3>
                  <n-tag :type="getDocumentTagType(documentsStatus.idDocumentFront)" size="small">
                    {{ getDocumentStatusLabel(documentsStatus.idDocumentFront) }}
                  </n-tag>
                </div>
                <div class="document-actions">
                  <n-icon
                    :component="getDocumentIcon(documentsStatus.idDocumentFront)"
                    :size="32"
                    :color="getDocumentColor(documentsStatus.idDocumentFront)"
                  />
                  <n-button
                    size="small"
                    type="primary"
                    ghost
                    @click="toggleUpload('idDocumentFront')"
                    class="upload-toggle-btn"
                  >
                    {{ expandedUploads.idDocumentFront ? 'Ocultar' : 'Subir/Actualizar' }}
                  </n-button>
                </div>
              </div>
              
              <!-- Upload Section -->
              <!-- Upload Section -->
              <div v-if="expandedUploads.idDocumentFront" class="upload-section">
                <n-upload
                  :file-list="idDocumentFrontFileList"
                  :max="1"
                  accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/jpg,image/png"
                  :on-before-upload="(uploadData: any) => handleFileSelect('idDocumentFront', uploadData)"
                  :show-file-list="false"
                >
                  <n-upload-dragger>
                    <div class="upload-dragger-content">
                      <n-icon :component="UploadIcon" :size="48" />
                      <p class="upload-text">Arrastra un archivo aquí o haz clic para seleccionar</p>
                      <p class="upload-hint">PDF, JPG, PNG (máx. 10MB)</p>
                    </div>
                  </n-upload-dragger>
                </n-upload>
                
                <div v-if="selectedFiles.idDocumentFront" class="selected-file-info">
                  <n-icon :component="FileIcon" :size="20" />
                  <span>{{ selectedFiles.idDocumentFront.name }}</span>
                  <n-button
                    size="tiny"
                    type="error"
                    text
                    @click="clearFile('idDocumentFront')"
                  >
                    Eliminar
                  </n-button>
                </div>
                
                <n-button
                  v-if="selectedFiles.idDocumentFront"
                  type="primary"
                  block
                  :loading="uploading.idDocumentFront"
                  @click="uploadDocument('idDocumentFront', 'officialIdFrontClient')"
                  class="upload-submit-btn"
                >
                  Subir Documento
                </n-button>
              </div>
            </n-card>

            <!-- ID Reverse -->
            <n-card class="document-item" :bordered="true">
              <div class="document-item-content">
                <div class="document-info">
                  <h3 class="document-name">Reverso de la INE/IFE</h3>
                  <n-tag :type="getDocumentTagType(documentsStatus.idDocumentReverse)" size="small">
                    {{ getDocumentStatusLabel(documentsStatus.idDocumentReverse) }}
                  </n-tag>
                </div>
                <div class="document-actions">
                  <n-icon
                    :component="getDocumentIcon(documentsStatus.idDocumentReverse)"
                    :size="32"
                    :color="getDocumentColor(documentsStatus.idDocumentReverse)"
                  />
                  <n-button
                    size="small"
                    type="primary"
                    ghost
                    @click="toggleUpload('idDocumentReverse')"
                    class="upload-toggle-btn"
                  >
                    {{ expandedUploads.idDocumentReverse ? 'Ocultar' : 'Subir/Actualizar' }}
                  </n-button>
                </div>
              </div>
              
              <!-- Upload Section -->
              <!-- Upload Section -->
              <div v-if="expandedUploads.idDocumentReverse" class="upload-section">
                <n-upload
                  :file-list="idDocumentReverseFileList"
                  :max="1"
                  accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/jpg,image/png"
                  :on-before-upload="(uploadData: any) => handleFileSelect('idDocumentReverse', uploadData)"
                  :show-file-list="false"
                >
                  <n-upload-dragger>
                    <div class="upload-dragger-content">
                      <n-icon :component="UploadIcon" :size="48" />
                      <p class="upload-text">Arrastra un archivo aquí o haz clic para seleccionar</p>
                      <p class="upload-hint">PDF, JPG, PNG (máx. 10MB)</p>
                    </div>
                  </n-upload-dragger>
                </n-upload>
                
                <div v-if="selectedFiles.idDocumentReverse" class="selected-file-info">
                  <n-icon :component="FileIcon" :size="20" />
                  <span>{{ selectedFiles.idDocumentReverse.name }}</span>
                  <n-button
                    size="tiny"
                    type="error"
                    text
                    @click="clearFile('idDocumentReverse')"
                  >
                    Eliminar
                  </n-button>
                </div>
                
                <n-button
                  v-if="selectedFiles.idDocumentReverse"
                  type="primary"
                  block
                  :loading="uploading.idDocumentReverse"
                  @click="uploadDocument('idDocumentReverse', 'officialIdReverseClient')"
                  class="upload-submit-btn"
                >
                  Subir Documento
                </n-button>
              </div>
            </n-card>
          </div>
        </div>

        <!-- Supporting Documents -->
        <div class="document-category">
          <div class="category-header">
            <n-icon :component="FolderIcon" size="24" />
            <h2 class="category-title">Documentos de Apoyo</h2>
            <n-tag :type="supportingDocumentsComplete ? 'success' : 'warning'" size="small">
              {{ supportingDocumentsComplete ? 'Completo' : 'Pendiente' }}
            </n-tag>
          </div>

          <div class="document-items">
            <!-- Address Proof -->
            <n-card class="document-item" :bordered="true">
              <div class="document-item-content">
                <div class="document-info">
                  <h3 class="document-name">Comprobante de Domicilio</h3>
                  <n-tag :type="getDocumentTagType(documentsStatus.addressProof)" size="small">
                    {{ getDocumentStatusLabel(documentsStatus.addressProof) }}
                  </n-tag>
                </div>
                <div class="document-actions">
                  <n-icon
                    :component="getDocumentIcon(documentsStatus.addressProof)"
                    :size="32"
                    :color="getDocumentColor(documentsStatus.addressProof)"
                  />
                  <n-button
                    size="small"
                    type="primary"
                    ghost
                    @click="toggleUpload('addressProof')"
                    class="upload-toggle-btn"
                  >
                    {{ expandedUploads.addressProof ? 'Ocultar' : 'Subir/Actualizar' }}
                  </n-button>
                </div>
              </div>
              
              <!-- Upload Section -->
              <!-- Upload Section -->
              <div v-if="expandedUploads.addressProof" class="upload-section">
                <n-upload
                  :file-list="addressProofFileList"
                  :max="1"
                  accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/jpg,image/png"
                  :on-before-upload="(uploadData: any) => handleFileSelect('addressProof', uploadData)"
                  :show-file-list="false"
                >
                  <n-upload-dragger>
                    <div class="upload-dragger-content">
                      <n-icon :component="UploadIcon" :size="48" />
                      <p class="upload-text">Arrastra un archivo aquí o haz clic para seleccionar</p>
                      <p class="upload-hint">PDF, JPG, PNG (máx. 10MB)</p>
                    </div>
                  </n-upload-dragger>
                </n-upload>
                
                <div v-if="selectedFiles.addressProof" class="selected-file-info">
                  <n-icon :component="FileIcon" :size="20" />
                  <span>{{ selectedFiles.addressProof.name }}</span>
                  <n-button
                    size="tiny"
                    type="error"
                    text
                    @click="clearFile('addressProof')"
                  >
                    Eliminar
                  </n-button>
                </div>
                
                <n-button
                  v-if="selectedFiles.addressProof"
                  type="primary"
                  block
                  :loading="uploading.addressProof"
                  @click="uploadDocument('addressProof', 'addressProofClient')"
                  class="upload-submit-btn"
                >
                  Subir Documento
                </n-button>
              </div>
            </n-card>

            <!-- Income Proofs -->
            <n-card
              v-for="(proof, idx) in incomeProofs"
              :key="proof.id || idx"
              class="document-item"
              :bordered="true"
            >
              <div class="document-item-content">
                <div class="document-info">
                  <h3 class="document-name">
                    Comprobante de Ingresos {{ idx + 1 }}
                    <span v-if="proof.month" class="document-meta">
                      ({{ getMonthLabel(proof.month) }})
                    </span>
                  </h3>
                  <n-tag :type="getDocumentTagType(proof.status)" size="small">
                    {{ getDocumentStatusLabel(proof.status) }}
                  </n-tag>
                </div>
                <div class="document-actions">
                  <n-icon
                    :component="getDocumentIcon(proof.status)"
                    :size="32"
                    :color="getDocumentColor(proof.status)"
                  />
                  <n-button
                    size="small"
                    type="primary"
                    ghost
                    @click="toggleIncomeProofUpload(idx)"
                    class="upload-toggle-btn"
                  >
                    {{ expandedUploads[`incomeProof${idx}`] ? 'Ocultar' : 'Subir/Actualizar' }}
                  </n-button>
                </div>
              </div>
              
              <!-- Income Proof Upload Section -->
              <!-- Income Proof Upload Section -->
              <div v-if="expandedUploads[`incomeProof${idx}`]" class="upload-section">
                <n-space vertical size="medium">
                  <!-- Month Selection -->
                  <n-form-item label="Mes del documento">
                    <n-select
                      v-model:value="proof.month"
                      :options="availableMonths"
                      placeholder="Selecciona el mes"
                      clearable
                    />
                  </n-form-item>
                  
                  <!-- Type Selection -->
                  <n-form-item label="Tipo de comprobante">
                    <n-select
                      v-model:value="proof.type"
                      :options="incomeProofTypeOptions"
                      placeholder="Selecciona el tipo"
                      clearable
                    />
                  </n-form-item>
                  
                  <!-- Sequence Number (for payroll slips) -->
                  <n-form-item
                    v-if="proof.type === 'payrollSlipe'"
                    label="Número de Nómina/Recibo"
                  >
                    <n-input-number
                      v-model:value="proof.sequence_number"
                      :min="1"
                      :max="999"
                      placeholder="Número de nómina"
                      class="w-full"
                    />
                  </n-form-item>
                  
                  <!-- File Upload -->
                  <n-upload
                    v-if="proof.month && proof.type && (proof.type !== 'payrollSlipe' || proof.sequence_number)"
                    :file-list="incomeProofFileLists[idx]"
                    :max="1"
                    accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/jpg,image/png"
                    :on-before-upload="(uploadData: any) => handleIncomeProofFileSelect(idx, uploadData)"
                    :show-file-list="false"
                  >
                    <n-upload-dragger>
                      <div class="upload-dragger-content">
                        <n-icon :component="UploadIcon" :size="48" />
                        <p class="upload-text">Arrastra un archivo aquí o haz clic para seleccionar</p>
                        <p class="upload-hint">PDF, JPG, PNG (máx. 10MB)</p>
                      </div>
                    </n-upload-dragger>
                  </n-upload>
                  
                  <div v-else class="upload-hint-box">
                    <n-icon :component="InfoIcon" :size="20" />
                    <span>Selecciona primero el mes y tipo del documento</span>
                  </div>
                  
                  <div v-if="selectedIncomeProofFiles[idx]" class="selected-file-info">
                    <n-icon :component="FileIcon" :size="20" />
                    <span>{{ selectedIncomeProofFiles[idx].name }}</span>
                    <n-button
                      size="tiny"
                      type="error"
                      text
                      @click="clearIncomeProofFile(idx)"
                    >
                      Eliminar
                    </n-button>
                  </div>
                  
                  <n-button
                    v-if="selectedIncomeProofFiles[idx] && proof.month && proof.type"
                    type="primary"
                    block
                    :loading="uploading[`incomeProof${idx}`]"
                    @click="uploadIncomeProof(idx)"
                    class="upload-submit-btn"
                  >
                    Subir Documento
                  </n-button>
                </n-space>
              </div>
            </n-card>
            
            <!-- Add Income Proof Button -->
            <n-card class="document-item add-proof-card" :bordered="true">
              <n-button
                type="primary"
                dashed
                block
                @click="addIncomeProof"
                class="add-proof-btn"
              >
                <template #icon>
                  <n-icon :component="PlusIcon" />
                </template>
                Añadir Comprobante de Ingresos
              </n-button>
            </n-card>
          </div>
        </div>
      </n-space>
    </n-card>

    <!-- Loading State -->
    <n-card v-else class="documents-card" :bordered="false">
      <div class="loading-container">
        <n-spin size="large" />
        <p class="loading-text">Cargando documentos...</p>
      </div>
    </n-card>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, h } from 'vue'
import { useClientStore } from '@/stores/clientStore'
import { useMessage } from 'naive-ui'
import { useRouter } from 'vue-router'

// Add Inter font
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

// Icons
const IdIcon = () => h('svg', {
  xmlns: 'http://www.w3.org/2000/svg',
  width: '24',
  height: '24',
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: '2',
  strokeLinecap: 'round',
  strokeLinejoin: 'round'
}, [
  h('rect', { x: '3', y: '4', width: '18', height: '18', rx: '2', ry: '2' }),
  h('line', { x1: '9', y1: '2', x2: '9', y2: '6' }),
  h('line', { x1: '15', y1: '2', x2: '15', y2: '6' }),
  h('line', { x1: '3', y1: '10', x2: '21', y2: '10' }),
  h('path', { d: 'M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01M16 18h.01' })
])

const FolderIcon = () => h('svg', {
  xmlns: 'http://www.w3.org/2000/svg',
  width: '24',
  height: '24',
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: '2',
  strokeLinecap: 'round',
  strokeLinejoin: 'round'
}, [
  h('path', { d: 'M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z' })
])

const CheckIcon = () => h('svg', {
  xmlns: 'http://www.w3.org/2000/svg',
  width: '24',
  height: '24',
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: '2',
  strokeLinecap: 'round',
  strokeLinejoin: 'round'
}, [
  h('polyline', { points: '20 6 9 17 4 12' })
])

const ClockIcon = () => h('svg', {
  xmlns: 'http://www.w3.org/2000/svg',
  width: '24',
  height: '24',
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: '2',
  strokeLinecap: 'round',
  strokeLinejoin: 'round'
}, [
  h('circle', { cx: '12', cy: '12', r: '10' }),
  h('polyline', { points: '12 6 12 12 16 14' })
])

const XIcon = () => h('svg', {
  xmlns: 'http://www.w3.org/2000/svg',
  width: '24',
  height: '24',
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: '2',
  strokeLinecap: 'round',
  strokeLinejoin: 'round'
}, [
  h('line', { x1: '18', y1: '6', x2: '6', y2: '18' }),
  h('line', { x1: '6', y1: '6', x2: '18', y2: '18' })
])

const UploadIcon = () => h('svg', {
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
  h('path', { d: 'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4' }),
  h('polyline', { points: '17 8 12 3 7 8' }),
  h('line', { x1: '12', y1: '3', x2: '12', y2: '15' })
])

const UserIcon = () => h('svg', {
  xmlns: 'http://www.w3.org/2000/svg',
  width: '24',
  height: '24',
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: '2',
  strokeLinecap: 'round',
  strokeLinejoin: 'round'
}, [
  h('path', { d: 'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2' }),
  h('circle', { cx: '12', cy: '7', r: '4' })
])

const FileIcon = () => h('svg', {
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
  h('path', { d: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z' }),
  h('polyline', { points: '14 2 14 8 20 8' }),
  h('line', { x1: '16', y1: '13', x2: '8', y2: '13' }),
  h('line', { x1: '16', y1: '17', x2: '8', y2: '17' }),
  h('polyline', { points: '10 9 9 9 8 9' })
])

const PlusIcon = () => h('svg', {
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
  h('line', { x1: '12', y1: '5', x2: '12', y2: '19' }),
  h('line', { x1: '5', y1: '12', x2: '19', y2: '12' })
])

const InfoIcon = () => h('svg', {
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
  h('circle', { cx: '12', cy: '12', r: '10' }),
  h('line', { x1: '12', y1: '16', x2: '12', y2: '12' }),
  h('line', { x1: '12', y1: '8', x2: '12.01', y2: '8' })
])

// Types
interface DocumentStatus {
  idDocumentFront: string | null
  idDocumentReverse: string | null
  addressProof: string | null
}

interface IncomeProof {
  id: number | null
  month: number | null
  type: string | null
  status: string | null
  sequence_number: number | null
  file?: File | null
}

// State
const loading = ref(true)
const documentsStatus = ref<DocumentStatus>({
  idDocumentFront: null,
  idDocumentReverse: null,
  addressProof: null
})
const incomeProofs = ref<IncomeProof[]>([])

// Upload state
const expandedUploads = ref<Record<string, boolean>>({})
const selectedFiles = ref<Record<string, File>>({})
const selectedIncomeProofFiles = ref<Record<number, File>>({})
const uploading = ref<Record<string, boolean>>({})
const incomeProofFileLists = ref<Record<number, any[]>>({})

// File lists for upload components
const idDocumentFrontFileList = computed(() => [])
const idDocumentReverseFileList = computed(() => [])
const addressProofFileList = computed(() => [])

// Available months
const availableMonths = computed(() => {
  const months = []
  const currentDate = new Date()
  for (let i = 0; i < 4; i++) {
    const date = new Date(currentDate.getFullYear(), currentDate.getMonth() - i, 1)
    const monthName = date.toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long'
    })
    months.push({
      label: monthName.charAt(0).toUpperCase() + monthName.slice(1),
      value: date.getMonth() + 1
    })
  }
  return months
})

// Income proof type options
const incomeProofTypeOptions = [
  { label: 'Estado de cuenta', value: 'bankStatement' },
  { label: 'Comprobante de nómina', value: 'payrollSlipe' },
  { label: 'Otro', value: 'Others' }
]

// Computed
const totalRequired = computed(() => {
  return 4 // ID front, ID reverse, address proof, and at least one income proof
})

const uploadedCount = computed(() => {
  let count = 0
  if (documentsStatus.value.idDocumentFront === 'validated') count++
  if (documentsStatus.value.idDocumentReverse === 'validated') count++
  if (documentsStatus.value.addressProof === 'validated') count++
  if (incomeProofs.value.some(p => p.status === 'validated')) count++
  return count
})

const uploadProgress = computed(() => {
  return Math.round((uploadedCount.value / totalRequired.value) * 100)
})

const idDocumentsComplete = computed(() => {
  return documentsStatus.value.idDocumentFront === 'validated' &&
    documentsStatus.value.idDocumentReverse === 'validated'
})

const supportingDocumentsComplete = computed(() => {
  return documentsStatus.value.addressProof === 'validated' &&
    incomeProofs.value.some(p => p.status === 'validated')
})

// Get client name for display
const clientName = computed(() => {
  const name = clientStore.client.name || ''
  const lastName = clientStore.client.first_last_name || ''
  if (name && lastName) {
    return `${name} ${lastName}`.trim()
  }
  return name || lastName || ''
})

// Methods
function getDocumentStatusLabel(status: string | null) {
  if (status === 'validated') return 'Validado'
  if (status === 'validating') return 'Validando'
  return 'Pendiente'
}

function getDocumentTagType(status: string | null) {
  if (status === 'validated') return 'success'
  if (status === 'validating') return 'warning'
  return 'default'
}

function getDocumentIcon(status: string | null) {
  if (status === 'validated') return CheckIcon
  if (status === 'validating') return ClockIcon
  return XIcon
}

function getDocumentColor(status: string | null) {
  if (status === 'validated') return '#26e085'
  if (status === 'validating') return '#f59e0b'
  return '#9ca3af'
}

function getMonthLabel(month: number) {
  const months = [
    'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
    'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
  ]
  return months[month - 1] || `Mes ${month}`
}

function toggleUpload(type: string) {
  expandedUploads.value[type] = !expandedUploads.value[type]
}

function toggleIncomeProofUpload(index: number) {
  const key = `incomeProof${index}`
  expandedUploads.value[key] = !expandedUploads.value[key]
}

function handleFileSelect(type: string, uploadData: any) {
  // Naive UI upload callback provides an object with file property
  const file = uploadData?.file || uploadData
  
  // Validate file object
  if (!file || !file.name) {
    if (message) message.error('El archivo seleccionado no es válido')
    return false
  }
  
  // Validate file size (10MB max)
  if (file.size > 10 * 1024 * 1024) {
    if (message) message.error('El archivo es demasiado grande. Máximo 10MB.')
    return false
  }
  
  // Validate file type - be more lenient
  const validExtensions = ['pdf', 'jpg', 'jpeg', 'png']
  const validMimeTypes = ['application/pdf', 'image/jpeg', 'image/jpg', 'image/png']
  
  // Get file extension
  const fileNameParts = file.name.split('.')
  const fileExtension = fileNameParts.length > 1 ? fileNameParts.pop()?.toLowerCase().trim() : null
  
  // Get MIME type
  const fileMimeType = (file.type || '').toLowerCase().trim()
  
  // Check extension
  const isValidExtension = fileExtension ? validExtensions.includes(fileExtension) : false
  
  // Check MIME type (be flexible with variations)
  const isValidMimeType = fileMimeType ? (
    validMimeTypes.includes(fileMimeType) ||
    fileMimeType.startsWith('image/') && (fileMimeType.includes('jpeg') || fileMimeType.includes('jpg') || fileMimeType.includes('png')) ||
    fileMimeType === 'application/pdf'
  ) : false
  
  // Accept file if extension OR MIME type is valid, or if we can't determine type but size is reasonable
  if (!isValidExtension && !isValidMimeType) {
    // Only reject if we have clear type information and it's invalid
    if (fileExtension || fileMimeType) {
      if (message) message.error('Tipo de archivo no válido. Solo se permiten PDF, JPG, JPEG y PNG.')
      return false
    }
  }
  
  selectedFiles.value[type] = file
  return false // Prevent auto upload
}

function handleIncomeProofFileSelect(index: number, uploadData: any) {
  // Naive UI upload callback provides an object with file property
  const file = uploadData?.file || uploadData
  
  // Validate file object
  if (!file || !file.name) {
    if (message) message.error('El archivo seleccionado no es válido')
    return false
  }
  
  // Validate file size (10MB max)
  if (file.size > 10 * 1024 * 1024) {
    if (message) message.error('El archivo es demasiado grande. Máximo 10MB.')
    return false
  }
  
  // Validate file type - be more lenient
  const validExtensions = ['pdf', 'jpg', 'jpeg', 'png']
  const validMimeTypes = ['application/pdf', 'image/jpeg', 'image/jpg', 'image/png']
  
  // Get file extension
  const fileNameParts = file.name.split('.')
  const fileExtension = fileNameParts.length > 1 ? fileNameParts.pop()?.toLowerCase().trim() : null
  
  // Get MIME type
  const fileMimeType = (file.type || '').toLowerCase().trim()
  
  // Check extension
  const isValidExtension = fileExtension ? validExtensions.includes(fileExtension) : false
  
  // Check MIME type (be flexible with variations)
  const isValidMimeType = fileMimeType ? (
    validMimeTypes.includes(fileMimeType) ||
    fileMimeType.startsWith('image/') && (fileMimeType.includes('jpeg') || fileMimeType.includes('jpg') || fileMimeType.includes('png')) ||
    fileMimeType === 'application/pdf'
  ) : false
  
  // Accept file if extension OR MIME type is valid, or if we can't determine type but size is reasonable
  if (!isValidExtension && !isValidMimeType) {
    // Only reject if we have clear type information and it's invalid
    if (fileExtension || fileMimeType) {
      if (message) message.error('Tipo de archivo no válido. Solo se permiten PDF, JPG, JPEG y PNG.')
      return false
    }
  }
  
  selectedIncomeProofFiles.value[index] = file
  if (!incomeProofs.value[index]) {
    incomeProofs.value[index] = {
      id: null,
      month: null,
      type: null,
      status: null,
      sequence_number: null,
      file: file
    }
  } else {
    incomeProofs.value[index].file = file
  }
  return false // Prevent auto upload
}

function clearFile(type: string) {
  delete selectedFiles.value[type]
}

function clearIncomeProofFile(index: number) {
  delete selectedIncomeProofFiles.value[index]
  if (incomeProofs.value[index]) {
    incomeProofs.value[index].file = null
  }
}

async function uploadDocument(type: string, uploadType: string) {
  const file = selectedFiles.value[type]
  if (!file) {
    if (message) message.warning('Por favor, selecciona un archivo')
    return
  }

  // Validate file has a name property
  if (!file || !file.name || typeof file.name !== 'string') {
    if (message) message.error('El archivo seleccionado no es válido. Por favor, selecciona otro archivo.')
    return
  }

  if (!clientStore.client.id) {
    if (message) message.error('No se encontró información del cliente. Por favor, inicia sesión.')
    router.push('/login')
    return
  }

  uploading.value[type] = true
  
  try {
    // Ensure file has all required properties
    const fileToUpload = new File([file], file.name, { type: file.type || 'application/octet-stream' })
    await clientStore.uploadFile(uploadType, fileToUpload)
    if (message) message.success('Documento subido correctamente')
    
    // Clear file and reload documents
    delete selectedFiles.value[type]
    expandedUploads.value[type] = false
    await loadDocuments()
  } catch (error: any) {
    if (message) message.error(error.response?.data?.error || 'Error al subir el documento. Por favor, intenta de nuevo.')
  } finally {
    uploading.value[type] = false
  }
}

async function uploadIncomeProof(index: number) {
  const proof = incomeProofs.value[index]
  
  if (!selectedIncomeProofFiles.value[index]) {
    if (message) message.warning('Por favor, selecciona un archivo')
    return
  }

  if (!proof.month || !proof.type) {
    if (message) message.warning('Por favor, completa el mes y tipo del documento')
    return
  }

  if (proof.type === 'payrollSlipe' && !proof.sequence_number) {
    if (message) message.warning('Por favor, ingresa el número de nómina/recibo')
    return
  }

  if (!clientStore.client.id) {
    if (message) message.error('No se encontró información del cliente. Por favor, inicia sesión.')
    router.push('/login')
    return
  }

  const uploadKey = `incomeProof${index}`
  uploading.value[uploadKey] = true

  try {
    const nuxtApp = useNuxtApp()
    const axios = nuxtApp.$axios as any
    const formData = new FormData()
    
    const file = selectedIncomeProofFiles.value[index]
    const fileExtension = file.name.split('.').pop()
    const newFileName = `incomeProofClient.${fileExtension}`
    const renamedFile = new File([file], newFileName, { type: file.type })

    formData.append('file_type', 'incomeProof')
    formData.append('file', renamedFile)
    formData.append('month', proof.month.toString())
    formData.append('document_type', proof.type)
    if (proof.sequence_number) {
      formData.append('sequence_number', proof.sequence_number.toString())
    }
    formData.append('validated', 'false')

    await axios.post(`/document/${clientStore.client.id}`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      },
      params: {
        type: 'incomeProof'
      }
    })

    if (message) message.success('Comprobante de ingresos subido correctamente')
    
    // Clear file and reload documents
    delete selectedIncomeProofFiles.value[index]
    expandedUploads.value[uploadKey] = false
    await loadDocuments()
  } catch (error: any) {
    if (message) message.error(error.response?.data?.error || 'Error al subir el comprobante. Por favor, intenta de nuevo.')
  } finally {
    uploading.value[uploadKey] = false
  }
}

function addIncomeProof() {
  incomeProofs.value.push({
    id: null,
    month: null,
    type: null,
    status: null,
    sequence_number: null,
    file: null
  })
  const index = incomeProofs.value.length - 1
  toggleIncomeProofUpload(index)
}

async function loadDocuments() {
  loading.value = true
  try {
    // Check if client is logged in
    if (!clientStore.client.id) {
      // Try to get client data
      const clientData = await clientStore.getClient() as any
      if (!clientData?.client_id) {
        if (message) message.warning('No se encontró información del cliente. Por favor, inicia sesión.')
        router.push('/login')
        return
      }
    }

    // Get client documents
    const validation = await clientStore.getClient() as any
    const files = validation?.files || {}
    const { addressProof, officialId_front, officialId_reverse, income_proof_documents } = files

    const getValidationState = (status: string | null | undefined): string | null => {
      if (!status) return null
      return status === 'validated' ? 'validated' : status === 'validating' ? 'validating' : null
    }

    documentsStatus.value = {
      idDocumentFront: getValidationState(officialId_front),
      idDocumentReverse: getValidationState(officialId_reverse),
      addressProof: getValidationState(addressProof)
    }

    // Load income proofs
    if (income_proof_documents && Array.isArray(income_proof_documents)) {
      incomeProofs.value = income_proof_documents.map((doc: any): IncomeProof => ({
        id: doc.id || null,
        month: doc.month || null,
        type: doc.document_type || null,
        status: getValidationState(doc.status),
        sequence_number: doc.sequence_number || null
      }))
    } else {
      incomeProofs.value = []
    }
  } catch (error: any) {
    if (error.response?.status === 404) {
      if (message) message.warning('No se encontró información del cliente. Por favor, inicia sesión.')
      router.push('/login')
    } else {
      if (message) message.error('Error al cargar los documentos. Por favor, intenta de nuevo.')
    }
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  loadDocuments()
})
</script>

<style scoped>
:deep(*) {
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}

.documents-container {
  min-height: 100vh;
  background: linear-gradient(135deg, #f5f7fa 0%, #e8f5e9 100%);
  padding: 2rem 1rem;
  padding-bottom: 4rem;
}

.documents-header {
  text-align: center;
  margin-bottom: 2rem;
  padding-top: 1rem;
}

.client-name-section {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
  padding: 1rem;
  background: linear-gradient(135deg, rgba(47, 255, 150, 0.1) 0%, rgba(38, 224, 133, 0.1) 100%);
  border-radius: 1rem;
  border: 1px solid rgba(38, 224, 133, 0.2);
}

.client-name {
  font-size: 1.25rem;
  font-weight: 600;
  color: #1a1a1a;
  margin: 0;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.documents-title {
  font-size: 2rem;
  font-weight: 800;
  color: #1a1a1a;
  margin: 0 0 0.5rem 0;
  letter-spacing: -0.02em;
}

.documents-subtitle {
  font-size: 1rem;
  color: #6b7280;
  margin: 0;
}

.documents-card {
  max-width: 56rem;
  margin: 0 auto;
  background: white;
  border-radius: 1.5rem;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
}

:deep(.documents-card .n-card__content) {
  padding: 2rem;
}

.progress-section {
  margin-bottom: 2rem;
  padding-bottom: 1.5rem;
  border-bottom: 1px solid #e5e7eb;
}

.progress-text {
  margin-top: 0.75rem;
  text-align: center;
  font-size: 0.875rem;
  color: #6b7280;
}

.documents-list {
  margin-bottom: 2rem;
}

.document-category {
  margin-bottom: 2rem;
}

.category-header {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1rem;
  padding-bottom: 0.75rem;
  border-bottom: 2px solid #e5e7eb;
}

.category-title {
  font-size: 1.25rem;
  font-weight: 600;
  color: #1a1a1a;
  margin: 0;
  flex: 1;
}

.document-items {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1rem;
}

.document-item {
  border-radius: 0.75rem;
  transition: all 0.2s ease;
}

.document-item:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  transform: translateY(-2px);
}

:deep(.document-item .n-card__content) {
  padding: 1rem;
}

.document-item-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.document-info {
  flex: 1;
  min-width: 0;
}

.document-name {
  font-size: 0.9375rem;
  font-weight: 600;
  color: #1a1a1a;
  margin: 0 0 0.5rem 0;
  word-wrap: break-word;
}

.document-meta {
  font-size: 0.75rem;
  color: #6b7280;
  font-weight: 400;
}

.document-actions {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex-shrink: 0;
}

.upload-toggle-btn {
  white-space: nowrap;
}

.upload-section {
  margin-top: 1rem;
  padding-top: 1rem;
  border-top: 1px solid #e5e7eb;
}

.upload-dragger-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  padding: 1rem;
}

.upload-text {
  font-size: 0.875rem;
  color: #6b7280;
  margin: 0;
  text-align: center;
}

.upload-hint {
  font-size: 0.75rem;
  color: #9ca3af;
  margin: 0;
}

.upload-hint-box {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem;
  background: #f3f4f6;
  border-radius: 0.5rem;
  color: #6b7280;
  font-size: 0.875rem;
}

.selected-file-info {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem;
  background: #f0fdf4;
  border-radius: 0.5rem;
  margin-top: 0.75rem;
  font-size: 0.875rem;
  color: #166534;
}

.upload-submit-btn {
  margin-top: 0.75rem;
  height: 2.5rem;
  font-weight: 600;
  border-radius: 0.5rem;
  background: linear-gradient(135deg, #2FFF96 0%, #26e085 100%);
  border: none;
}

:deep(.upload-submit-btn:hover:not(:disabled)) {
  background: linear-gradient(135deg, #26e085 0%, #2FFF96 100%);
}

.add-proof-card {
  border: 2px dashed #d1d5db !important;
  background: #f9fafb;
}

.add-proof-btn {
  height: 3rem;
  font-weight: 600;
  border-radius: 0.75rem;
  background: linear-gradient(135deg, #2FFF96 0%, #26e085 100%);
  border: none;
}

:deep(.add-proof-btn:hover:not(:disabled)) {
  background: linear-gradient(135deg, #26e085 0%, #2FFF96 100%);
}

.loading-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 4rem 2rem;
  gap: 1rem;
}

.loading-text {
  color: #6b7280;
  font-size: 0.875rem;
}

/* Responsive Styles */
@media (max-width: 640px) {
  .documents-container {
    padding: 1rem 0.75rem;
  }

  .documents-header {
    margin-bottom: 1.5rem;
    padding-top: 0.5rem;
  }

  .client-name-section {
    flex-direction: column;
    gap: 0.25rem;
    padding: 0.75rem;
    margin-bottom: 1rem;
  }

  .client-name {
    font-size: 1rem;
    text-align: center;
    flex-direction: column;
    gap: 0.25rem;
  }

  .documents-title {
    font-size: 1.75rem;
  }

  .documents-subtitle {
    font-size: 0.875rem;
  }

  :deep(.documents-card .n-card__content) {
    padding: 1.5rem;
  }

  .category-header {
    flex-wrap: wrap;
    gap: 0.5rem;
  }

  .category-title {
    font-size: 1rem;
  }

  .document-items {
    grid-template-columns: 1fr;
  }

  .document-item-content {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.75rem;
  }

  .document-actions {
    width: 100%;
    justify-content: space-between;
  }

  .upload-section {
    width: 100%;
  }

  :deep(.n-upload-dragger) {
    padding: 1rem 0.5rem;
  }

  .upload-dragger-content {
    padding: 0.5rem;
  }

  .upload-text {
    font-size: 0.75rem;
  }

  .upload-hint {
    font-size: 0.6875rem;
  }
}

@media (min-width: 641px) and (max-width: 1024px) {
  .document-items {
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  }
}

@media (min-width: 1025px) {
  .document-items {
    grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  }
}

/* Upload Dragger Styling */
:deep(.n-upload-dragger) {
  border: 2px dashed #d1d5db;
  border-radius: 0.75rem;
  background: #f9fafb;
  transition: all 0.2s ease;
}

:deep(.n-upload-dragger:hover) {
  border-color: #26e085;
  background: #f0fdf4;
}

:deep(.n-upload-dragger .n-upload-dragger__content) {
  padding: 1.5rem;
}
</style>
