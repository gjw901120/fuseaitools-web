<template>
  <div class="pixverse-tool">
    <div class="tool-header">
      <div class="tool-avatar">
        <img src="/tools-logo/PixVerse.svg" alt="PixVerse" />
      </div>
      <div class="tool-details">
        <h3>PixVerse</h3>
        <p class="tool-description">PixVerse V6 is a seven-workflow video family: Text to Video, Image to Video, Transition (first/last frame), Extend, and Reference to Video (multi-reference fusion), plus the higher-tier V6 Max text and image generators. All render at 360p–1080p for 1–15 seconds with optional synchronized audio. Credits are billed per second of duration multiplied by quality and the with/without-audio scene.</p>
      </div>
    </div>

    <div class="mode-tabs-wrap">
      <div class="mode-tabs">
        <div
          v-for="tab in MODE_TABS"
          :key="tab.key"
          class="mode-tab"
          :class="{ active: mode === tab.key }"
          @click="goToTab(tab.key)"
        >
          <i :class="tab.icon"></i>
          <span>{{ tab.label }}</span>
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

            <!-- ===== Extend：源任务下拉 ===== -->
            <div class="form-group" v-if="isExtend">
              <label class="form-label">Original Task <span class="required">*</span></label>
              <div class="select-with-arrow">
                <select v-model="formData.taskId" class="form-input">
                  <option disabled value="">{{ loadingExtendList ? 'Loading tasks...' : 'Select a PixVerse V6 task' }}</option>
                  <option v-for="item in extendList" :key="item.taskId" :value="item.taskId">{{ item.title || item.taskId }}</option>
                </select>
                <i class="fas fa-chevron-down select-arrow-icon"></i>
              </div>
              <div v-if="!loadingExtendList && extendList.length === 0" class="form-hint">No available tasks.</div>
            </div>

            <!-- ===== Image to Video / Max Image：图片（1-2 或恰好 1）===== -->
            <div class="form-group" v-if="hasImageUrls">
              <label class="form-label">
                <template v-if="isMaxImage">First Frame Image <span class="required">*</span> (exactly 1)</template>
                <template v-else>Images <span class="required">*</span> (1–2)</template>
              </label>
              <UploadImage :readonly="isDetailView"
                ref="imageUploadRef"
                input-id="pixverse-image-upload"
                label=""
                upload-text="Click to upload image(s)"
                upload-hint="JPG, JPEG, PNG, WebP; ≤20MB each. The first image is the opening frame."
                :max-files="imageMaxFiles"
                :max-file-size="20 * 1024 * 1024"
                accept="image/jpeg,image/png,image/webp"
                :multiple="imageMaxFiles > 1"
                @update:files="handleImageFiles"
              />
              <span v-if="isUploadingImage" class="form-hint">Uploading...</span>
            </div>

            <!-- ===== Image to Video：特效模板 ID ===== -->
            <div class="form-group" v-if="isImage">
              <label class="form-label">Effect Template ID <span class="optional-tag">(optional)</span></label>
              <input type="text" v-model.trim="formData.templateId" class="form-input" placeholder="Leave empty for plain animation" />
              <p class="form-hint">When set, the vendor fixes the clip length from the template; duration is still used for pricing.</p>
            </div>

            <!-- ===== Transition：首帧 / 尾帧 ===== -->
            <div class="form-group" v-if="isTransition">
              <label class="form-label">First Frame Image <span class="required">*</span></label>
              <UploadImage :readonly="isDetailView"
                ref="firstFrameUploadRef"
                input-id="pixverse-first-frame"
                label=""
                upload-text="Click to upload first frame"
                upload-hint="JPG, JPEG, PNG, WebP; ≤20MB."
                :max-files="1"
                :max-file-size="20 * 1024 * 1024"
                accept="image/jpeg,image/png,image/webp"
                :multiple="false"
                @update:files="handleFirstFrame"
              />
              <span v-if="isUploadingFirst" class="form-hint">Uploading...</span>
            </div>
            <div class="form-group" v-if="isTransition">
              <label class="form-label">Last Frame Image <span class="required">*</span></label>
              <UploadImage :readonly="isDetailView"
                ref="lastFrameUploadRef"
                input-id="pixverse-last-frame"
                label=""
                upload-text="Click to upload last frame"
                upload-hint="JPG, JPEG, PNG, WebP; ≤20MB."
                :max-files="1"
                :max-file-size="20 * 1024 * 1024"
                accept="image/jpeg,image/png,image/webp"
                :multiple="false"
                @update:files="handleLastFrame"
              />
              <span v-if="isUploadingLast" class="form-hint">Uploading...</span>
            </div>

            <!-- ===== Reference to Video：1-7 命名参考图 ===== -->
            <div class="form-group" v-if="isReference">
              <label class="form-label">Reference Images <span class="required">*</span> (1–7)</label>
              <UploadImage :readonly="isDetailView"
                ref="refUploadRef"
                input-id="pixverse-ref-upload"
                label=""
                upload-text="Click to add reference image(s)"
                upload-hint="Each reference gets a unique name you cite in the prompt as @ref_name."
                :max-files="7"
                :max-file-size="20 * 1024 * 1024"
                accept="image/jpeg,image/png,image/webp"
                :multiple="true"
                @update:files="handleRefFiles"
              />
              <span v-if="isUploadingRef" class="form-hint">Uploading...</span>
              <div v-if="formData.references.length" class="ref-list">
                <div v-for="(item, i) in formData.references" :key="item.imageUrl + i" class="ref-row">
                  <img :src="item.imageUrl" alt="reference" class="ref-thumb" />
                  <input v-model.trim="item.refName" class="form-input ref-name" :placeholder="`ref name ${i + 1}`" :disabled="isDetailView" />
                  <select v-model="item.type" class="form-input ref-type" :disabled="isDetailView">
                    <option value="subject">subject</option>
                    <option value="background">background</option>
                  </select>
                  <button v-if="!isDetailView" type="button" class="chip-remove" @click="removeReference(i)"><i class="fas fa-times"></i></button>
                </div>
              </div>
              <p class="form-hint">Cite them in the prompt, e.g. "the man in @ref1 walks past @ref2".</p>
            </div>

            <!-- Prompt -->
            <div class="form-group">
              <label for="pixverse-prompt" class="form-label">
                Prompt <span class="required">*</span>
                <span class="optional-tag">({{ promptMin }}–5000 chars)</span>
              </label>
              <textarea
                id="pixverse-prompt"
                v-model="formData.prompt"
                class="form-input"
                rows="4"
                :maxlength="5000"
                :placeholder="isReference ? 'Describe the scene and cite references with @ref_name...' : 'Describe the motion, camera and scene...'"
              ></textarea>
              <div class="char-count" v-if="formData.prompt">{{ formData.prompt.length }}/5000</div>
            </div>

            <!-- Aspect ratio: text / reference / max-text -->
            <div class="form-group" v-if="hasAspect">
              <label class="form-label">Aspect Ratio <span class="required">*</span></label>
              <div class="tab-group">
                <button
                  v-for="a in aspectRatios"
                  :key="a"
                  type="button"
                  class="tab-option"
                  :class="{ active: formData.aspectRatio === a }"
                  @click="formData.aspectRatio = a"
                >{{ a }}</button>
              </div>
            </div>

            <!-- Quality -->
            <div class="form-group">
              <label class="form-label">Quality <span class="required">*</span></label>
              <div class="tab-group">
                <button
                  v-for="q in qualities"
                  :key="q"
                  type="button"
                  class="tab-option"
                  :class="{ active: formData.quality === q }"
                  @click="formData.quality = q"
                >{{ q }}</button>
              </div>
            </div>

            <!-- Duration -->
            <div class="form-group">
              <label class="form-label">Duration</label>
              <div class="tab-group">
                <input
                  v-model.number="formData.duration"
                  type="range"
                  class="duration-range"
                  :min="durationMin"
                  :max="durationMax"
                  step="1"
                />
                <div class="form-hint">Duration: {{ formData.duration }}s ({{ durationMin }}–{{ durationMax }}s). Billed per second.</div>
              </div>
            </div>

            <!-- Audio toggle (all modes, priced via scene) -->
            <div class="form-group">
              <label class="form-label">Synchronized Audio</label>
              <div class="tab-group">
                <button
                  type="button"
                  class="tab-option"
                  :class="{ active: formData.generateAudioSwitch }"
                  @click="formData.generateAudioSwitch = true"
                ><i class="fas fa-volume-up"></i> On</button>
                <button
                  type="button"
                  class="tab-option"
                  :class="{ active: !formData.generateAudioSwitch }"
                  @click="formData.generateAudioSwitch = false"
                ><i class="fas fa-volume-mute"></i> Off</button>
              </div>
              <p class="form-hint">On bills as with_audio, off as no_audio.</p>
            </div>

            <!-- Multi-clip (text / image) -->
            <div class="form-group" v-if="hasMultiClip">
              <label class="form-label">Multi-Clip Video</label>
              <div class="tab-group">
                <button
                  type="button"
                  class="tab-option"
                  :class="{ active: formData.generateMultiClipSwitch }"
                  @click="formData.generateMultiClipSwitch = true"
                >On</button>
                <button
                  type="button"
                  class="tab-option"
                  :class="{ active: !formData.generateMultiClipSwitch }"
                  @click="formData.generateMultiClipSwitch = false"
                >Off</button>
              </div>
              <p class="form-hint">Ask for a longer, multi-segment result. Does not change the per-second price.</p>
            </div>

            <!-- Seed -->
            <div class="form-group">
              <label class="form-label">
                Seed
                <span v-if="isExtend" class="required">*</span>
                <span v-else class="optional-tag">(optional, 0–2147483647)</span>
              </label>
              <input type="number" v-model.number="formData.seed" class="form-input" :min="0" :max="2147483647" :placeholder="isExtend ? 'Required for extend' : 'Leave empty for random'" />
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
          <p>{{ emptyHint }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import UploadImage from './common/UploadImage.vue'
import { useToast } from '~/composables/useToast'
import { useApi } from '~/composables/useApi'
import { useRecordPolling } from '~/composables/useRecordPolling'
import { useModelPrice } from '~/composables/useModelPrice'
import { useExtendListAuth } from '~/composables/useExtendListAuth'
import { useFileUploadUrlCache } from '~/composables/useFileUploadUrlCache'

const router = useRouter()
const route = useRoute()
const { showError } = useToast()
const { post, get } = useApi()
const { fetchRecordDetailOnce, pollRecordByStatus } = useRecordPolling()
const { getPrice, formatCredits, discount } = useModelPrice()
const { isAuthenticated, guardExtendListFetch } = useExtendListAuth()
const { getUrlsForFiles } = useFileUploadUrlCache()
const batchUploadUrl = useBatchUploadUrl()

const MODELS = {
  'v6-text-to-video': 'pixverse-v6-text-to-video',
  'v6-image-to-video': 'pixverse-v6-image-to-video',
  'v6-transition': 'pixverse-v6-transition',
  'v6-extend': 'pixverse-v6-extend',
  'v6-reference-to-video': 'pixverse-v6-reference-to-video',
  'v6-max-text-to-video': 'pixverse-v6-max-text-to-video',
  'v6-max-image-to-video': 'pixverse-v6-max-image-to-video'
}

const MODE_TABS = [
  { key: 'v6-text-to-video', label: 'V6 Text to Video', icon: 'fas fa-font' },
  { key: 'v6-image-to-video', label: 'V6 Image to Video', icon: 'fas fa-image' },
  { key: 'v6-transition', label: 'V6 Transition', icon: 'fas fa-exchange-alt' },
  { key: 'v6-extend', label: 'V6 Extend', icon: 'fas fa-forward' },
  { key: 'v6-reference-to-video', label: 'V6 Reference', icon: 'fas fa-layer-group' },
  { key: 'v6-max-text-to-video', label: 'V6 Max Text', icon: 'fas fa-star' },
  { key: 'v6-max-image-to-video', label: 'V6 Max Image', icon: 'fas fa-star' }
]

const EXTEND_LIST_MODEL = 'pixverse-v6-text-to-video'

const pathToMode = {}
const modeTabToPath = {}
MODE_TABS.forEach((tab) => {
  const path = `/home/pixverse/${tab.key}`
  modeTabToPath[tab.key] = path
  pathToMode[path] = tab.key
})

const mode = ref(pathToMode[route.path] || 'v6-text-to-video')

const isText = computed(() => mode.value === 'v6-text-to-video')
const isImage = computed(() => mode.value === 'v6-image-to-video')
const isTransition = computed(() => mode.value === 'v6-transition')
const isExtend = computed(() => mode.value === 'v6-extend')
const isReference = computed(() => mode.value === 'v6-reference-to-video')
const isMaxText = computed(() => mode.value === 'v6-max-text-to-video')
const isMaxImage = computed(() => mode.value === 'v6-max-image-to-video')

const isMaxMode = computed(() => isMaxText.value || isMaxImage.value)
const hasAspect = computed(() => isText.value || isReference.value || isMaxText.value)
const hasImageUrls = computed(() => isImage.value || isMaxImage.value)
const hasMultiClip = computed(() => isText.value || isImage.value)
const imageMaxFiles = computed(() => (isMaxImage.value ? 1 : 2))
const promptMin = computed(() => (isMaxMode.value ? 1 : 3))

const emptyHint = computed(() => {
  if (isExtend.value) return 'Select an original task, add a prompt and seed, then click "Generate Video".'
  if (isTransition.value) return 'Upload a first and a last frame, write a prompt, then click "Generate Video".'
  if (isReference.value) return 'Add 1–7 named references, write a prompt citing them, then click "Generate Video".'
  if (isImage.value || isMaxImage.value) return 'Upload image(s), write a prompt, then click "Generate Video".'
  return 'Write a prompt, pick an aspect ratio and quality, then click "Generate Video".'
})

function goToTab(m) {
  mode.value = m
  router.push(modeTabToPath[m] || modeTabToPath['v6-text-to-video'])
}

watch(() => route.path, (path) => {
  const m = pathToMode[path]
  if (m && mode.value !== m) mode.value = m
}, { immediate: true })

watch(mode, (m) => {
  const path = modeTabToPath[m]
  if (path && route.path !== path && !route.query['record-id']) router.replace(path)
})

const aspectRatios = ['16:9', '4:3', '1:1', '3:4', '9:16', '2:3', '3:2', '21:9']
const qualities = ['360p', '540p', '720p', '1080p']
const durationMin = 1
const durationMax = 15

const formData = reactive({
  prompt: '',
  aspectRatio: '16:9',
  quality: '720p',
  duration: 5,
  generateAudioSwitch: false,
  generateMultiClipSwitch: false,
  seed: '',
  imageUrls: [],
  templateId: '',
  firstFrameImageUrl: '',
  lastFrameImageUrl: '',
  taskId: '',
  references: []
})

// ===== 上传 =====
const imageUploadRef = ref(null)
const firstFrameUploadRef = ref(null)
const lastFrameUploadRef = ref(null)
const refUploadRef = ref(null)
const isUploadingImage = ref(false)
const isUploadingFirst = ref(false)
const isUploadingLast = ref(false)
const isUploadingRef = ref(false)

const result = ref(null)
const isGenerating = ref(false)
const routeRecordId = computed(() => route.query['record-id'] || '')
const isDetailView = computed(() => !!routeRecordId.value)
const detailData = ref(null)

function getAuthToken() {
  if (!import.meta.client) return null
  try { return localStorage.getItem('auth_token') } catch { return null }
}

async function uploadFilesToUrls(list) {
  const headers = { Accept: 'application/json' }
  const authToken = getAuthToken()
  if (authToken) headers['Authorization'] = `Bearer ${authToken}`
  return getUrlsForFiles(list, async (need) => {
    const fd = new FormData()
    need.forEach((f) => fd.append('file', f))
    const res = await fetch(batchUploadUrl, { method: 'POST', headers, body: fd, credentials: 'include' })
    const data = await parseBatchUploadFetchResponse(res)
    const urls = data?.data?.urls || data?.fileUrls || []
    return Array.isArray(urls) ? urls : []
  })
}

async function uploadSingleFileToUrl(file) {
  if (!file) return ''
  const form = new FormData()
  form.append('file', file)
  const headers = { Accept: 'application/json' }
  const token = getAuthToken()
  if (token) headers['Authorization'] = `Bearer ${token}`
  const res = await fetch(batchUploadUrl, { method: 'POST', headers, body: form, credentials: 'include' })
  const data = await parseBatchUploadFetchResponse(res)
  const urls = data?.data?.urls || data?.fileUrls || (Array.isArray(data?.data) ? data.data : [])
  const url = Array.isArray(urls) && urls.length ? urls[0] : (data?.data?.url || '')
  return typeof url === 'string' ? url : ''
}

async function handleImageFiles(files) {
  if (!files?.length) { formData.imageUrls = []; return }
  isUploadingImage.value = true
  try {
    const list = Array.isArray(files) ? files : [files]
    const cap = imageMaxFiles.value
    formData.imageUrls = (await uploadFilesToUrls(list)).filter(Boolean).slice(0, cap)
  } catch (e) {
    formData.imageUrls = []
    showError(e?.message || 'Upload failed')
  } finally { isUploadingImage.value = false }
}

async function handleFirstFrame(files) {
  if (!files?.length) { formData.firstFrameImageUrl = ''; return }
  const file = Array.isArray(files) ? files[0] : files
  isUploadingFirst.value = true
  try {
    formData.firstFrameImageUrl = await uploadSingleFileToUrl(file)
  } catch (e) {
    showError(e?.message || 'Upload failed')
    formData.firstFrameImageUrl = ''
    firstFrameUploadRef.value?.clearFiles?.()
  } finally { isUploadingFirst.value = false }
}

async function handleLastFrame(files) {
  if (!files?.length) { formData.lastFrameImageUrl = ''; return }
  const file = Array.isArray(files) ? files[0] : files
  isUploadingLast.value = true
  try {
    formData.lastFrameImageUrl = await uploadSingleFileToUrl(file)
  } catch (e) {
    showError(e?.message || 'Upload failed')
    formData.lastFrameImageUrl = ''
    lastFrameUploadRef.value?.clearFiles?.()
  } finally { isUploadingLast.value = false }
}

function nextRefName() {
  let n = formData.references.length + 1
  const names = new Set(formData.references.map((r) => r.refName))
  while (names.has(`ref${n}`)) n += 1
  return `ref${n}`
}

async function handleRefFiles(files) {
  if (!files?.length) return
  isUploadingRef.value = true
  try {
    const list = Array.isArray(files) ? files : [files]
    const room = 7 - formData.references.length
    if (room <= 0) { showError('Up to 7 references allowed'); return }
    const urls = (await uploadFilesToUrls(list)).filter(Boolean)
    const added = urls.slice(0, room).map((imageUrl) => ({ imageUrl, type: 'subject', refName: nextRefName() }))
    formData.references = [...formData.references, ...added]
  } catch (e) {
    showError(e?.message || 'Upload failed')
  } finally { isUploadingRef.value = false }
}

function removeReference(i) {
  formData.references.splice(i, 1)
}

// ===== extend-list（源任务下拉）=====
const extendList = ref([])
const loadingExtendList = ref(false)
const hasLoadedExtendList = ref(false)

async function fetchExtendList(force = false) {
  if (!import.meta.client) return
  if (!guardExtendListFetch(extendList, { loadingRef: loadingExtendList, hasLoadedRef: hasLoadedExtendList })) return
  if (loadingExtendList.value) return
  if (!force && hasLoadedExtendList.value) return
  loadingExtendList.value = true
  try {
    const data = await get(`/api/records/extend-list?model=${encodeURIComponent(EXTEND_LIST_MODEL)}`)
    extendList.value = Array.isArray(data) ? data : []
    hasLoadedExtendList.value = true
  } catch {
    extendList.value = []
  } finally {
    loadingExtendList.value = false
  }
}

watch([mode, isAuthenticated], () => {
  if (!isAuthenticated.value) {
    guardExtendListFetch(extendList, { loadingRef: loadingExtendList, hasLoadedRef: hasLoadedExtendList })
    return
  }
  if (mode.value === 'v6-extend') fetchExtendList()
}, { immediate: true })

// ===== 生成校验 =====
const durationValid = computed(() => {
  const dur = Number(formData.duration) || 0
  return dur >= durationMin && dur <= durationMax
})

const promptValid = computed(() => {
  const len = formData.prompt.trim().length
  return len >= promptMin.value && len <= 5000
})

const seedValid = computed(() => {
  if (formData.seed === '' || formData.seed == null) return false
  const s = Number(formData.seed)
  return Number.isInteger(s) && s >= 0 && s <= 2147483647
})

const referencesValid = computed(() => {
  const refs = formData.references
  if (refs.length < 1 || refs.length > 7) return false
  const names = new Set()
  for (const r of refs) {
    if (!r.imageUrl || !String(r.refName).trim()) return false
    if (names.has(r.refName)) return false
    names.add(r.refName)
  }
  return true
})

const canGenerate = computed(() => {
  if (!durationValid.value || !promptValid.value) return false
  if (isText.value) return true
  if (isMaxText.value) return true
  if (isImage.value) return formData.imageUrls.length >= 1 && formData.imageUrls.length <= 2
  if (isMaxImage.value) return formData.imageUrls.length === 1
  if (isTransition.value) return !!formData.firstFrameImageUrl && !!formData.lastFrameImageUrl
  if (isReference.value) return referencesValid.value
  if (isExtend.value) return !!formData.taskId && seedValid.value
  return false
})

// ===== 计价（每秒单价 × quality × audio scene × 秒数）=====
const priceModelKey = computed(() => MODELS[mode.value])

const discountText = computed(() => {
  const rate = Number(discount?.value ?? 1)
  if (Number.isNaN(rate) || rate <= 0 || rate === 1) return ''
  const percent = (rate * 100).toFixed(0)
  return ` · ${percent}%`
})

const priceText = computed(() => {
  const q = formData.quality
  if (!q) return ''
  const scene = formData.generateAudioSwitch ? 'with_audio' : 'no_audio'
  const perSecond = getPrice(priceModelKey.value, { duration: 1, quality: q, scene })
  if (perSecond == null) return ''
  const dur = Number(formData.duration) || 0
  if (dur <= 0) return ''
  const str = formatCredits(perSecond * dur)
  if (!str) return ''
  return `· ${str} credits${discountText.value}`
})

// ===== 详情回填 =====
function fillFormFromOriginalData(o) {
  if (!o || typeof o !== 'object') return
  if (o.prompt != null) formData.prompt = String(o.prompt)
  if (o.aspectRatio != null) formData.aspectRatio = String(o.aspectRatio)
  if (o.quality != null) formData.quality = String(o.quality)
  if (o.duration != null) formData.duration = Number(o.duration)
  if (o.generateAudioSwitch != null) formData.generateAudioSwitch = Boolean(o.generateAudioSwitch)
  if (o.generateMultiClipSwitch != null) formData.generateMultiClipSwitch = Boolean(o.generateMultiClipSwitch)
  if (o.seed != null) formData.seed = Number(o.seed)
  if (o.templateId != null) formData.templateId = String(o.templateId)
  if (o.firstFrameImageUrl != null) formData.firstFrameImageUrl = String(o.firstFrameImageUrl)
  if (o.lastFrameImageUrl != null) formData.lastFrameImageUrl = String(o.lastFrameImageUrl)
  if (o.taskId != null) formData.taskId = String(o.taskId)
  if (Array.isArray(o.imageUrls)) formData.imageUrls = o.imageUrls.map(String)
  if (Array.isArray(o.imageReferences)) {
    formData.references = o.imageReferences.map((r) => ({
      imageUrl: String(r?.imageUrl || ''),
      type: r?.type === 'background' ? 'background' : 'subject',
      refName: r?.refName != null ? String(r.refName) : ''
    }))
  }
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
  } catch (e) { console.error('PixVerse load record detail failed:', e) }
}
watch(() => route.query['record-id'], (recordId) => {
  if (recordId) loadDetailByRecordId(recordId)
  else detailData.value = null
}, { immediate: true })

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

// ===== 提交 =====
function buildBody() {
  const model = MODELS[mode.value]
  const body = {
    model,
    prompt: formData.prompt.trim(),
    quality: formData.quality,
    duration: Number(formData.duration),
    generateAudioSwitch: !!formData.generateAudioSwitch
  }
  if (hasAspect.value) body.aspectRatio = formData.aspectRatio
  if (hasMultiClip.value) body.generateMultiClipSwitch = !!formData.generateMultiClipSwitch
  if (seedValid.value) body.seed = Number(formData.seed)

  if (isImage.value) {
    body.imageUrls = formData.imageUrls
    if (formData.templateId) body.templateId = formData.templateId
  } else if (isMaxImage.value) {
    body.imageUrls = formData.imageUrls.slice(0, 1)
  } else if (isTransition.value) {
    body.firstFrameImageUrl = formData.firstFrameImageUrl
    body.lastFrameImageUrl = formData.lastFrameImageUrl
  } else if (isReference.value) {
    body.imageReferences = formData.references.map((r) => ({
      imageUrl: r.imageUrl,
      type: r.type || 'subject',
      refName: r.refName
    }))
  } else if (isExtend.value) {
    body.taskId = formData.taskId
    body.seed = Number(formData.seed)
  }
  return body
}

function apiPathForMode() {
  return `/api/video/pixverse/${mode.value}`
}

async function generate() {
  if (!canGenerate.value) return
  isGenerating.value = true
  try {
    const data = await post(apiPathForMode(), buildBody())
    const rid = data?.recordId ?? data?.data?.recordId
    if (rid) {
      router.push((modeTabToPath[mode.value] || '/home/pixverse/v6-text-to-video') + '?record-id=' + encodeURIComponent(rid))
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
    a.download = `pixverse-video-${Date.now()}.mp4`
    a.click()
  }
}
</script>

<style scoped>
.pixverse-tool {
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
.tool-avatar { width: 48px; height: 48px; border-radius: 12px; overflow: hidden; flex-shrink: 0; background: #f1f5f9; }
.tool-avatar img { width: 100%; height: 100%; object-fit: contain; }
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
  width: 38%;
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
.optional-tag { color: #94a3b8; font-weight: 400; font-size: 12px; }
.form-input { width: 100%; padding: 10px 12px; border: 1px solid #d1d5db; border-radius: 8px; font-size: 14px; resize: vertical; box-sizing: border-box; background: #fff; }
.form-input:focus { outline: none; border-color: var(--flux-primary); }
.form-hint { font-size: 12px; color: #6b7280; line-height: 1.4; }
.char-count { font-size: 12px; color: #6b7280; text-align: right; }

.select-with-arrow { position: relative; }
.select-with-arrow select { appearance: none; padding-right: 36px; }
.select-arrow-icon { position: absolute; right: 12px; top: 50%; transform: translateY(-50%); pointer-events: none; color: #94a3b8; font-size: 12px; }

.ref-list { display: flex; flex-direction: column; gap: 8px; margin-top: 6px; }
.ref-row { display: flex; align-items: center; gap: 8px; }
.ref-thumb { width: 44px; height: 44px; object-fit: cover; border-radius: 8px; flex-shrink: 0; border: 1px solid #e2e8f0; }
.ref-name { flex: 1; }
.ref-type { width: 110px; flex-shrink: 0; }
.chip-remove { background: none; border: none; color: #94a3b8; cursor: pointer; font-size: 14px; padding: 4px; display: inline-flex; align-items: center; }
.chip-remove:hover { color: #ef4444; }

.tab-group {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  background: transparent;
  border: none;
  border-radius: 0;
  padding: 0;
  align-items: center;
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
.duration-range { flex: 1; min-width: 140px; }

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

.result-panel {
  width: 62%;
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
  .ref-type { width: 96px; }
}
</style>
