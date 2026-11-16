<template>
  <div class="vidu-tool">
    <div class="tool-header">
      <div class="tool-avatar">
        <img src="/tools-logo/Vidu.png" alt="Vidu" />
      </div>
      <div class="tool-details">
        <h3>Vidu</h3>
        <p class="tool-description">Vidu Q4 is Vidu's video model. Image to Video animates a single first-frame still and inherits its aspect ratio; Reference to Video composes a scene from up to 15 reference images plus up to 3 MP3 voice clips. Both render with optional synchronized audio. Credits are billed per second of duration multiplied by the output resolution.</p>
      </div>
    </div>

    <div class="mode-tabs-wrap">
      <div class="mode-tabs">
        <div
          class="mode-tab"
          :class="{ active: mode === 'q4-image-to-video' }"
          @click="goToTab('q4-image-to-video')"
        >
          <i class="fas fa-image"></i>
          <span>Q4 Image to Video</span>
        </div>
        <div
          class="mode-tab"
          :class="{ active: mode === 'q4-reference-to-video' }"
          @click="goToTab('q4-reference-to-video')"
        >
          <i class="fas fa-layer-group"></i>
          <span>Q4 Reference to Video</span>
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
            <!-- ===== Image to Video：首帧图片 ===== -->
            <div class="form-group" v-if="isImageMode">
              <label class="form-label">First Frame Image <span class="required">*</span></label>
              <UploadImage :readonly="isDetailView"
                ref="imageUploadRef"
                input-id="vidu-image-upload"
                label=""
                upload-text="Click to upload first frame"
                upload-hint="JPG, JPEG, PNG, WebP; max 50MB. Output inherits this image's aspect ratio."
                :max-files="1"
                :max-file-size="50 * 1024 * 1024"
                accept="image/jpeg,image/png,image/webp"
                :multiple="false"
                @update:files="handleImageFile"
              />
              <span v-if="isUploadingImage" class="form-hint">Uploading...</span>
              <div v-if="isDetailView && formData.imageUrl" class="detail-ref-urls">
                <span class="form-label">Input image (this task)</span>
                <img :src="formData.imageUrl" alt="first frame" class="detail-ref-image" />
              </div>
            </div>

            <!-- ===== Reference to Video：参考图（1-15） ===== -->
            <div class="form-group" v-if="isRefMode">
              <label class="form-label">Reference Images <span class="required">*</span> (1–15)</label>
              <UploadImage :readonly="isDetailView"
                ref="refUploadRef"
                input-id="vidu-ref-upload"
                label=""
                upload-text="Click to upload image(s)"
                upload-hint="JPG, JPEG, PNG, WebP; up to 15 images. Cite them in the prompt by order."
                :max-files="15"
                :max-file-size="50 * 1024 * 1024"
                accept="image/jpeg,image/png,image/webp"
                :multiple="true"
                @update:files="handleRefFiles"
              />
              <span v-if="isUploadingRef" class="form-hint">Uploading...</span>
            </div>

            <!-- ===== Reference to Video：参考音频（≤3 MP3） ===== -->
            <div class="form-group" v-if="isRefMode">
              <label class="form-label">Reference Audio (optional, up to 3 MP3)</label>
              <input ref="audioInput" type="file" accept="audio/mpeg,.mp3" class="file-input-hidden" multiple @change="handleAudioFiles" />
              <div class="upload-area" @click="audioInput && audioInput.click()">
                <span v-if="isUploadingAudio">Uploading...</span>
                <span v-else>{{ formData.referenceAudioUrls.length ? `${formData.referenceAudioUrls.length}/3 clips uploaded` : 'Click to upload MP3 clips (3–12s, ≤50MB each)' }}</span>
              </div>
              <div v-if="formData.referenceAudioUrls.length" class="audio-chips">
                <span v-for="(url, i) in formData.referenceAudioUrls" :key="url + i" class="audio-chip">
                  <i class="fas fa-music"></i> Audio {{ i + 1 }}
                  <button v-if="!isDetailView" type="button" class="chip-remove" @click="removeAudio(i)"><i class="fas fa-times"></i></button>
                </span>
              </div>
              <p class="form-hint">Reference them in the prompt by order, e.g. "using reference audio 1".</p>
            </div>

            <!-- Prompt：图生视频可选，参考生视频必填 -->
            <div class="form-group">
              <label for="vidu-prompt" class="form-label">
                Prompt
                <span v-if="isRefMode" class="required">*</span>
                <span v-else class="optional-tag">(optional)</span>
              </label>
              <textarea
                id="vidu-prompt"
                v-model="formData.prompt"
                class="form-input"
                rows="4"
                :maxlength="20000"
                :placeholder="isRefMode ? 'Describe the scene and cite inputs by order...' : 'Describe the motion and scene (optional)...'"
              ></textarea>
              <div class="char-count" v-if="formData.prompt">{{ formData.prompt.length }}/20000</div>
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

            <!-- Resolution -->
            <div class="form-group">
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

            <!-- Aspect ratio (reference mode only) -->
            <div class="form-group" v-if="isRefMode">
              <label class="form-label">Aspect Ratio</label>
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

            <!-- Audio toggle (both modes) -->
            <div class="form-group">
              <label class="form-label">Synchronized Audio</label>
              <div class="tab-group">
                <button
                  type="button"
                  class="tab-option"
                  :class="{ active: formData.audio }"
                  @click="formData.audio = true"
                ><i class="fas fa-volume-up"></i> On</button>
                <button
                  type="button"
                  class="tab-option"
                  :class="{ active: !formData.audio }"
                  @click="formData.audio = false"
                ><i class="fas fa-volume-mute"></i> Off</button>
              </div>
              <p class="form-hint">Generate synced dialogue and sound effects.</p>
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
          <p>{{ isRefMode ? 'Add reference images, write a prompt, then click "Generate Video".' : 'Upload a first-frame image (and any motion prompt), then click "Generate Video".' }}</p>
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
import { useFileUploadUrlCache } from '~/composables/useFileUploadUrlCache'

const router = useRouter()
const route = useRoute()
const { showError } = useToast()
const { post } = useApi()
const { fetchRecordDetailOnce, pollRecordByStatus } = useRecordPolling()
const { fetchPrices, getPrice, formatCredits, discount } = useModelPrice()
const { getUrlsForFiles } = useFileUploadUrlCache()
const batchUploadUrl = useBatchUploadUrl()

const IMG_MODEL = 'vidu-q4-image-to-video'
const REF_MODEL = 'vidu-q4-reference-to-video'

const modeTabToPath = {
  'q4-image-to-video': '/home/vidu/q4-image-to-video',
  'q4-reference-to-video': '/home/vidu/q4-reference-to-video'
}
const pathToMode = {
  '/home/vidu/q4-image-to-video': 'q4-image-to-video',
  '/home/vidu/q4-reference-to-video': 'q4-reference-to-video'
}

const mode = ref(pathToMode[route.path] || 'q4-image-to-video')
const isImageMode = computed(() => mode.value === 'q4-image-to-video')
const isRefMode = computed(() => mode.value === 'q4-reference-to-video')

function goToTab(m) {
  mode.value = m
  router.push(modeTabToPath[m] || modeTabToPath['q4-image-to-video'])
}

watch(() => route.path, (path) => {
  const m = pathToMode[path]
  if (m && mode.value !== m) mode.value = m
}, { immediate: true })

watch(mode, (m) => {
  const path = modeTabToPath[m]
  if (path && route.path !== path && !route.query['record-id']) router.replace(path)
})

const resolutions = ['540p', '720p', '1080p', '2k', '4k']
const aspectRatios = ['16:9', '9:16', '1:1', '4:3', '3:4']

const durationMin = 3
const durationMax = 16

const formData = reactive({
  prompt: '',
  imageUrl: '',
  referenceImageUrls: [],
  referenceAudioUrls: [],
  duration: 5,
  resolution: '720p',
  aspectRatio: '16:9',
  audio: true
})

// ===== 上传 =====
const imageUploadRef = ref(null)
const refUploadRef = ref(null)
const audioInput = ref(null)
const isUploadingImage = ref(false)
const isUploadingRef = ref(false)
const isUploadingAudio = ref(false)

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

async function handleImageFile(files) {
  if (!files?.length) { formData.imageUrl = ''; return }
  const file = Array.isArray(files) ? files[0] : files
  isUploadingImage.value = true
  try {
    formData.imageUrl = await uploadSingleFileToUrl(file)
  } catch (e) {
    showError(e?.message || 'Upload failed')
    formData.imageUrl = ''
    imageUploadRef.value?.clearFiles?.()
  } finally { isUploadingImage.value = false }
}

async function handleRefFiles(files) {
  if (!files?.length) { formData.referenceImageUrls = []; return }
  isUploadingRef.value = true
  try {
    const list = Array.isArray(files) ? files : [files]
    formData.referenceImageUrls = (await uploadFilesToUrls(list)).filter(Boolean)
  } catch (e) {
    formData.referenceImageUrls = []
    showError(e?.message || 'Upload failed')
  } finally { isUploadingRef.value = false }
}

function getAudioDurationSeconds(file) {
  return new Promise((resolve, reject) => {
    const audio = document.createElement('audio')
    const url = URL.createObjectURL(file)
    audio.preload = 'metadata'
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

async function handleAudioFiles(e) {
  const files = Array.from(e.target.files || [])
  if (!files.length) return
  isUploadingAudio.value = true
  try {
    const room = 3 - formData.referenceAudioUrls.length
    if (room <= 0) { showError('Up to 3 audio clips allowed'); return }
    const valid = []
    for (const file of files) {
      const isMp3 = /\.mp3$/i.test(file.name) || file.type === 'audio/mpeg'
      if (!isMp3) { showError(`Only MP3 audio is allowed (${file.name})`); continue }
      if (file.size > 50 * 1024 * 1024) { showError(`Audio exceeds 50MB (${file.name})`); continue }
      let seconds = 0
      try { seconds = Math.round(await getAudioDurationSeconds(file)) } catch { showError(`Failed to read audio duration (${file.name})`); continue }
      if (seconds < 3 || seconds > 12) { showError(`Audio must be 3–12s (${file.name}: ${seconds}s)`); continue }
      valid.push(file)
    }
    if (!valid.length) return
    const urls = await uploadFilesToUrls(valid.slice(0, room))
    formData.referenceAudioUrls = [...formData.referenceAudioUrls, ...urls.filter(Boolean)].slice(0, 3)
  } catch (err) {
    showError(err?.message || 'Audio upload failed')
  } finally {
    isUploadingAudio.value = false
    if (audioInput.value) audioInput.value.value = ''
  }
}

function removeAudio(i) {
  formData.referenceAudioUrls.splice(i, 1)
}

// ===== 生成校验 =====
const durationValid = computed(() => {
  const dur = Number(formData.duration) || 0
  return dur >= durationMin && dur <= durationMax
})

const canGenerate = computed(() => {
  if (!durationValid.value) return false
  if (isImageMode.value) return !!formData.imageUrl
  // reference mode: prompt + ≥1 image required
  return !!formData.prompt.trim() && formData.referenceImageUrls.length >= 1
})

// ===== 计价（每秒单价 × resolution × 秒数）=====
const priceModelKey = computed(() => (isRefMode.value ? REF_MODEL : IMG_MODEL))

const discountText = computed(() => {
  const rate = Number(discount?.value ?? 1)
  if (Number.isNaN(rate) || rate <= 0 || rate === 1) return ''
  const percent = (rate * 100).toFixed(0)
  return ` · ${percent}%`
})

const priceText = computed(() => {
  const q = formData.resolution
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
function fillFormFromOriginalData(o) {
  if (!o || typeof o !== 'object') return
  if (o.prompt != null) formData.prompt = String(o.prompt)
  if (o.duration != null) formData.duration = Number(o.duration)
  if (o.resolution != null) formData.resolution = String(o.resolution)
  if (o.aspectRatio != null) formData.aspectRatio = String(o.aspectRatio)
  if (o.audio != null) formData.audio = Boolean(o.audio)
  if (o.imageUrl != null) formData.imageUrl = String(o.imageUrl)
  if (Array.isArray(o.referenceImageUrls)) formData.referenceImageUrls = o.referenceImageUrls.map(String)
  if (Array.isArray(o.referenceAudioUrls)) formData.referenceAudioUrls = o.referenceAudioUrls.map(String)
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
  } catch (e) { console.error('Vidu load record detail failed:', e) }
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
  if (isImageMode.value) {
    const body = {
      model: IMG_MODEL,
      imageUrl: formData.imageUrl,
      duration: Number(formData.duration),
      resolution: formData.resolution,
      audio: !!formData.audio
    }
    if (formData.prompt.trim()) body.prompt = formData.prompt.trim()
    return body
  }
  const body = {
    model: REF_MODEL,
    prompt: formData.prompt.trim(),
    referenceImageUrls: formData.referenceImageUrls,
    duration: Number(formData.duration),
    resolution: formData.resolution,
    aspectRatio: formData.aspectRatio,
    audio: !!formData.audio
  }
  if (formData.referenceAudioUrls.length) body.referenceAudioUrls = formData.referenceAudioUrls
  return body
}

async function generate() {
  if (!canGenerate.value) return
  isGenerating.value = true
  try {
    const apiPath = isRefMode.value ? '/api/video/vidu/q4-reference-to-video' : '/api/video/vidu/q4-image-to-video'
    const data = await post(apiPath, buildBody())
    const rid = data?.recordId ?? data?.data?.recordId
    if (rid) {
      router.push((modeTabToPath[mode.value] || '/home/vidu/q4-image-to-video') + '?record-id=' + encodeURIComponent(rid))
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
    a.download = `vidu-video-${Date.now()}.mp4`
    a.click()
  }
}
</script>

<style scoped>
.vidu-tool {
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
.form-input { width: 100%; padding: 10px 12px; border: 1px solid #d1d5db; border-radius: 8px; font-size: 14px; resize: vertical; box-sizing: border-box; }
.form-input:focus { outline: none; border-color: var(--flux-primary); }
.form-hint { font-size: 12px; color: #6b7280; line-height: 1.4; }
.char-count { font-size: 12px; color: #6b7280; text-align: right; }

.file-input-hidden { position: absolute; opacity: 0; width: 0; height: 0; }
.upload-area { padding: 12px; border: 1px dashed #d1d5db; border-radius: 8px; background: #f9fafb; cursor: pointer; font-size: 14px; color: #6b7280; }
.upload-area:hover { border-color: var(--flux-primary); color: var(--flux-primary); }

.audio-chips { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 4px; }
.audio-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 10px;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  background: #fff;
  font-size: 12px;
  color: var(--flux-muted);
}
.chip-remove { background: none; border: none; color: #94a3b8; cursor: pointer; font-size: 12px; padding: 0; display: inline-flex; align-items: center; }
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

.detail-ref-urls { margin-top: 10px; display: flex; flex-direction: column; gap: 6px; }
.detail-ref-image { width: 100%; max-width: 240px; border-radius: 8px; }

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
