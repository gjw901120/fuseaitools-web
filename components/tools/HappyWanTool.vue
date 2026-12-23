<template>
  <div class="happywan-tool">
    <div class="tool-header">
      <div class="tool-avatar">
        <img src="/tools-logo/HappyWan.png" alt="HappyWan" />
      </div>
      <div class="tool-details">
        <h3>HappyWan</h3>
        <p class="tool-description">HappyWan is a unified-entry video model: one form covers text-to-video, first/last-frame, and full reference workflows (up to 50 images, 10 videos, 10 audio clips) with auto / reference / edit / extend task types. HappyWan Prime adds 4K with HDR, UHD/DCI ratios and a separate input-video price scene. Credits are billed per second of duration multiplied by the output resolution.</p>
      </div>
    </div>

    <div class="mode-tabs-wrap">
      <div class="mode-tabs">
        <div
          v-for="m in modeList"
          :key="m.id"
          class="mode-tab"
          :class="{ active: mode === m.id }"
          @click="goToTab(m.id)"
        >
          <i :class="m.icon"></i>
          <span>{{ m.label }}</span>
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
            <!-- ===== 输入模式分段器 ===== -->
            <div class="form-group">
              <label class="form-label">Input Mode</label>
              <div class="tab-group">
                <button type="button" class="tab-option" :class="{ active: formData.inputMode === 'text' }" @click="setInputMode('text')"><i class="fas fa-font"></i> Text</button>
                <button type="button" class="tab-option" :class="{ active: formData.inputMode === 'frame' }" @click="setInputMode('frame')"><i class="fas fa-image"></i> First/Last Frame</button>
                <button type="button" class="tab-option" :class="{ active: formData.inputMode === 'reference' }" @click="setInputMode('reference')"><i class="fas fa-layer-group"></i> Reference</button>
              </div>
              <div class="form-hint">One entry, three mutually-exclusive inputs. Switch to reveal the matching fields.</div>
            </div>

            <!-- ===== 首尾帧 ===== -->
            <template v-if="formData.inputMode === 'frame'">
              <div class="form-group">
                <label class="form-label">First Frame (optional)</label>
                <UploadImage :readonly="isDetailView"
                  input-id="happywan-first-frame-upload"
                  label="" upload-text="Click to upload first frame"
                  upload-hint="JPEG, PNG, WebP; strictly used as the first frame. Cannot combine with reference media."
                  :max-files="1" :max-file-size="20 * 1024 * 1024"
                  accept="image/jpeg,image/png,image/webp" :multiple="false"
                  @update:files="handleFirstFrameFile"
                />
              </div>
              <div class="form-group">
                <label class="form-label">Last Frame (optional)</label>
                <UploadImage :readonly="isDetailView"
                  input-id="happywan-last-frame-upload"
                  label="" upload-text="Click to upload last frame"
                  upload-hint="Can be sent alone or together with the first frame."
                  :max-files="1" :max-file-size="20 * 1024 * 1024"
                  accept="image/jpeg,image/png,image/webp" :multiple="false"
                  @update:files="handleLastFrameFile"
                />
              </div>
              <div v-if="!formData.firstFrameUrl && !formData.lastFrameUrl" class="form-hint">Provide at least one frame in this mode.</div>
            </template>

            <!-- ===== 全能力参考 ===== -->
            <template v-if="formData.inputMode === 'reference'">
              <div class="form-group">
                <label class="form-label">Reference Images (max 50)</label>
                <UploadImage :readonly="isDetailView"
                  ref="refImageUploadRef"
                  input-id="happywan-ref-image-upload"
                  label="" upload-text="Click to upload reference images"
                  upload-hint="Mapped to Image1, Image2… in the prompt; cannot combine with first/last frame."
                  :max-files="50" :max-file-size="20 * 1024 * 1024"
                  accept="image/jpeg,image/png,image/webp" :multiple="true"
                  @update:files="handleRefImages"
                />
                <div v-if="formData.refImageUrls.length" class="hw-ref-count">{{ formData.refImageUrls.length }}/50 images</div>
              </div>
              <div class="form-group">
                <label class="form-label">Reference Videos (max 10)</label>
                <input ref="refVideoInputRef" type="file" accept="video/mp4,video/quicktime" class="hw-video-input" multiple @change="handleRefVideos" />
                <div class="hw-upload-box" @click="!isUploadingRefVideos && !formData.refVideoUrls.length && triggerRefVideoInput()">
                  <div v-if="isUploadingRefVideos" class="hw-uploading"><i class="fas fa-spinner fa-spin"></i> Uploading...</div>
                  <template v-else-if="formData.refVideoUrls.length">
                    <div class="hw-media-block" @click.stop>
                      <div class="hw-video-list">
                        <div v-for="(url, idx) in formData.refVideoUrls" :key="'hw-v-' + idx" class="hw-video-tile">
                          <video :src="url" controls playsinline preload="metadata"></video>
                          <button type="button" class="hw-media-remove" title="Remove" @click.stop="removeRefVideoAt(idx)">×</button>
                        </div>
                      </div>
                      <div class="hw-media-actions">
                        <button type="button" class="action-btn" @click.stop="triggerRefVideoInput">Replace all</button>
                        <span class="form-hint">Input video duration is also billed.</span>
                      </div>
                    </div>
                  </template>
                  <div v-else class="hw-placeholder"><i class="fas fa-cloud-upload-alt"></i><span>Click to upload reference videos</span></div>
                </div>
              </div>
              <div class="form-group">
                <label class="form-label">Reference Audio (max 10)</label>
                <input ref="refAudioInputRef" type="file" accept="audio/wav,audio/mpeg,audio/mp3" class="hw-video-input" multiple @change="handleRefAudios" />
                <div class="hw-upload-box" @click="!isUploadingRefAudios && !formData.refAudioUrls.length && triggerRefAudioInput()">
                  <div v-if="isUploadingRefAudios" class="hw-uploading"><i class="fas fa-spinner fa-spin"></i> Uploading...</div>
                  <template v-else-if="formData.refAudioUrls.length">
                    <div class="hw-media-block" @click.stop>
                      <div class="hw-audio-list">
                        <div v-for="(url, idx) in formData.refAudioUrls" :key="'hw-a-' + idx" class="hw-audio-row">
                          <audio :src="url" controls></audio>
                          <button type="button" class="hw-media-remove" title="Remove" @click.stop="removeRefAudioAt(idx)">×</button>
                        </div>
                      </div>
                      <div class="hw-media-actions">
                        <button type="button" class="action-btn" @click.stop="triggerRefAudioInput">Replace all</button>
                        <span class="form-hint">Mapped to Audio1, Audio2…</span>
                      </div>
                    </div>
                  </template>
                  <div v-else class="hw-placeholder"><i class="fas fa-cloud-upload-alt"></i><span>Click to upload reference audio</span></div>
                </div>
              </div>
              <div class="form-group">
                <label class="form-label">Task Type</label>
                <div class="tab-group">
                  <button
                    v-for="t in taskTypes"
                    :key="'hw-tt-' + t.value"
                    type="button"
                    class="tab-option"
                    :class="{ active: formData.referenceTaskType === t.value }"
                    @click="setTaskType(t.value)"
                  >{{ t.label }}</button>
                </div>
                <div class="form-hint">auto (default) · reference: re-compose with materials · edit / extend require at least one reference video and only support adaptive aspect ratio.</div>
              </div>
            </template>

            <!-- Prompt -->
            <div class="form-group">
              <label for="happywan-prompt" class="form-label">
                Prompt
                <span v-if="formData.inputMode === 'text'" class="required">*</span>
                <span v-else class="optional-tag">(optional)</span>
              </label>
              <textarea
                id="happywan-prompt"
                v-model="formData.prompt"
                class="form-input"
                rows="4"
                :maxlength="20000"
                :placeholder="promptPlaceholder"
              ></textarea>
              <div class="char-count">{{ (formData.prompt || '').length }}/20000</div>
              <div class="form-hint">{{ promptHint }}</div>
            </div>

            <!-- Resolution -->
            <div class="form-group">
              <label class="form-label">Resolution</label>
              <div class="tab-group">
                <button
                  v-for="r in resolutionOptions"
                  :key="'hw-res-' + r"
                  type="button"
                  class="tab-option"
                  :class="{ active: formData.resolution === r }"
                  @click="setResolution(r)"
                >{{ r }}</button>
              </div>
              <div v-if="isPrime" class="form-hint">4K unlocks the HDR dynamic range and the 4k / 4k_hdr price tiers.</div>
            </div>

            <!-- Dynamic Range (Prime only) -->
            <div class="form-group" v-if="isPrime">
              <label class="form-label">Dynamic Range</label>
              <div class="tab-group">
                <button type="button" class="tab-option" :class="{ active: formData.dynamicRange === 'sdr' }" @click="setDynamicRange('sdr')">SDR</button>
                <button type="button" class="tab-option" :class="{ active: formData.dynamicRange === 'hdr' }" @click="setDynamicRange('hdr')">HDR</button>
              </div>
              <div class="form-hint">HDR is only available at 4K and is priced as its own tier (4k_hdr).</div>
            </div>

            <!-- Aspect Ratio -->
            <div class="form-group">
              <label class="form-label">Aspect Ratio</label>
              <div class="tab-group">
                <button
                  v-for="a in aspectOptions"
                  :key="'hw-ar-' + a"
                  type="button"
                  class="tab-option"
                  :class="{ active: formData.aspectRatio === a }"
                  :disabled="isAspectLocked"
                  @click="!isAspectLocked && (formData.aspectRatio = a)"
                >{{ a }}</button>
              </div>
              <div v-if="isAspectLocked" class="form-hint">Edit / extend outputs only support adaptive.</div>
              <div v-else-if="isPrime" class="form-hint">UHD / DCI take effect at 4K output.</div>
            </div>

            <!-- Duration -->
            <div class="form-group">
              <label class="form-label">Duration</label>
              <input v-model.number="formData.durationNum" type="range" class="duration-range" min="2" max="45" step="1" />
              <div class="form-hint">{{ formData.durationNum }}s (2–45s). Billed per second; with reference videos their duration is billed too.</div>
            </div>

            <!-- Audio track toggle -->
            <div class="form-group">
              <label class="checkbox-label">
                <input v-model="formData.audio" type="checkbox" />
                <span>Include audio track</span>
              </label>
              <div class="form-hint">Does not affect the unit price; billed per second by resolution.</div>
            </div>

            <!-- Output format -->
            <div class="form-group">
              <label class="form-label">Output Format</label>
              <div class="tab-group">
                <button type="button" class="tab-option" :class="{ active: formData.outputFormat === 'mp4' }" @click="formData.outputFormat = 'mp4'">MP4</button>
                <button type="button" class="tab-option" :class="{ active: formData.outputFormat === 'mov' }" @click="formData.outputFormat = 'mov'">MOV</button>
              </div>
            </div>

            <!-- Extra toggles -->
            <div class="form-group">
              <label class="checkbox-label">
                <input v-model="formData.returnLastFrame" type="checkbox" />
                <span>Return last frame image</span>
              </label>
              <label class="checkbox-label">
                <input v-model="formData.nsfwChecker" type="checkbox" />
                <span>NSFW content checker</span>
              </label>
            </div>

            <!-- 详情页：任务输入素材回显 -->
            <div v-if="isDetailView && detailInputImages.length" class="detail-ref-urls">
              <span class="form-label">Input images (this task)</span>
              <img v-for="u in detailInputImages" :key="'hw-d-img-' + u" :src="u" alt="input image" class="detail-ref-image" />
            </div>
            <div v-if="isDetailView && detailInputVideos.length" class="detail-ref-urls">
              <span class="form-label">Input videos (this task)</span>
              <video v-for="u in detailInputVideos" :key="'hw-d-vid-' + u" :src="u" controls playsinline preload="metadata" class="detail-ref-video"></video>
            </div>
            <div v-if="isDetailView && detailInputAudios.length" class="detail-ref-urls">
              <span class="form-label">Input audio (this task)</span>
              <audio v-for="u in detailInputAudios" :key="'hw-d-aud-' + u" :src="u" controls></audio>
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
          <div v-if="displayResult?.lastFrameUrl" class="video-result hw-last-frame">
            <span class="form-label">Returned last frame</span>
            <img :src="displayResult.lastFrameUrl" alt="last frame" class="detail-ref-image" />
          </div>
        </div>
        <div v-else class="empty-state">
          <h4>No video generated yet</h4>
          <p>{{ formData.inputMode === 'text' ? 'Write a prompt, then click "Generate Video".' : formData.inputMode === 'frame' ? 'Upload a first and/or last frame, then click "Generate Video".' : 'Add reference media (images, videos or audio), then click "Generate Video".' }}</p>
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
import { useFileUploadUrlCache } from '~/composables/useFileUploadUrlCache'
import { createToolTabs } from '~/composables/useToolTabs'

const router = useRouter()
const route = useRoute()
const { showError } = useToast()
const { post } = useApi()
const { fetchRecordDetailOnce, pollRecordByStatus } = useRecordPolling()
const { fetchPrices, getPrice, formatCredits, discount } = useModelPrice()
const { getUrlsForFiles } = useFileUploadUrlCache()
const batchUploadUrl = useBatchUploadUrl()

const HAPPYWAN_TABS = [
  { id: 'video', label: 'HappyWan Video', icon: 'fas fa-wand-magic-sparkles' },
  { id: 'video-prime', label: 'HappyWan Prime', icon: 'fas fa-bolt' }
]
const { modeList, tabToPath: modeTabToPath, pathToTab: pathToMode } = createToolTabs(HAPPYWAN_TABS, '/home/happywan')

const mode = ref(pathToMode[route.path] || 'video')
const isPrime = computed(() => mode.value === 'video-prime')

function goToTab(m) {
  if (mode.value === m) return
  mode.value = m
  const path = modeTabToPath[m]
  if (path) router.push(path)
}

watch(() => route.path, (path) => {
  const m = pathToMode[path]
  if (m && mode.value !== m) mode.value = m
}, { immediate: true })

const STD_MODEL = 'happywan-video'
const PRIME_MODEL = 'happywan-video-prime'
const modelKeyByMode = { 'video': STD_MODEL, 'video-prime': PRIME_MODEL }
const apiPathByMode = { 'video': '/api/video/happywan/video', 'video-prime': '/api/video/happywan/video-prime' }

const taskTypes = [
  { value: 'auto', label: 'Auto' },
  { value: 'reference', label: 'Reference' },
  { value: 'edit', label: 'Edit' },
  { value: 'extend', label: 'Extend' }
]

const resolutionOptions = computed(() => (isPrime.value ? ['480p', '720p', '1080p', '4k'] : ['480p', '720p', '1080p']))
const aspectOptions = computed(() => (isPrime.value
  ? ['adaptive', '21:9', '16:9', '4:3', '1:1', '3:4', '9:16', 'UHD', 'DCI']
  : ['adaptive', '21:9', '16:9', '4:3', '1:1', '3:4', '9:16']))
const isEditOrExtend = computed(() => formData.referenceTaskType === 'edit' || formData.referenceTaskType === 'extend')
const isAspectLocked = computed(() => formData.inputMode === 'reference' && isEditOrExtend.value)

const formData = reactive({
  inputMode: 'text', // text | frame | reference
  prompt: '',
  firstFrameUrl: '',
  lastFrameUrl: '',
  refImageUrls: [],
  refVideoUrls: [],
  refAudioUrls: [],
  referenceTaskType: 'auto',
  resolution: '1080p',
  dynamicRange: 'sdr',
  aspectRatio: 'adaptive',
  durationNum: 5,
  audio: true,
  outputFormat: 'mp4',
  returnLastFrame: false,
  nsfwChecker: false
})

const promptPlaceholder = computed(() => {
  if (formData.inputMode === 'text') return 'Describe the video you want (required for text-to-video, up to 20000 characters).'
  if (formData.inputMode === 'frame') return 'Optional. Describe the motion between frames (up to 20000 characters).'
  return 'Optional. Cite materials in order: Image1 / Video1 / Audio1 (up to 20000 characters).'
})
const promptHint = computed(() => formData.inputMode === 'text'
  ? 'Required for text-to-video. Max 20000 characters, Chinese or English.'
  : 'Optional with media input. Max 20000 characters. Reference mode: cite materials as Image1/Video1/Audio1.')

function setInputMode(m) { formData.inputMode = m }
function setResolution(r) {
  formData.resolution = r
  if (r !== '4k') formData.dynamicRange = 'sdr'
}
function setDynamicRange(v) {
  if (v === 'hdr' && formData.resolution !== '4k') {
    showError('HDR is only available at 4K resolution')
    return
  }
  formData.dynamicRange = v
}
function setTaskType(t) {
  formData.referenceTaskType = t
  if (t === 'edit' || t === 'extend') formData.aspectRatio = 'adaptive'
}

// ===== 上传 =====
const refImageUploadRef = ref(null)
const refVideoInputRef = ref(null)
const refAudioInputRef = ref(null)
const isUploadingRefVideos = ref(false)
const isUploadingRefAudios = ref(false)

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

async function handleFirstFrameFile(files) {
  if (!files?.length) { formData.firstFrameUrl = ''; return }
  const file = Array.isArray(files) ? files[0] : files
  try {
    formData.firstFrameUrl = await uploadSingleFileToUrl(file)
  } catch (e) {
    showError(e?.message || 'Upload failed')
    formData.firstFrameUrl = ''
  }
}

async function handleLastFrameFile(files) {
  if (!files?.length) { formData.lastFrameUrl = ''; return }
  const file = Array.isArray(files) ? files[0] : files
  try {
    formData.lastFrameUrl = await uploadSingleFileToUrl(file)
  } catch (e) {
    showError(e?.message || 'Upload failed')
    formData.lastFrameUrl = ''
  }
}

async function handleRefImages(files) {
  const list = Array.isArray(files) ? files : (files ? [files] : [])
  if (!list.length) { formData.refImageUrls = []; return }
  const urls = await getUrlsForFiles(list, uploadFilesToUrls)
  formData.refImageUrls = urls.filter(Boolean).slice(0, 50)
}

function triggerRefVideoInput() { refVideoInputRef.value?.click() }
function triggerRefAudioInput() { refAudioInputRef.value?.click() }

async function handleRefVideos(e) {
  const files = Array.from(e.target.files || [])
  if (!files.length) return
  isUploadingRefVideos.value = true
  try { formData.refVideoUrls = await uploadFilesToUrls(files) }
  catch (err) { showError(err?.message || 'Upload failed'); formData.refVideoUrls = [] }
  finally { isUploadingRefVideos.value = false; e.target.value = '' }
}
function removeRefVideoAt(idx) { formData.refVideoUrls.splice(idx, 1) }

async function handleRefAudios(e) {
  const files = Array.from(e.target.files || [])
  if (!files.length) return
  isUploadingRefAudios.value = true
  try { formData.refAudioUrls = await uploadFilesToUrls(files) }
  catch (err) { showError(err?.message || 'Upload failed'); formData.refAudioUrls = [] }
  finally { isUploadingRefAudios.value = false; e.target.value = '' }
}
function removeRefAudioAt(idx) { formData.refAudioUrls.splice(idx, 1) }

// ===== 生成校验（对齐 DTO validateMediaWithException）=====
const canGenerate = computed(() => {
  if (isDetailView.value) return false
  const p = (formData.prompt || '').trim()
  if (p.length > 20000) return false
  const dur = Number(formData.durationNum) || 0
  if (dur < 2 || dur > 45) return false
  if (formData.inputMode === 'text') return p.length >= 1
  if (formData.inputMode === 'frame') return !!formData.firstFrameUrl || !!formData.lastFrameUrl
  // reference
  const total = formData.refImageUrls.length + formData.refVideoUrls.length + formData.refAudioUrls.length
  if (total <= 0) return false
  if (isEditOrExtend.value && !formData.refVideoUrls.length) return false
  return true
})

// ===== 计价 =====
// 标准版：PER_DURATION_QUALITY（每秒单价 × quality）
// Prime：PER_DURATION_QUALITY_SCENE——quality: 4k+hdr→4k_hdr，其余=resolution 裸值；scene: 有参考视频=input_video，否则=output_video
const priceQualityKey = computed(() => (isPrime.value && formData.resolution === '4k' && formData.dynamicRange === 'hdr' ? '4k_hdr' : formData.resolution))

const discountText = computed(() => {
  const rate = Number(discount?.value ?? 1)
  if (Number.isNaN(rate) || rate <= 0 || rate === 1) return ''
  const percent = (rate * 100).toFixed(0)
  return ` · ${percent}%`
})

const priceText = computed(() => {
  const modelKey = modelKeyByMode[mode.value]
  if (!modelKey) return ''
  const fields = { duration: 1, quality: priceQualityKey.value }
  if (isPrime.value) fields.scene = formData.refVideoUrls.length ? 'input_video' : 'output_video'
  const perSecond = getPrice(modelKey, fields)
  if (perSecond == null) return ''
  const billSec = Math.max(2, Math.min(45, Number(formData.durationNum) || 5))
  const str = formatCredits(perSecond * billSec)
  if (!str) return ''
  return `· ${str} credits${discountText.value}`
})

// ===== 详情回填 =====
function fillFormFromOriginalData(o) {
  if (!o || typeof o !== 'object') return
  if (o.prompt != null) formData.prompt = String(o.prompt)
  if (o.duration != null) formData.durationNum = Number(o.duration) || formData.durationNum
  if (o.resolution != null) formData.resolution = String(o.resolution)
  if (o.dynamicRange != null) formData.dynamicRange = String(o.dynamicRange)
  else if (o.dynamic_range != null) formData.dynamicRange = String(o.dynamic_range)
  if (o.aspectRatio != null) formData.aspectRatio = String(o.aspectRatio)
  else if (o.aspect_ratio != null) formData.aspectRatio = String(o.aspect_ratio)
  if (o.referenceTaskType != null) formData.referenceTaskType = String(o.referenceTaskType)
  else if (o.reference_task_type != null) formData.referenceTaskType = String(o.reference_task_type)
  if ('audio' in o) formData.audio = !!o.audio
  if (o.outputFormat != null) formData.outputFormat = String(o.outputFormat)
  else if (o.output_format != null) formData.outputFormat = String(o.output_format)
  if ('returnLastFrame' in o) formData.returnLastFrame = !!o.returnLastFrame
  else if ('return_last_frame' in o) formData.returnLastFrame = !!o.return_last_frame
  if ('nsfwChecker' in o) formData.nsfwChecker = !!o.nsfwChecker
  else if ('nsfw_checker' in o) formData.nsfwChecker = !!o.nsfw_checker
  if (o.firstFrameUrl != null) formData.firstFrameUrl = String(o.firstFrameUrl)
  else if (o.first_frame_url != null) formData.firstFrameUrl = String(o.first_frame_url)
  if (o.lastFrameUrl != null) formData.lastFrameUrl = String(o.lastFrameUrl)
  else if (o.last_frame_url != null) formData.lastFrameUrl = String(o.last_frame_url)
  if (Array.isArray(o.referenceImageUrls)) formData.refImageUrls = [...o.referenceImageUrls]
  else if (Array.isArray(o.reference_image_urls)) formData.refImageUrls = [...o.reference_image_urls]
  if (Array.isArray(o.referenceVideoUrls)) formData.refVideoUrls = [...o.referenceVideoUrls]
  else if (Array.isArray(o.reference_video_urls)) formData.refVideoUrls = [...o.reference_video_urls]
  if (Array.isArray(o.referenceAudioUrls)) formData.refAudioUrls = [...o.referenceAudioUrls]
  else if (Array.isArray(o.reference_audio_urls)) formData.refAudioUrls = [...o.reference_audio_urls]
  if (formData.refImageUrls.length || formData.refVideoUrls.length || formData.refAudioUrls.length) formData.inputMode = 'reference'
  else if (formData.firstFrameUrl || formData.lastFrameUrl) formData.inputMode = 'frame'
  else formData.inputMode = 'text'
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
  } catch (e) { console.error('HappyWan load record detail failed:', e) }
}
watch(() => route.query['record-id'], (recordId) => {
  if (recordId) loadDetailByRecordId(recordId)
  else detailData.value = null
}, { immediate: true })

// Tab 切换归一化（不清 prompt，仅重置与模式契约冲突的字段）
watch(mode, () => {
  if (!resolutionOptions.value.includes(formData.resolution)) formData.resolution = '1080p'
  if (!aspectOptions.value.includes(formData.aspectRatio)) formData.aspectRatio = 'adaptive'
  formData.dynamicRange = 'sdr'
  formData.durationNum = Math.max(2, Math.min(45, Number(formData.durationNum) || 5))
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

function pickDetailLastFrameUrl(d) {
  if (!d || typeof d !== 'object') return ''
  const v = d.lastFrameUrl || d.last_frame_url || d.endFrameUrl
  if (typeof v === 'string' && v) return v
  return ''
}

const detailInputImages = computed(() => {
  const out = []
  if (formData.firstFrameUrl) out.push(formData.firstFrameUrl)
  if (formData.lastFrameUrl) out.push(formData.lastFrameUrl)
  formData.refImageUrls.forEach((u) => u && out.push(u))
  return [...new Set(out)]
})
const detailInputVideos = computed(() => formData.refVideoUrls.filter(Boolean))
const detailInputAudios = computed(() => formData.refAudioUrls.filter(Boolean))

const displayResult = computed(() => {
  if (isDetailView.value && detailData.value && Number(detailData.value.status) === 2) {
    const url = pickDetailVideoUrl(detailData.value)
    if (url) {
      const last = pickDetailLastFrameUrl(detailData.value)
      return last ? { videoUrl: url, lastFrameUrl: last } : { videoUrl: url }
    }
  }
  return result.value
})

// ===== 提交 =====
function buildBody() {
  const p = (formData.prompt || '').trim()
  const dur = Math.max(2, Math.min(45, Number(formData.durationNum) || 5))
  const resolution = resolutionOptions.value.includes(formData.resolution) ? formData.resolution : '1080p'
  const body = {
    model: modelKeyByMode[mode.value],
    resolution,
    aspectRatio: isAspectLocked.value ? 'adaptive' : (formData.aspectRatio || 'adaptive'),
    duration: dur,
    audio: !!formData.audio,
    outputFormat: formData.outputFormat === 'mov' ? 'mov' : 'mp4',
    returnLastFrame: !!formData.returnLastFrame,
    nsfwChecker: !!formData.nsfwChecker
  }
  if (isPrime.value) body.dynamicRange = formData.dynamicRange === 'hdr' ? 'hdr' : 'sdr'
  if (p) body.prompt = p
  if (formData.inputMode === 'frame') {
    if (formData.firstFrameUrl) body.firstFrameUrl = formData.firstFrameUrl
    if (formData.lastFrameUrl) body.lastFrameUrl = formData.lastFrameUrl
  } else if (formData.inputMode === 'reference') {
    body.referenceTaskType = formData.referenceTaskType || 'auto'
    if (formData.refImageUrls.length) body.referenceImageUrls = formData.refImageUrls.slice(0, 50)
    if (formData.refVideoUrls.length) body.referenceVideoUrls = formData.refVideoUrls.slice(0, 10)
    if (formData.refAudioUrls.length) body.referenceAudioUrls = formData.refAudioUrls.slice(0, 10)
  }
  return body
}

async function generate() {
  if (!canGenerate.value) return
  isGenerating.value = true
  try {
    const data = await post(apiPathByMode[mode.value], buildBody())
    const rid = data?.recordId ?? data?.data?.recordId
    if (rid) {
      router.push((modeTabToPath[mode.value] || '/home/happywan/video') + '?record-id=' + encodeURIComponent(rid))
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
    a.download = `happywan-video-${Date.now()}.${formData.outputFormat === 'mov' ? 'mov' : 'mp4'}`
    a.click()
  }
}

onMounted(() => { fetchPrices() })
</script>

<style scoped>
.happywan-tool {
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
.checkbox-label { display: flex; align-items: center; gap: 8px; font-size: 14px; color: var(--flux-muted); cursor: pointer; }

.hw-ref-count { font-size: 12px; color: #6b7280; }
.hw-video-input { position: absolute; opacity: 0; width: 0; height: 0; }
.hw-upload-box { padding: 12px; border: 1px dashed #d1d5db; border-radius: 8px; background: #f9fafb; cursor: pointer; font-size: 14px; color: #6b7280; }
.hw-upload-box:hover { border-color: var(--flux-primary); color: var(--flux-primary); }
.hw-uploading { display: flex; align-items: center; gap: 8px; }
.hw-placeholder { display: flex; align-items: center; gap: 8px; }
.hw-media-block { display: flex; flex-direction: column; gap: 8px; cursor: default; }
.hw-video-list { display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 8px; }
.hw-video-tile { position: relative; background: #000; border-radius: 8px; overflow: hidden; }
.hw-video-tile video { width: 100%; height: 90px; object-fit: contain; display: block; }
.hw-audio-list { display: flex; flex-direction: column; gap: 6px; }
.hw-audio-row { display: flex; align-items: center; gap: 8px; }
.hw-audio-row audio { width: 100%; height: 32px; }
.hw-media-remove { position: absolute; top: 4px; right: 4px; background: rgba(0,0,0,0.55); color: #fff; border: none; border-radius: 6px; width: 22px; height: 22px; cursor: pointer; line-height: 1; }
.hw-audio-row .hw-media-remove { position: static; background: #ef4444; }
.hw-media-actions { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }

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
.tab-option:disabled { opacity: 0.45; cursor: not-allowed; pointer-events: none; }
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
.detail-ref-video { width: 100%; max-width: 320px; border-radius: 8px; }
.hw-last-frame { margin-top: 8px; }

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
