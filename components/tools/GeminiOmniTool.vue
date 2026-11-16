<template>
  <div class="gemini-omni-tool">
    <div class="tool-header">
      <div class="tool-avatar">
        <img src="/tools-logo/GeminiOmni.svg" alt="GeminiOmni" />
      </div>
      <div class="tool-details">
        <h3>GeminiOmni</h3>
        <p class="tool-description">Gemini Omni Flash 1.2 is Google's unified-entry video model. One generator covers text, reference images, character IDs, first/last frame and video editing; Extend continues any finished clip. Credits are billed per second of duration multiplied by the output resolution.</p>
      </div>
    </div>

    <div class="mode-tabs-wrap">
      <div class="mode-tabs">
        <div
          class="mode-tab"
          :class="{ active: mode === '1-2' }"
          @click="goToTab('1-2')"
        >
          <i class="fas fa-clapperboard"></i>
          <span>1.2 Video</span>
        </div>
        <div
          class="mode-tab"
          :class="{ active: mode === 'extend' }"
          @click="goToTab('extend')"
        >
          <i class="fas fa-forward"></i>
          <span>1.2 Extend</span>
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
            <!-- ===== 1.2 Video：统一入口输入模式分段器 ===== -->
            <div class="form-group" v-if="isGen">
              <label class="form-label">Input Mode</label>
              <div class="input-modes">
                <button
                  v-for="m in inputModes"
                  :key="m.key"
                  type="button"
                  class="input-mode-btn"
                  :class="{ active: formData.inputMode === m.key }"
                  @click="setInputMode(m.key)"
                >
                  <i :class="m.icon"></i>
                  <span>{{ m.label }}</span>
                </button>
              </div>
              <p class="form-hint">{{ inputModeHint }}</p>
            </div>

            <!-- Reference images (reference mode, ≤6) -->
            <div class="form-group" v-if="isGen && formData.inputMode === 'reference'">
              <label class="form-label">Reference Images <span class="required">*</span> (up to 6)</label>
              <UploadImage :readonly="isDetailView"
                ref="refUploadRef"
                input-id="gemini-omni-ref-upload"
                label=""
                upload-text="Click to upload image(s)"
                upload-hint="JPEG, PNG, WebP; max 10MB each"
                :max-files="6"
                :max-file-size="10 * 1024 * 1024"
                accept="image/jpeg,image/png,image/webp"
                :multiple="true"
                @update:files="handleRefFiles"
              />
              <span v-if="isUploadingRef" class="form-hint">Uploading...</span>
            </div>

            <!-- Character IDs (character mode, ≤2) -->
            <div class="form-group" v-if="isGen && formData.inputMode === 'character'">
              <label class="form-label">Character IDs <span class="required">*</span> (up to 2)</label>
              <input v-model="formData.characterIdsText" type="text" class="form-input" placeholder="e.g. char_001, char_002" />
              <p class="form-hint">Comma-separated character IDs for consistent identities.</p>
            </div>

            <!-- First / last frame (frame mode) -->
            <template v-if="isGen && formData.inputMode === 'frame'">
              <div class="form-group">
                <label class="form-label">First Frame <span class="required">*</span></label>
                <UploadImage :readonly="isDetailView"
                  ref="firstUploadRef"
                  input-id="gemini-omni-first-upload"
                  label=""
                  upload-text="Click to upload first frame"
                  upload-hint="JPEG, PNG, WebP; max 10MB"
                  :max-files="1"
                  :max-file-size="10 * 1024 * 1024"
                  accept="image/jpeg,image/png,image/webp"
                  :multiple="false"
                  @update:files="handleFirstFile"
                />
                <span v-if="isUploadingFirst" class="form-hint">Uploading...</span>
              </div>
              <div class="form-group">
                <label class="form-label">Last Frame (optional)</label>
                <UploadImage :readonly="isDetailView"
                  ref="lastUploadRef"
                  input-id="gemini-omni-last-upload"
                  label=""
                  upload-text="Click to upload last frame"
                  upload-hint="Adds a keyframe transition; duration caps at 10s"
                  :max-files="1"
                  :max-file-size="10 * 1024 * 1024"
                  accept="image/jpeg,image/png,image/webp"
                  :multiple="false"
                  @update:files="handleLastFile"
                />
                <span v-if="isUploadingLast" class="form-hint">Uploading...</span>
              </div>
            </template>

            <!-- Video edit (video-edit mode, ≤1) -->
            <div class="form-group" v-if="isGen && formData.inputMode === 'video-edit'">
              <label class="form-label">Source Video <span class="required">*</span></label>
              <input ref="videoInput" type="file" accept="video/mp4,video/webvideo,video/webm,video/quicktime" class="file-input-hidden" @change="handleVideoFile" />
              <div class="upload-area" @click="videoInput && videoInput.click()">
                <span v-if="isUploadingVideo">Uploading...</span>
                <span v-else-if="formData.videoUrl">Video uploaded · {{ videoDurationLabel }}</span>
                <span v-else>Click to upload a clip to edit (MP4/WebM, 3–15s)</span>
              </div>
              <p class="form-hint">Output follows the source; duration drives pricing.</p>
              <div v-if="isDetailView && formData.videoUrl" class="detail-ref-urls">
                <span class="form-label">Input video (this task)</span>
                <video :src="formData.videoUrl" controls preload="metadata" class="detail-ref-video"></video>
              </div>
            </div>

            <!-- ===== 1.2 Extend：源任务下拉 ===== -->
            <div class="form-group" v-if="isExtend">
              <label class="form-label">Original Task <span class="required">*</span></label>
              <div class="select-with-arrow">
                <select v-model="formData.taskId" class="form-input">
                  <option disabled value="">{{ loadingExtendList ? 'Loading tasks...' : 'Select a task' }}</option>
                  <option v-for="item in extendList" :key="item.taskId" :value="item.taskId">{{ item.title || item.taskId }}</option>
                </select>
                <i class="fas fa-chevron-down select-arrow-icon"></i>
              </div>
              <div v-if="!loadingExtendList && extendList.length === 0" class="form-hint">No available tasks.</div>
            </div>

            <!-- Prompt (required for both) -->
            <div class="form-group">
              <label for="gemini-omni-prompt" class="form-label">
                Prompt <span class="required">*</span>
              </label>
              <textarea
                id="gemini-omni-prompt"
                v-model="formData.prompt"
                class="form-input"
                rows="4"
                :maxlength="20000"
                placeholder="Describe the scene, motion, camera and timing..."
              ></textarea>
              <div class="char-count" v-if="formData.prompt">{{ formData.prompt.length }}/20000</div>
            </div>

            <!-- Extend reference images (≤3) -->
            <div class="form-group" v-if="isExtend">
              <label class="form-label">Reference Images (optional, up to 3)</label>
              <UploadImage :readonly="isDetailView"
                ref="extendRefUploadRef"
                input-id="gemini-omni-extend-ref-upload"
                label=""
                upload-text="Click to upload image(s)"
                upload-hint="Keep people/objects consistent across the new segment"
                :max-files="3"
                :max-file-size="10 * 1024 * 1024"
                accept="image/jpeg,image/png,image/webp"
                :multiple="true"
                @update:files="handleExtendRefFiles"
              />
              <span v-if="isUploadingExtendRef" class="form-hint">Uploading...</span>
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

            <!-- Resolution (1-2 only) -->
            <div class="form-group" v-if="isGen">
              <label class="form-label">Resolution</label>
              <div class="tab-group">
                <button
                  v-for="r in resolutions"
                  :key="r"
                  type="button"
                  class="tab-option"
                  :class="{ active: formData.resolution === r }"
                  @click="formData.resolution = r"
                >{{ r }}</button>
              </div>
            </div>

            <!-- Resolution (extend, from source) -->
            <div class="form-group" v-if="isExtend">
              <label class="form-label">Resolution (from source)</label>
              <div class="form-hint">
                <template v-if="!formData.taskId">Select an original task to load its source resolution.</template>
                <span v-else-if="isExtendSourceUnsupported" class="extend-warning">Only 360p or 720p source clips can be extended — please choose such a task (≤15s).</span>
                <template v-else>{{ formData.sourceResolution }}</template>
              </div>
            </div>

            <!-- Aspect ratio (hidden for video-edit) -->
            <div class="form-group" v-if="isGen && formData.inputMode !== 'video-edit'">
              <label class="form-label">Aspect Ratio</label>
              <div class="tab-group">
                <button
                  v-for="a in aspectRatios"
                  :key="a"
                  type="button"
                  class="tab-option"
                  :class="{ active: formData.aspectRatio === a }"
                  @click="formData.aspectRatio = a"
                >{{ a === 'auto' ? 'Auto' : a }}</button>
              </div>
            </div>

            <!-- Seed (1-2 only) -->
            <div class="form-group" v-if="isGen">
              <label class="form-label">Seed (optional, 10000–99999)</label>
              <input type="number" v-model.number="formData.seeds" class="form-input" :min="10000" :max="99999" placeholder="Leave empty for random" />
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
          <p>{{ isExtend ? 'Select an original task, add a prompt, then click "Generate Video".' : 'Describe your shot (and add any reference/frame/video), then click "Generate Video".' }}</p>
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
import { useExtendListAuth } from '~/composables/useExtendListAuth'
import { useFileUploadUrlCache } from '~/composables/useFileUploadUrlCache'

const router = useRouter()
const route = useRoute()
const { showError } = useToast()
const { post, get } = useApi()
const { fetchRecordDetailOnce, pollRecordByStatus } = useRecordPolling()
const { fetchPrices, getPrice, formatCredits, discount } = useModelPrice()
const { isAuthenticated, guardExtendListFetch } = useExtendListAuth()
const { getUrlsForFiles } = useFileUploadUrlCache()
const batchUploadUrl = useBatchUploadUrl()

const GEN_MODEL = 'gemini-omni-flash-1-2'
const EXTEND_MODEL = 'gemini-omni-flash-1-2-extend'
const EXTEND_LIST_MODEL = 'gemini-omni-flash-1-2'

const modeTabToPath = {
  '1-2': '/home/gemini-omni/1-2',
  extend: '/home/gemini-omni/extend'
}
const pathToMode = {
  '/home/gemini-omni/1-2': '1-2',
  '/home/gemini-omni/extend': 'extend'
}

const mode = ref(pathToMode[route.path] || '1-2')
const isGen = computed(() => mode.value === '1-2')
const isExtend = computed(() => mode.value === 'extend')

function goToTab(m) {
  mode.value = m
  router.push(modeTabToPath[m] || modeTabToPath['1-2'])
}

watch(() => route.path, (path) => {
  const m = pathToMode[path]
  if (m && mode.value !== m) mode.value = m
}, { immediate: true })

watch(mode, (m) => {
  const path = modeTabToPath[m]
  if (path && route.path !== path) router.replace(path)
  if (m === 'extend') fetchExtendList(true)
})

// ===== 统一入口输入模式 =====
const inputModes = [
  { key: 'text', label: 'Text', icon: 'fas fa-font' },
  { key: 'reference', label: 'Reference', icon: 'fas fa-images' },
  { key: 'character', label: 'Character', icon: 'fas fa-user' },
  { key: 'frame', label: 'First/Last Frame', icon: 'fas fa-film' },
  { key: 'video-edit', label: 'Video Edit', icon: 'fas fa-scissors' }
]
const inputModeHint = computed(() => {
  const map = {
    text: 'Generate from a text prompt only.',
    reference: 'Guide the video with up to 6 reference images.',
    character: 'Lock recurring identities with up to 2 character IDs.',
    frame: 'Keyframe from a first image, optionally to a last image (≤10s).',
    'video-edit': 'Re-render one uploaded clip; output follows the source.'
  }
  return map[formData.inputMode] || ''
})
function setInputMode(k) {
  formData.inputMode = k
  // 归一化时长上限（首尾帧 / 编辑模式不同）
  clampDurationToRange()
}

const resolutions = ['360p', '720p', '1080p', '4k']
const aspectRatios = ['16:9', '9:16', 'auto']

const formData = reactive({
  prompt: '',
  inputMode: 'text',
  imageUrls: [],
  characterIdsText: '',
  firstFrameUrl: '',
  lastFrameUrl: '',
  videoUrl: '',
  duration: 6,
  resolution: '720p',
  aspectRatio: '16:9',
  seeds: null,
  // extend
  taskId: '',
  extendImageUrls: [],
  sourceResolution: '',
  sourceDuration: null
})

// 时长范围：extend 3-10；1-2 首尾帧 3-10；1-2 其他 3-15
const durationMin = 3
const durationMax = computed(() => {
  if (isExtend.value) return 10
  if (isGen.value && formData.inputMode === 'frame' && formData.lastFrameUrl) return 10
  return 15
})
function clampDurationToRange() {
  const max = durationMax.value
  if (Number(formData.duration) > max) formData.duration = max
  if (Number(formData.duration) < durationMin) formData.duration = durationMin
}
watch(durationMax, () => clampDurationToRange())

onMounted(() => { fetchPrices() })

// ===== 上传 =====
const refUploadRef = ref(null)
const firstUploadRef = ref(null)
const lastUploadRef = ref(null)
const extendRefUploadRef = ref(null)
const videoInput = ref(null)
const isUploadingRef = ref(false)
const isUploadingFirst = ref(false)
const isUploadingLast = ref(false)
const isUploadingExtendRef = ref(false)
const isUploadingVideo = ref(false)
const videoDuration = ref(null)

const result = ref(null)
const isGenerating = ref(false)
const routeRecordId = computed(() => route.query['record-id'] || '')
const isDetailView = computed(() => !!routeRecordId.value)
const detailData = ref(null)

const videoDurationLabel = computed(() => {
  const d = Number(videoDuration.value)
  return d > 0 ? `${d}s` : 'duration pending'
})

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

async function handleRefFiles(files) {
  if (!files?.length) { formData.imageUrls = []; return }
  isUploadingRef.value = true
  try {
    const list = Array.isArray(files) ? files : [files]
    formData.imageUrls = (await uploadFilesToUrls(list)).filter(Boolean)
  } catch (e) {
    formData.imageUrls = []
    showError(e?.message || 'Upload failed')
  } finally { isUploadingRef.value = false }
}

async function handleFirstFile(files) {
  if (!files?.length) { formData.firstFrameUrl = ''; return }
  const file = Array.isArray(files) ? files[0] : files
  isUploadingFirst.value = true
  try {
    formData.firstFrameUrl = await uploadSingleFileToUrl(file)
  } catch (e) {
    showError(e?.message || 'Upload failed')
    formData.firstFrameUrl = ''
    firstUploadRef.value?.clearFiles?.()
  } finally { isUploadingFirst.value = false }
}

async function handleLastFile(files) {
  if (!files?.length) { formData.lastFrameUrl = ''; return }
  const file = Array.isArray(files) ? files[0] : files
  isUploadingLast.value = true
  try {
    formData.lastFrameUrl = await uploadSingleFileToUrl(file)
  } catch (e) {
    showError(e?.message || 'Upload failed')
    formData.lastFrameUrl = ''
    lastUploadRef.value?.clearFiles?.()
  } finally { isUploadingLast.value = false }
}

async function handleExtendRefFiles(files) {
  if (!files?.length) { formData.extendImageUrls = []; return }
  isUploadingExtendRef.value = true
  try {
    const list = Array.isArray(files) ? files : [files]
    formData.extendImageUrls = (await uploadFilesToUrls(list)).filter(Boolean)
  } catch (e) {
    formData.extendImageUrls = []
    showError(e?.message || 'Upload failed')
  } finally { isUploadingExtendRef.value = false }
}

function getVideoDurationSeconds(file) {
  return new Promise((resolve, reject) => {
    const video = document.createElement('video')
    const url = URL.createObjectURL(file)
    video.preload = 'metadata'
    video.addEventListener('loadedmetadata', () => {
      URL.revokeObjectURL(url)
      resolve(Number(video.duration) || 0)
    })
    video.addEventListener('error', () => {
      URL.revokeObjectURL(url)
      reject(new Error('Failed to read video duration'))
    })
    video.src = url
  })
}

async function handleVideoFile(e) {
  const file = e.target.files?.[0]
  if (!file) return
  isUploadingVideo.value = true
  try {
    let seconds = 0
    try { seconds = Math.round(await getVideoDurationSeconds(file)) } catch { /* duration unavailable */ }
    if (seconds > 0) {
      videoDuration.value = seconds
      formData.duration = Math.min(Math.max(seconds, durationMin), 15)
    }
    formData.videoUrl = await uploadSingleFileToUrl(file)
    if (!formData.videoUrl) { showError('Video upload failed'); formData.videoUrl = '' }
  } catch (err) {
    showError(err?.message || 'Video upload failed')
    formData.videoUrl = ''
  } finally {
    isUploadingVideo.value = false
    if (videoInput.value) videoInput.value.value = ''
  }
}

// ===== extend-list（源任务分辨率/时长回填）=====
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

watch(isAuthenticated, (authed) => {
  if (!authed) {
    guardExtendListFetch(extendList, { loadingRef: loadingExtendList, hasLoadedRef: hasLoadedExtendList })
    return
  }
  if (mode.value === 'extend') {
    hasLoadedExtendList.value = false
    fetchExtendList(true)
  }
})

// extend 选中源任务后回填分辨率与时长（供计价；详情页不覆盖）
watch([mode, () => formData.taskId], () => {
  if (mode.value !== 'extend') return
  if (isDetailView.value) return
  const item = extendList.value.find((it) => it.taskId === formData.taskId)
  formData.sourceResolution = item?.resolution || ''
  formData.sourceDuration = item?.duration != null && item.duration !== '' ? Number(item.duration) : null
})

const isExtendSourceUnsupported = computed(() =>
  isExtend.value && !!formData.taskId && !['360p', '720p'].includes(formData.sourceResolution)
)

const parsedCharacterIds = computed(() =>
  String(formData.characterIdsText || '')
    .split(',')
    .map((v) => v.trim())
    .filter(Boolean)
    .slice(0, 2)
)

// ===== 生成校验 =====
const durationValid = computed(() => {
  const dur = Number(formData.duration) || 0
  return dur >= durationMin && dur <= durationMax.value
})

const canGenerate = computed(() => {
  if (!formData.prompt.trim()) return false
  if (!durationValid.value) return false
  if (isExtend.value) {
    return !!formData.taskId && ['360p', '720p'].includes(formData.sourceResolution)
  }
  switch (formData.inputMode) {
    case 'reference': return formData.imageUrls.length >= 1
    case 'character': return parsedCharacterIds.value.length >= 1
    case 'frame': return !!formData.firstFrameUrl
    case 'video-edit': return !!formData.videoUrl
    case 'text':
    default: return true
  }
})

// ===== 计价（每秒单价 × resolution × 秒数）=====
const priceModelKey = computed(() => (isExtend.value ? EXTEND_MODEL : GEN_MODEL))
const priceQuality = computed(() => (isExtend.value ? formData.sourceResolution : formData.resolution))

const discountText = computed(() => {
  const rate = Number(discount?.value ?? 1)
  if (Number.isNaN(rate) || rate <= 0 || rate === 1) return ''
  const percent = (rate * 100).toFixed(0)
  return ` · ${percent}%`
})

const priceText = computed(() => {
  const q = priceQuality.value
  if (!q) return ''
  const perSecond = getPrice(priceModelKey.value, { duration: 1, quality: q })
  if (perSecond == null) return ''
  const dur = Number(formData.duration) || 0
  if (dur <= 0) return ''
  const str = formatCredits(perSecond * dur)
  if (!str) return ''
  return `· ${str} credits${discountText.value}`
})

// ===== 详情回填 =====
function detectInputModeFromOriginal(o) {
  if (Array.isArray(o.videoList) && o.videoList.length) return 'video-edit'
  if (o.firstFrameUrl || o.first_frame_url) return 'frame'
  if (Array.isArray(o.characterIds) && o.characterIds.length) return 'character'
  if (Array.isArray(o.imageUrls) && o.imageUrls.length) return 'reference'
  return 'text'
}

function fillFormFromOriginalData(o) {
  if (!o || typeof o !== 'object') return
  if (o.prompt != null) formData.prompt = String(o.prompt)
  if (o.duration != null) formData.duration = Number(o.duration)
  if (o.resolution != null) formData.resolution = String(o.resolution)
  if (o.aspectRatio != null) formData.aspectRatio = String(o.aspectRatio)
  if (o.seeds != null) formData.seeds = Number(o.seeds)
  if (o.taskId != null) formData.taskId = String(o.taskId)
  if (isGen.value) formData.inputMode = o.inputMode != null ? String(o.inputMode) : detectInputModeFromOriginal(o)
  if (Array.isArray(o.imageUrls)) {
    if (isExtend.value) formData.extendImageUrls = o.imageUrls.map(String)
    else formData.imageUrls = o.imageUrls.map(String)
  }
  if (Array.isArray(o.characterIds)) formData.characterIdsText = o.characterIds.map(String).join(', ')
  const first = o.firstFrameUrl || o.first_frame_url
  if (first) formData.firstFrameUrl = String(first)
  const last = o.lastFrameUrl || o.last_frame_url
  if (last) formData.lastFrameUrl = String(last)
  const video = Array.isArray(o.videoList) && o.videoList.length ? o.videoList[0] : (o.videoUrl || o.video_url)
  if (video) formData.videoUrl = String(video)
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
  } catch (e) { console.error('GeminiOmni load record detail failed:', e) }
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
function buildGenBody() {
  const body = {
    model: GEN_MODEL,
    prompt: formData.prompt.trim(),
    duration: Number(formData.duration),
    resolution: formData.resolution,
    aspectRatio: formData.aspectRatio
  }
  if (formData.inputMode === 'reference' && formData.imageUrls.length) body.imageUrls = formData.imageUrls
  else if (formData.inputMode === 'character' && parsedCharacterIds.value.length) body.characterIds = parsedCharacterIds.value
  else if (formData.inputMode === 'frame') {
    if (formData.firstFrameUrl) body.firstFrameUrl = formData.firstFrameUrl
    if (formData.lastFrameUrl) body.lastFrameUrl = formData.lastFrameUrl
  } else if (formData.inputMode === 'video-edit') {
    if (formData.videoUrl) body.videoList = [formData.videoUrl]
  }
  if (formData.seeds != null && formData.seeds !== '') body.seeds = Number(formData.seeds)
  return body
}

function buildExtendBody() {
  const body = {
    model: EXTEND_MODEL,
    taskId: formData.taskId.trim(),
    prompt: formData.prompt.trim(),
    duration: Number(formData.duration)
  }
  if (formData.extendImageUrls.length) body.imageUrls = formData.extendImageUrls
  return body
}

async function generate() {
  if (!canGenerate.value) return
  isGenerating.value = true
  try {
    const apiPath = isExtend.value ? '/api/video/gemini-omni/1-2/extend' : '/api/video/gemini-omni/1-2'
    const body = isExtend.value ? buildExtendBody() : buildGenBody()
    const data = await post(apiPath, body)
    const rid = data?.recordId ?? data?.data?.recordId
    if (rid) {
      router.push((modeTabToPath[mode.value] || '/home/gemini-omni/1-2') + '?record-id=' + encodeURIComponent(rid))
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
    a.download = `gemini-omni-video-${Date.now()}.mp4`
    a.click()
  }
}
</script>

<style scoped>
.gemini-omni-tool {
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
.form-input { width: 100%; padding: 10px 12px; border: 1px solid #d1d5db; border-radius: 8px; font-size: 14px; resize: vertical; box-sizing: border-box; }
.form-input:focus { outline: none; border-color: var(--flux-primary); }
.form-hint { font-size: 12px; color: #6b7280; line-height: 1.4; }
.char-count { font-size: 12px; color: #6b7280; text-align: right; }
.extend-warning { color: #ef4444; font-weight: 500; }

.file-input-hidden { position: absolute; opacity: 0; width: 0; height: 0; }
.upload-area { padding: 12px; border: 1px dashed #d1d5db; border-radius: 8px; background: #f9fafb; cursor: pointer; font-size: 14px; color: #6b7280; }
.upload-area:hover { border-color: var(--flux-primary); color: var(--flux-primary); }

.input-modes { display: flex; flex-wrap: wrap; gap: 6px; }
.input-mode-btn {
  padding: 7px 12px;
  border: 1px solid #e2e8f0;
  background: #fff;
  color: #64748b;
  border-radius: 8px;
  cursor: pointer;
  font-size: 13px;
  display: flex;
  align-items: center;
  gap: 6px;
  transition: all 0.2s ease;
}
.input-mode-btn:hover { border-color: var(--flux-primary); color: var(--flux-primary); }
.input-mode-btn.active { background: var(--flux-primary); color: #fff; border-color: var(--flux-primary); }

.select-with-arrow { position: relative; }
.select-with-arrow select { appearance: none; -webkit-appearance: none; padding-right: 36px; }
.select-arrow-icon { position: absolute; right: 12px; top: 50%; transform: translateY(-50%); pointer-events: none; color: #64748b; font-size: 12px; }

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

.detail-ref-urls { margin-top: 10px; display: flex; flex-direction: column; gap: 6px; }
.detail-ref-video { width: 100%; border-radius: 8px; }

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
}
</style>
