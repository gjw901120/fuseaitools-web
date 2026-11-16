<template>
  <div class="omnihuman-tool">
    <div class="tool-header">
      <div class="tool-avatar">
        <img src="/tools-logo/Omnihuman.png" alt="Omnihuman" />
      </div>
      <div class="tool-details">
        <h3>Omnihuman</h3>
        <p class="tool-description">Omnihuman is ByteDance's audio-driven digital human model. Upload a portrait or source image and a voice track, and it lip-syncs the character to your audio. 1.5 Portrait Animation drives short talking heads (audio under 60s); 2.0 Audio to Video handles longer tracks (4–300s). Billed per second of audio.</p>
      </div>
    </div>

    <div class="mode-tabs-wrap">
      <div class="mode-tabs">
        <div
          class="mode-tab"
          :class="{ active: mode === 'omnihuman-1-5' }"
          @click="goToTab('omnihuman-1-5')"
        >
          <i class="fas fa-user-astronaut"></i>
          <span>1.5 Portrait Animation</span>
        </div>
        <div
          class="mode-tab"
          :class="{ active: mode === 'omnihuman-2-0' }"
          @click="goToTab('omnihuman-2-0')"
        >
          <i class="fas fa-wave-square"></i>
          <span>2.0 Audio to Video</span>
        </div>
      </div>
    </div>

    <div class="main-content">
      <div class="config-panel">
        <div class="config-header">
          <h4 class="panel-title">Configuration</h4>
        </div>
        <form class="config-form" @submit.prevent="generate">
          <fieldset class="config-fieldset" :disabled="isGenerating || isDetailView">
            <!-- Portrait / source image -->
            <div class="form-group">
              <label class="form-label">
                {{ is15 ? 'Portrait Image' : 'Source Image' }} <span class="required">*</span>
              </label>
              <UploadImage :readonly="isDetailView"
                ref="imageUploadRef"
                :input-id="'omnihuman-image-' + mode"
                label=""
                upload-text="Click to upload image"
                upload-hint="JPEG, PNG, WebP; max 10MB"
                :max-files="1"
                :max-file-size="10 * 1024 * 1024"
                accept="image/jpeg,image/png,image/webp"
                :multiple="false"
                @update:files="handleImageFile"
              />
              <span v-if="isUploadingImage" class="form-hint">Uploading...</span>
              <div v-if="isDetailView && formData.imageUrl" class="detail-ref-urls">
                <span class="form-label">Input image (this task)</span>
                <div class="detail-ref-urls-links">
                  <a :href="formData.imageUrl" target="_blank" rel="noopener noreferrer" class="detail-ref-link">Open image</a>
                </div>
              </div>
            </div>

            <!-- Audio (required, drives duration + billing) -->
            <div class="form-group">
              <label class="form-label">Audio Track <span class="required">*</span></label>
              <input ref="audioInput" type="file" accept="audio/mpeg,audio/wav,audio/x-wav,audio/aac,audio/mp4,audio/ogg" class="file-input-hidden" @change="handleAudioFile" />
              <div class="upload-area" @click="audioInput && audioInput.click()">
                <span v-if="isUploadingAudio">Uploading...</span>
                <span v-else-if="formData.audioUrl">Audio uploaded · {{ durationLabel }}</span>
                <span v-else>Click to upload audio ({{ is15 ? 'under 60s' : '4–300s' }}, MP3/WAV/AAC/OGG)</span>
              </div>
              <p class="form-hint">Duration is read from the audio and is the billing basis.</p>
              <div v-if="isDetailView && formData.audioUrl" class="detail-ref-urls">
                <span class="form-label">Input audio (this task)</span>
                <audio :src="formData.audioUrl" controls preload="metadata" class="detail-ref-audio"></audio>
              </div>
            </div>

            <!-- Duration (auto from audio, adjustable) -->
            <div class="form-group">
              <label class="form-label">Duration (seconds)</label>
              <input type="number" v-model.number="formData.duration" class="form-input" :min="durationMin" :max="durationMax" step="1" :placeholder="`e.g. ${is15 ? 10 : 30}`" />
              <p class="form-hint">Allowed range {{ durationMin }}–{{ durationMax }}s. Billed per second.</p>
            </div>

            <!-- Mask images (1.5 only) -->
            <div class="form-group" v-if="is15">
              <label class="form-label">Mask Images (optional, up to 5)</label>
              <UploadImage :readonly="isDetailView"
                ref="maskUploadRef"
                input-id="omnihuman-mask-upload"
                label=""
                upload-text="Click to upload masks"
                upload-hint="Steer which regions animate; up to 5 images"
                :max-files="5"
                :max-file-size="10 * 1024 * 1024"
                accept="image/jpeg,image/png,image/webp"
                :multiple="true"
                @update:files="handleMaskFiles"
              />
              <span v-if="isUploadingMask" class="form-hint">Uploading...</span>
            </div>

            <!-- Prompt (optional, ≤300) -->
            <div class="form-group">
              <label for="omnihuman-prompt" class="form-label">Prompt (optional)</label>
              <textarea
                id="omnihuman-prompt"
                v-model="formData.prompt"
                class="form-input"
                rows="3"
                placeholder="Optional motion/expression guidance (max 300 characters)"
                :maxlength="300"
              ></textarea>
              <div class="char-count" v-if="formData.prompt">{{ formData.prompt.length }}/300</div>
            </div>

            <!-- Resolution (1.5 only) -->
            <div class="form-group" v-if="is15">
              <label class="form-label">Output Resolution</label>
              <div class="tab-group">
                <button type="button" class="tab-option" :class="{ active: formData.outputResolution === '720' }" @click="formData.outputResolution = '720'">720</button>
                <button type="button" class="tab-option" :class="{ active: formData.outputResolution === '1080' }" @click="formData.outputResolution = '1080'">1080</button>
              </div>
            </div>

            <!-- Fast mode (1.5 only) -->
            <div class="form-group" v-if="is15">
              <label class="form-label">Fast Mode</label>
              <div class="tab-group">
                <button type="button" class="tab-option" :class="{ active: !formData.peFastMode }" @click="formData.peFastMode = false">Off</button>
                <button type="button" class="tab-option" :class="{ active: formData.peFastMode }" @click="formData.peFastMode = true">On</button>
              </div>
              <p class="form-hint">Fast mode trades some fidelity for quicker drafts.</p>
            </div>

            <!-- Seed (1.5 only) -->
            <div class="form-group" v-if="is15">
              <label class="form-label">Seed (optional)</label>
              <input type="number" v-model.number="formData.seed" class="form-input" placeholder="Leave empty for random" />
            </div>

            <!-- Watermark (2.0 only) -->
            <div class="form-group" v-if="!is15">
              <label class="form-label">Watermark</label>
              <div class="tab-group">
                <button type="button" class="tab-option" :class="{ active: !formData.enableWatermark }" @click="formData.enableWatermark = false">Off</button>
                <button type="button" class="tab-option" :class="{ active: formData.enableWatermark }" @click="formData.enableWatermark = true">On</button>
              </div>
            </div>

            <div class="form-actions">
              <button type="submit" class="btn-primary" :disabled="!canGenerate || isGenerating || isDetailView">
                <i v-if="isGenerating" class="fas fa-spinner fa-spin"></i>
                <i v-else class="fas fa-play"></i>
                <span v-if="isGenerating">Generating...</span>
                <span v-else>
                  Generate Video
                  <span v-if="priceText" class="price-tag">{{ priceText }}</span>
                </span>
              </button>
            </div>
          </fieldset>
        </form>
      </div>

      <div class="result-panel">
        <div v-if="isDetailView && Number(detailData?.status) === 3" class="detail-failure-state">
          <div class="failure-icon"><i class="fas fa-exclamation-circle"></i></div>
          <p class="failure-message">Generation failed. You can try again with different parameters.</p>
        </div>
        <div v-else-if="isDetailView && (!detailData || [0, 1].includes(Number(detailData.status)))" class="detail-loading-state">
          <i class="fas fa-spinner fa-spin detail-spinner"></i>
          <p>Generating...</p>
        </div>
        <div v-else-if="displayResult?.videoUrl" class="video-result">
          <div class="video-player">
            <video :src="displayResult.videoUrl" controls preload="metadata" class="video-element"></video>
          </div>
          <div class="video-actions">
            <button @click="downloadVideo" class="action-btn">
              <i class="fas fa-download"></i> Download
            </button>
          </div>
        </div>
        <div v-else class="empty-state">
          <h4>No video generated yet</h4>
          <p>Upload an image and audio, then click "Generate Video" to start.</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, watch, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import UploadImage from './common/UploadImage.vue'
import { useToast } from '~/composables/useToast'
import { useApi } from '~/composables/useApi'
import { useRecordPolling } from '~/composables/useRecordPolling'
import { useModelPrice } from '~/composables/useModelPrice'

const router = useRouter()
const route = useRoute()
const { showError } = useToast()
const { post } = useApi()
const { fetchRecordDetailOnce, pollRecordByStatus } = useRecordPolling()
const { fetchPrices, getPrice, formatCredits, discount } = useModelPrice()
const batchUploadUrl = useBatchUploadUrl()

const modeTabToPath = {
  'omnihuman-1-5': '/home/omnihuman/1-5',
  'omnihuman-2-0': '/home/omnihuman/2-0'
}
const pathToMode = {
  '/home/omnihuman/1-5': 'omnihuman-1-5',
  '/home/omnihuman/2-0': 'omnihuman-2-0'
}

const mode = ref('omnihuman-1-5')
const is15 = computed(() => mode.value === 'omnihuman-1-5')
const durationMin = computed(() => (is15.value ? 1 : 4))
const durationMax = computed(() => (is15.value ? 59 : 300))

function goToTab(m) {
  mode.value = m
  router.push(modeTabToPath[m] || modeTabToPath['omnihuman-1-5'])
}

watch(() => route.path, (path) => {
  const m = pathToMode[path]
  if (m && mode.value !== m) mode.value = m
}, { immediate: true })

const formData = reactive({
  prompt: '',
  imageUrl: '',
  maskUrls: [],
  audioUrl: '',
  duration: null,
  outputResolution: '1080',
  peFastMode: false,
  seed: null,
  enableWatermark: true
})

onMounted(() => { fetchPrices() })

const imageUploadRef = ref(null)
const maskUploadRef = ref(null)
const audioInput = ref(null)
const isUploadingImage = ref(false)
const isUploadingMask = ref(false)
const isUploadingAudio = ref(false)
const result = ref(null)
const isGenerating = ref(false)
const routeRecordId = computed(() => route.query['record-id'] || '')
const isDetailView = computed(() => !!routeRecordId.value)
const detailData = ref(null)

const durationLabel = computed(() => {
  const d = Number(formData.duration)
  return d > 0 ? `${d}s` : 'duration pending'
})

function fillFormFromOriginalData(o) {
  if (!o || typeof o !== 'object') return
  if (o.prompt != null) formData.prompt = String(o.prompt)
  const img = o.imageUrl || (Array.isArray(o.imageUrls) && o.imageUrls.length ? o.imageUrls[0] : '')
  if (img) formData.imageUrl = String(img)
  if (Array.isArray(o.maskUrls)) formData.maskUrls = o.maskUrls.map(String)
  const audio = o.audioUrl || o.audio_url
  if (audio) formData.audioUrl = String(audio)
  if (o.duration != null) formData.duration = Number(o.duration)
  if (o.outputResolution != null) formData.outputResolution = String(o.outputResolution)
  if (o.peFastMode != null) formData.peFastMode = !!o.peFastMode
  if (o.seed != null) formData.seed = Number(o.seed)
  if (o.enableWatermark != null) formData.enableWatermark = !!o.enableWatermark
}

async function loadDetailByRecordId(recordId) {
  if (!recordId || routeRecordId.value !== recordId) return
  detailData.value = null
  try {
    const data = await fetchRecordDetailOnce(recordId)
    if (routeRecordId.value !== recordId) return
    detailData.value = data || null
    if (data?.originalData) fillFormFromOriginalData(data.originalData)
    const status = Number(data?.status)
    if (data == null || status === 0 || status === 1) {
      const res = await pollRecordByStatus(recordId, { getIsCancelled: () => routeRecordId.value !== recordId })
      if (routeRecordId.value === recordId) {
        detailData.value = res
        if (res?.originalData) fillFormFromOriginalData(res.originalData)
      }
    }
  } catch (e) { console.error('Omnihuman load record detail failed:', e) }
}
watch(() => route.query['record-id'], (recordId) => {
  if (recordId) loadDetailByRecordId(recordId)
  else detailData.value = null
}, { immediate: true })

async function uploadFileToUrl(file) {
  if (!file) return ''
  const form = new FormData()
  form.append('file', file)
  const headers = { Accept: 'application/json' }
  const token = typeof localStorage !== 'undefined' ? localStorage.getItem('auth_token') : null
  if (token) headers['Authorization'] = `Bearer ${token}`
  const res = await fetch(batchUploadUrl, {
    method: 'POST',
    headers,
    body: form,
    credentials: 'include'
  })
  const data = await parseBatchUploadFetchResponse(res)
  const urls = data?.data?.urls || data?.fileUrls || (Array.isArray(data?.data) ? data.data : [])
  const url = Array.isArray(urls) && urls.length ? urls[0] : (data?.data?.url || '')
  return typeof url === 'string' ? url : ''
}

async function handleImageFile(files) {
  if (!files?.length) {
    formData.imageUrl = ''
    return
  }
  const file = Array.isArray(files) ? files[0] : files
  isUploadingImage.value = true
  try {
    formData.imageUrl = await uploadFileToUrl(file)
  } catch (e) {
    showError(e?.message || 'Upload failed')
    formData.imageUrl = ''
    imageUploadRef.value?.clearFiles?.()
  } finally {
    isUploadingImage.value = false
  }
}

async function handleMaskFiles(files) {
  if (!files?.length) {
    formData.maskUrls = []
    return
  }
  isUploadingMask.value = true
  try {
    const urls = []
    for (const file of files) {
      const url = await uploadFileToUrl(file)
      if (url) urls.push(url)
    }
    formData.maskUrls = urls
  } catch (e) {
    showError(e?.message || 'Mask upload failed')
    formData.maskUrls = []
    maskUploadRef.value?.clearFiles?.()
  } finally {
    isUploadingMask.value = false
  }
}

function getAudioDurationSeconds(file) {
  return new Promise((resolve, reject) => {
    const audio = new Audio()
    const url = URL.createObjectURL(file)
    audio.addEventListener('loadedmetadata', () => {
      URL.revokeObjectURL(url)
      resolve(Number(audio.duration) || 0)
    })
    audio.addEventListener('error', () => {
      URL.revokeObjectURL(url)
      reject(new Error('Failed to read audio duration'))
    })
    audio.src = url
  })
}

async function handleAudioFile(e) {
  const file = e.target.files?.[0]
  if (!file) return
  isUploadingAudio.value = true
  try {
    let seconds = 0
    try { seconds = Math.round(await getAudioDurationSeconds(file)) } catch { /* duration unavailable */ }
    if (seconds > 0) {
      if (is15.value && seconds > 59) showError('1.5 Portrait Animation requires audio under 60 seconds')
      if (!is15.value && seconds > 300) showError('2.0 Audio to Video requires audio up to 300 seconds')
      formData.duration = Math.min(Math.max(seconds, durationMin.value), durationMax.value)
    }
    formData.audioUrl = await uploadFileToUrl(file)
    if (!formData.audioUrl) { showError('Audio upload failed'); formData.audioUrl = '' }
  } catch (err) {
    showError(err?.message || 'Audio upload failed')
    formData.audioUrl = ''
  } finally {
    isUploadingAudio.value = false
    if (audioInput.value) audioInput.value.value = ''
  }
}

const canGenerate = computed(() => {
  const dur = Number(formData.duration) || 0
  if (!formData.imageUrl || !formData.audioUrl) return false
  return dur >= durationMin.value && dur <= durationMax.value
})

function pickDetailVideoUrl(d) {
  if (!d || typeof d !== 'object') return ''
  const url = d.outputUrl || d.videoUrl
  if (url) return typeof url === 'string' ? url : url?.url || ''
  const ou = d.outputUrls
  if (typeof ou === 'string' && ou) return ou
  if (Array.isArray(ou) && ou.length) {
    const first = ou[0]
    return typeof first === 'string' ? first : first?.url || ''
  }
  return ''
}

const displayResult = computed(() => {
  if (isDetailView.value && detailData.value && Number(detailData.value.status) === 2) {
    const url = pickDetailVideoUrl(detailData.value)
    return url ? { videoUrl: url } : result.value
  }
  return result.value
})

const discountText = computed(() => {
  const rate = Number(discount?.value ?? 1)
  if (Number.isNaN(rate) || rate <= 0 || rate === 1) return ''
  const percent = (rate * 100).toFixed(0)
  return ` · ${percent}%`
})

const priceText = computed(() => {
  const modelKey = mode.value
  const perSecond = getPrice(modelKey, { duration: 1 })
  if (perSecond == null) return ''
  const dur = Number(formData.duration) || 0
  if (dur <= 0) return ''
  const totalCredits = perSecond * dur
  const str = formatCredits(totalCredits)
  if (!str) return ''
  return `· ${str} credits${discountText.value}`
})

async function generate() {
  if (!canGenerate.value) return
  isGenerating.value = true
  try {
    const apiPath = is15.value ? '/api/video/omnihuman/1-5' : '/api/video/omnihuman/2-0'
    const body = is15.value
      ? {
        model: 'omnihuman-1-5',
        imageUrl: formData.imageUrl,
        audioUrl: formData.audioUrl,
        duration: Number(formData.duration)
      }
      : {
        model: 'omnihuman-2-0',
        imageUrls: [formData.imageUrl],
        audioUrl: formData.audioUrl,
        duration: Number(formData.duration),
        enableWatermark: !!formData.enableWatermark
      }
    if ((formData.prompt || '').trim()) body.prompt = formData.prompt.trim()
    if (is15.value) {
      if (Array.isArray(formData.maskUrls) && formData.maskUrls.length) body.maskUrls = formData.maskUrls
      if (formData.outputResolution) body.outputResolution = String(formData.outputResolution)
      if (formData.peFastMode != null) body.peFastMode = !!formData.peFastMode
      if (formData.seed != null && formData.seed !== '') body.seed = Number(formData.seed)
    }
    const data = await post(apiPath, body)
    const rid = data?.recordId ?? data?.data?.recordId
    if (rid) {
      router.push((modeTabToPath[mode.value] || '/home/omnihuman/1-5') + '?record-id=' + encodeURIComponent(rid))
      return
    }
    const url = data?.videoUrl ?? data?.outputUrl ?? (Array.isArray(data?.outputUrls) && data.outputUrls?.length ? data.outputUrls[0] : null)
    result.value = url ? { videoUrl: url } : data
  } catch (err) {
    if (!err?.__fromApi) showError(err?.message || 'Generation failed')
  } finally {
    isGenerating.value = false
  }
}

function downloadVideo() {
  if (displayResult.value?.videoUrl) {
    const a = document.createElement('a')
    a.href = displayResult.value.videoUrl
    a.download = `omnihuman-video-${Date.now()}.mp4`
    a.click()
  }
}

watch(mode, (m) => {
  const path = modeTabToPath[m]
  if (path && route.path !== path) router.replace(path)
})
</script>

<style scoped>
.omnihuman-tool {
  width: 100%;
  height: 100%;
  padding: 20px;
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 4px 20px rgba(0,0,0,0.08);
  display: flex;
  flex-direction: column;
}
.tool-header {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 1px solid #e2e8f0;
}
.tool-avatar { width: 48px; height: 48px; border-radius: 12px; overflow: hidden; flex-shrink: 0; }
.tool-avatar img { width: 100%; height: 100%; object-fit: cover; }
.tool-details h3 { margin: 0 0 4px 0; font-size: 20px; font-weight: 600; color: var(--flux-foreground); }
.tool-details p { margin: 0; font-size: 13px; color: #6b7280; line-height: 1.5; }
.tool-details p.tool-description { line-height: 1.55; }

.mode-tabs-wrap {
  padding-bottom: 20px;
  border-bottom: 1px solid #e2e8f0;
  margin-bottom: 20px;
}
.mode-tabs { display: flex; flex-wrap: wrap; gap: 8px; }
.mode-tab {
  padding: 9px 14px;
  border: 1px solid #e2e8f0;
  background: #fff;
  color: #64748b;
  border-radius: 8px;
  cursor: pointer;
  font-size: 14px;
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 6px;
  transition: all 0.2s ease;
}
.mode-tab:hover { border-color: var(--flux-primary); color: var(--flux-primary); }
.mode-tab.active { background: var(--flux-primary); color: #fff; border-color: var(--flux-primary); }
.mode-tab i { font-size: 1em; }
.mode-tab span { font-weight: 500; }

.main-content { display: flex; flex: 1; min-height: 0; gap: 20px; }
.config-panel {
  width: 35%;
  background: #f8fafc;
  border-radius: 12px;
  padding: 20px;
  border: 1px solid #e2e8f0;
  display: flex;
  flex-direction: column;
  min-height: 0;
}
.config-header { margin-bottom: 20px; padding-bottom: 12px; border-bottom: 1px solid #e2e8f0; }
.config-header h4 { margin: 0; font-size: 18px; font-weight: 600; color: var(--flux-foreground); }
.config-fieldset { border: none; margin: 0; padding: 0; }
.config-form { display: flex; flex-direction: column; gap: 16px; flex: 1; overflow-y: auto; }

.form-group { display: flex; flex-direction: column; gap: 6px; margin-bottom: 24px; }
.form-group:last-of-type { margin-bottom: 0; }
.form-label { font-size: 14px; font-weight: 500; color: var(--flux-muted); }
.required { color: #ef4444; }
.form-input { width: 100%; padding: 10px 12px; border: 1px solid #d1d5db; border-radius: 8px; font-size: 14px; resize: vertical; box-sizing: border-box; }
.form-input:focus { outline: none; border-color: var(--flux-primary); }
.form-hint { font-size: 12px; color: #6b7280; line-height: 1.4; }
.char-count { font-size: 12px; color: #6b7280; text-align: right; }

.file-input-hidden { position: absolute; opacity: 0; width: 0; height: 0; }
.upload-area { padding: 12px; border: 1px dashed #d1d5db; border-radius: 8px; background: #f9fafb; cursor: pointer; font-size: 14px; color: #6b7280; }
.upload-area:hover { border-color: var(--flux-primary); color: var(--flux-primary); }

.tab-group {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  background: transparent;
  border: none;
  border-radius: 0;
  padding: 0;
}
.tab-option {
  flex: 1;
  min-width: 60px;
  padding: 10px 12px;
  border: 2px solid #e2e8f0;
  border-radius: 8px;
  background: #f8fafc;
  color: var(--flux-muted);
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 13px;
  font-weight: 500;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
}
.tab-option:hover { background: rgba(59, 130, 246, 0.05); border-color: var(--flux-primary); color: var(--flux-primary); }
.tab-option.active { border-color: var(--flux-primary); background: var(--flux-primary); color: white; }

.form-actions { margin-top: 24px; padding-bottom: 20px; }
.btn-primary {
  width: 100%;
  padding: 16px;
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
  color: #fff;
  border: none;
  border-radius: 12px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}
.btn-primary:hover:not(:disabled) { transform: translateY(-2px); box-shadow: 0 8px 25px rgba(59,130,246,0.3); }
.btn-primary:disabled { opacity: 0.6; cursor: not-allowed; transform: none; }

.price-tag { font-size: 15px; opacity: 0.8; margin-left: 4px; }

.detail-ref-urls { margin-top: 10px; display: flex; flex-direction: column; gap: 6px; }
.detail-ref-urls-links { display: flex; flex-wrap: wrap; gap: 10px; }
.detail-ref-link { font-size: 13px; color: var(--flux-primary); text-decoration: none; }
.detail-ref-link:hover { text-decoration: underline; }
.detail-ref-audio { width: 100%; }

.result-panel {
  width: 65%;
  background: #fff;
  border-radius: 12px;
  padding: 20px;
  border: 1px solid #e2e8f0;
  min-height: 400px;
  display: flex;
  flex-direction: column;
}
.empty-state { display: flex; flex-direction: column; align-items: center; justify-content: center; flex: 1; text-align: center; color: #6b7280; gap: 16px; }
.empty-state h4 { margin: 0; font-size: 18px; color: var(--flux-foreground); }
.empty-state p { margin: 0; font-size: 14px; }
.video-result { display: flex; flex-direction: column; gap: 16px; }
.video-player { background: #000; border-radius: 8px; overflow: hidden; }
.video-element { width: 100%; height: auto; display: block; }
.video-actions { display: flex; gap: 8px; }
.action-btn { background: var(--flux-card); color: var(--flux-muted); border: 1px solid var(--flux-border); padding: 8px 12px; border-radius: 6px; font-size: 12px; cursor: pointer; display: flex; align-items: center; gap: 4px; }
.action-btn:hover { background: #e5e7eb; }

.detail-loading-state, .detail-failure-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 16px;
  padding: 40px;
  text-align: center;
}
.detail-spinner { font-size: 48px; color: var(--flux-primary); }
.detail-loading-state p, .detail-failure-state p { margin: 0; font-size: 16px; color: #64748b; }
.detail-failure-state .failure-icon { font-size: 56px; color: #ef4444; }

@media (max-width: 1024px) {
  .main-content { flex-direction: column; }
  .config-panel, .result-panel { width: 100%; }
}
@media (max-width: 768px) {
  .mode-tabs { gap: 6px; }
  .mode-tab { padding: 8px 12px; font-size: 13px; }
}
</style>
