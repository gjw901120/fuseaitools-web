<template>
  <div class="seed-audio-tool">
    <div class="tool-header">
      <div class="tool-avatar">
        <img src="/tools-logo/Seed.png" alt="Seed Audio" />
      </div>
      <div class="tool-details">
        <h3>Seed Audio</h3>
        <p class="tool-description">Seed Audio 1.5 is ByteDance's audio family on FuseAITools: generate speech and soundscenes from a script, score or dub an uploaded video, and split any track into dialogue, effects and music. Everything bills per second of audio—your rate shows on the button before you submit.</p>
      </div>
    </div>

    <div class="mode-tabs-wrap">
      <div class="mode-tabs">
        <div
          v-for="t in modeList"
          :key="t.id"
          class="mode-tab"
          :class="{ active: mode === t.id }"
          @click="goToTab(t.id)"
        >
          <i :class="t.icon"></i>
          <span>{{ t.label }}</span>
        </div>
      </div>
    </div>

    <div class="main-content">
      <div class="config-panel">
        <div class="config-header">
          <h4 class="panel-title">{{ configTitle }}</h4>
        </div>
        <form class="config-form" @submit.prevent="generate">
          <fieldset class="config-fieldset" :disabled="isGenerating || isDetailView">
            <!-- ===== Prompt：text / video-to-audio 必填，separation 选填，dubbing 无 ===== -->
            <div class="form-group" v-if="!isDubbing">
              <label for="seed-audio-prompt" class="form-label">
                Prompt <span v-if="!isSeparation" class="required">*</span><span v-else> (optional)</span>
              </label>
              <textarea
                id="seed-audio-prompt"
                v-model="formData.prompt"
                class="form-input"
                rows="5"
                :maxlength="10000"
                :placeholder="promptPlaceholder"
              ></textarea>
              <div class="char-count">{{ formData.prompt.length }}/10000</div>
              <p class="form-hint">{{ promptHint }}</p>
            </div>

            <!-- ===== 输入视频：video-to-audio / video-dubbing ===== -->
            <div class="form-group" v-if="isVideoMode">
              <label class="form-label">Input Video <span class="required">*</span></label>
              <input ref="videoInput" type="file" accept="video/mp4,video/quicktime,video/webm" class="file-input-hidden" @change="handleVideoFile" />
              <div class="upload-area" @click="videoInput && videoInput.click()">
                <span v-if="isUploadingVideo">Uploading...</span>
                <span v-else-if="formData.videoUrl">Video uploaded · {{ videoDurationLabel }}</span>
                <span v-else>Click to upload a video (MP4/MOV, 4–360s, ≤200MB)</span>
              </div>
              <p class="form-hint" v-if="isDubbing">The source voice must be Chinese or English; it is detected automatically.</p>
              <p class="form-hint" v-else>Scenario description in the prompt guides dubbing, voiceover and background music.</p>
              <div v-if="isDetailView && formData.videoUrl" class="detail-ref-urls">
                <span class="form-label">Input video (this task)</span>
                <video :src="formData.videoUrl" controls preload="metadata" class="detail-ref-video"></video>
              </div>
            </div>

            <!-- ===== 输入音频：audio-separation ===== -->
            <div class="form-group" v-if="isSeparation">
              <label class="form-label">Input Audio <span class="required">*</span></label>
              <input ref="audioInput" type="file" accept="audio/mpeg,audio/wav" class="file-input-hidden" @change="handleAudioFile" />
              <div class="upload-area" @click="audioInput && audioInput.click()">
                <span v-if="isUploadingAudio">Uploading...</span>
                <span v-else-if="formData.audioUrl">Audio uploaded · {{ audioDurationLabel }}</span>
                <span v-else>Click to upload audio (MP3/WAV, 2–360s, ≤90MB)</span>
              </div>
              <p class="form-hint">Without a prompt the track splits into dialogue/vocals, sound effects and music.</p>
              <div v-if="isDetailView && formData.audioUrl" class="detail-ref-urls">
                <span class="form-label">Input audio (this task)</span>
                <audio :src="formData.audioUrl" controls preload="metadata" class="detail-ref-audio"></audio>
              </div>
            </div>

            <!-- ===== 参考音色：text-to-audio / video-to-audio ===== -->
            <div class="form-group" v-if="supportsReferenceAudio">
              <label class="form-label">Reference Voices (optional, up to 6)</label>
              <input ref="refAudioInput" type="file" accept="audio/mpeg,audio/wav" multiple class="file-input-hidden" @change="handleRefAudioFiles" />
              <div class="upload-area" @click="refAudioInput && refAudioInput.click()">
                <span v-if="isUploadingRefAudio">Uploading...</span>
                <span v-else>Click to upload voice clips (MP3/WAV){{ formData.referenceAudioUrls.length ? ` · ${formData.referenceAudioUrls.length}/6 uploaded` : '' }}</span>
              </div>
              <div v-if="formData.referenceAudioUrls.length" class="ref-chips">
                <span v-for="(u, i) in formData.referenceAudioUrls" :key="i" class="ref-chip">
                  <i class="fas fa-volume-up"></i> Voice {{ i + 1 }}
                  <button type="button" class="chip-remove" :disabled="isDetailView" @click="removeRefAudio(i)">×</button>
                </span>
              </div>
              <p class="form-hint">{{ isTextMode ? 'Clone the timbre from uploaded clips. Mutually exclusive with a scene image.' : 'Optional voice timbre references for the dubbing cast.' }}</p>
            </div>

            <!-- ===== 场景参考图：仅 text-to-audio，与参考音色互斥 ===== -->
            <div class="form-group" v-if="isTextMode">
              <label class="form-label">Scene Image (optional)</label>
              <input ref="imageInput" type="file" accept="image/jpeg,image/png,image/webp" class="file-input-hidden" @change="handleRefImage" />
              <div class="upload-area" :class="{ 'upload-area-disabled': formData.referenceAudioUrls.length > 0 }" @click="formData.referenceAudioUrls.length || (imageInput && imageInput.click())">
                <span v-if="isUploadingImage">Uploading...</span>
                <span v-else-if="formData.referenceImageUrl">Scene image attached</span>
                <span v-else-if="formData.referenceAudioUrls.length">Disabled—clear reference voices first</span>
                <span v-else>Click to upload a scene image (JPEG/PNG/WebP, ≤10MB)</span>
              </div>
              <div v-if="formData.referenceImageUrl" class="ref-chips">
                <span class="ref-chip">
                  <i class="fas fa-image"></i> Scene reference
                  <button type="button" class="chip-remove" :disabled="isDetailView" @click="formData.referenceImageUrl = ''">×</button>
                </span>
              </div>
              <p class="form-hint">A scene picture steers mood and acoustics; cannot be combined with reference voices.</p>
            </div>

            <!-- ===== 目标语言：仅 video-dubbing ===== -->
            <div class="form-group" v-if="isDubbing">
              <label class="form-label">Target Language <span class="required">*</span></label>
              <div class="select-with-arrow">
                <select v-model="formData.targetLanguage" class="form-input">
                  <option v-for="l in TARGET_LANGUAGES" :key="l.code" :value="l.code">{{ l.name }}</option>
                </select>
                <i class="fas fa-chevron-down select-arrow-icon"></i>
              </div>
              <p class="form-hint">Voice is translated and re-voiced into the selected language, keeping the original timing.</p>
            </div>

            <!-- ===== 输出格式 ===== -->
            <div class="form-group">
              <label class="form-label">Output Format</label>
              <div class="tab-group">
                <button
                  v-for="f in OUTPUT_FORMATS"
                  :key="f"
                  type="button"
                  class="tab-option"
                  :class="{ active: formData.outputFormat === f }"
                  @click="formData.outputFormat = f"
                >{{ f.toUpperCase() }}</button>
              </div>
            </div>

            <!-- ===== 计费时长（秒）===== -->
            <div class="form-group">
              <label class="form-label">Billed Duration (seconds)</label>
              <input
                v-model.number="formData.duration"
                type="number"
                class="form-input"
                :min="durationRange.min"
                :max="durationRange.max"
                step="1"
              />
              <p class="form-hint">
                <template v-if="isTextMode">Expected audio length ({{ durationRange.min }}–{{ durationRange.max }}s); billed per second × length.</template>
                <template v-else-if="isSeparation">Defaults to the uploaded track length ({{ durationRange.min }}–{{ durationRange.max }}s); billed per second.</template>
                <template v-else>Defaults to the uploaded video length ({{ durationRange.min }}–{{ durationRange.max }}s); billed per second.</template>
              </p>
            </div>

            <div class="form-actions">
              <button type="submit" class="btn-primary" :disabled="!canGenerate || isGenerating || isDetailView">
                <i v-if="isGenerating" class="fas fa-spinner fa-spin"></i>
                <i v-else class="fas fa-play"></i>
                <span v-if="isGenerating">Generating...</span>
                <span v-else>
                  {{ buttonText }}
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
          <p class="failure-message">Generation failed. You can try again with different parameters. Generation failure does not consume credits.</p>
        </div>
        <div v-else-if="isDetailView && (!detailData || [0, 1].includes(Number(detailData.status)))" class="detail-loading-state">
          <i class="fas fa-spinner fa-spin detail-spinner"></i>
          <p>Generating...</p>
        </div>
        <div v-else-if="displayAudioUrls.length" class="audio-result">
          <div v-for="(url, i) in displayAudioUrls" :key="i" class="audio-track">
            <div class="audio-track-head">
              <span class="audio-track-label"><i class="fas fa-file-audio"></i> {{ getTrackLabel(i) }}</span>
              <button type="button" class="action-btn" @click="downloadAudio(url, i)">
                <i class="fas fa-download"></i> Download
              </button>
            </div>
            <audio :src="url" controls preload="metadata" class="audio-element"></audio>
          </div>
        </div>
        <div v-else class="empty-state">
          <h4>{{ emptyTitle }}</h4>
          <p>{{ emptyDescription }}</p>
        </div>
      </div>
    </div>

    <div class="usage-tips">
      <div class="tip-item">
        <span class="tip-icon">🎙️</span>
        <span>Text to Audio: write the lines in quotes inside the prompt; attach up to 6 voice clones or one scene image</span>
      </div>
      <div class="tip-item">
        <span class="tip-icon">🎬</span>
        <span>Video to Audio: one clip in, a full voiceover + sound design out, following the picture</span>
      </div>
      <div class="tip-item">
        <span class="tip-icon">🌍</span>
        <span>Video Dubbing: translate and re-voice a Chinese or English source into 30 languages with original timing</span>
      </div>
      <div class="tip-item">
        <span class="tip-icon">✂️</span>
        <span>Audio Separation: split any track into dialogue, effects and music—or describe custom stems in the prompt</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, watch, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { createToolTabs } from '~/composables/useToolTabs'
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

// 4 tab 统一入口：tab id === 路由末段 === API 末段 === model 尾段
const SEED_AUDIO_TABS = [
  { id: 'text-to-audio', label: 'Text to Audio', icon: 'fas fa-font' },
  { id: 'video-to-audio', label: 'Video to Audio', icon: 'fas fa-film' },
  { id: 'video-dubbing', label: 'Video Dubbing', icon: 'fas fa-language' },
  { id: 'audio-separation', label: 'Audio Separation', icon: 'fas fa-cut' }
]
const { modeList, tabToPath: modeTabToPath, pathToTab: pathToMode } = createToolTabs(SEED_AUDIO_TABS, '/home/seed-audio')

// PER_DURATION_QUALITY：每秒单价 × duration，无分辨率维度
const MODEL_BY_MODE = {
  'text-to-audio': 'seed-audio-1-5-text-to-audio',
  'video-to-audio': 'seed-audio-1-5-video-to-audio',
  'video-dubbing': 'seed-audio-1-5-video-dubbing',
  'audio-separation': 'seed-audio-1-5-audio-separation'
}
// 计费秒范围（与后端 DTO @Min/@Max 一致）
const DURATION_RANGE = {
  'text-to-audio': { min: 1, max: 3600 },
  'video-to-audio': { min: 4, max: 360 },
  'video-dubbing': { min: 4, max: 360 },
  'audio-separation': { min: 2, max: 360 }
}
const DEFAULT_DURATION = {
  'text-to-audio': 10,
  'video-to-audio': 10,
  'video-dubbing': 10,
  'audio-separation': 30
}
const OUTPUT_FORMATS = ['mp3', 'wav']
// 翻配目标语言：与 SeedAudioVideoDubbingDTO @Pattern 枚举逐字一致
const TARGET_LANGUAGES = [
  { code: 'zh', name: 'Chinese (zh)' },
  { code: 'en', name: 'English (en)' },
  { code: 'ja', name: 'Japanese (ja)' },
  { code: 'ko', name: 'Korean (ko)' },
  { code: 'de', name: 'German (de)' },
  { code: 'fr', name: 'French (fr)' },
  { code: 'pt-BR', name: 'Portuguese, Brazilian (pt-BR)' },
  { code: 'th', name: 'Thai (th)' },
  { code: 'id', name: 'Indonesian (id)' },
  { code: 'vi', name: 'Vietnamese (vi)' },
  { code: 'ms', name: 'Malay (ms)' },
  { code: 'fil', name: 'Filipino (fil)' },
  { code: 'it', name: 'Italian (it)' },
  { code: 'ru', name: 'Russian (ru)' },
  { code: 'nl', name: 'Dutch (nl)' },
  { code: 'pl', name: 'Polish (pl)' },
  { code: 'tr', name: 'Turkish (tr)' },
  { code: 'sv', name: 'Swedish (sv)' },
  { code: 'es-ES', name: 'Spanish, Spain (es-ES)' },
  { code: 'es-MX', name: 'Spanish, Mexico (es-MX)' },
  { code: 'ar', name: 'Arabic (ar)' },
  { code: 'pt-PT', name: 'Portuguese, Portugal (pt-PT)' },
  { code: 'fi', name: 'Finnish (fi)' },
  { code: 'da', name: 'Danish (da)' },
  { code: 'no', name: 'Norwegian (no)' },
  { code: 'cs', name: 'Czech (cs)' },
  { code: 'hu', name: 'Hungarian (hu)' },
  { code: 'el', name: 'Greek (el)' },
  { code: 'ro', name: 'Romanian (ro)' },
  { code: 'hi', name: 'Hindi (hi)' }
]

const mode = ref(pathToMode[route.path] || 'text-to-audio')
const isTextMode = computed(() => mode.value === 'text-to-audio')
const isVideoAudioMode = computed(() => mode.value === 'video-to-audio')
const isDubbing = computed(() => mode.value === 'video-dubbing')
const isSeparation = computed(() => mode.value === 'audio-separation')
const isVideoMode = computed(() => isVideoAudioMode.value || isDubbing.value)
const supportsReferenceAudio = computed(() => isTextMode.value || isVideoAudioMode.value)

function goToTab(m) {
  mode.value = m
  result.value = null
  router.push(modeTabToPath[m] || modeTabToPath['text-to-audio'])
}

watch(() => route.path, (path) => {
  const m = pathToMode[path]
  if (m && mode.value !== m) {
    mode.value = m
    result.value = null
  }
}, { immediate: true })

const formData = reactive({
  prompt: '',
  referenceAudioUrls: [],
  referenceImageUrl: '',
  videoUrl: '',
  audioUrl: '',
  targetLanguage: 'en',
  outputFormat: 'mp3',
  duration: 10
})

const durationRange = computed(() => DURATION_RANGE[mode.value] || DURATION_RANGE['text-to-audio'])
// 切 tab 归一默认时长（范围拦截由 canGenerate 与 input min/max 共同保证）
watch(mode, (m) => {
  formData.duration = DEFAULT_DURATION[m] || 10
})

const promptPlaceholder = computed(() => {
  if (isTextMode.value) return 'e.g. A late-night radio host says, "The city never really sleeps—it just changes shifts." Warm studio voice, soft jazz bed...'
  if (isVideoAudioMode.value) return 'Describe voices, narration and sound design to lay over the video...'
  if (isSeparation.value) return 'Optional: describe how to split, e.g. keep the anchor voice, separate crowd ambience and music...'
  return ''
})
const promptHint = computed(() => {
  if (isTextMode.value) return 'Required, up to 10000 chars. Put the words to be spoken in quotes; describe style, emotion and ambience around them.'
  if (isVideoAudioMode.value) return 'Required, up to 10000 chars. Guides dubbing, voiceover and background music against the picture.'
  if (isSeparation.value) return 'Optional, up to 10000 chars. Leave empty to split into dialogue/vocals, sound effects and music.'
  return ''
})
const configTitle = computed(() => `${modeList.find((t) => t.id === mode.value)?.label || 'Seed Audio'} Configuration`)
const buttonText = computed(() => (isSeparation.value ? 'Separate Audio' : 'Generate Audio'))
const emptyTitle = computed(() => (isSeparation.value ? 'No separation result yet' : 'No audio generated yet'))
const emptyDescription = computed(() => {
  if (isTextMode.value) return 'Write a script with the lines in quotes, then click "Generate Audio".'
  if (isVideoAudioMode.value) return 'Upload a video (optionally add a prompt and reference voices), then click "Generate Audio".'
  if (isDubbing.value) return 'Upload a Chinese or English video, pick a target language, then click "Generate Audio".'
  return 'Upload an MP3/WAV track and click "Separate Audio".'
})

// ===== 详情态 =====
const routeRecordId = computed(() => route.query['record-id'] || '')
const isDetailView = computed(() => !!routeRecordId.value)
const detailData = ref(null)
const loadingRecordId = ref(null)

const result = ref(null)
const isGenerating = ref(false)

onMounted(() => { fetchPrices() })

// ===== 上传 =====
const videoInput = ref(null)
const audioInput = ref(null)
const refAudioInput = ref(null)
const imageInput = ref(null)
const isUploadingVideo = ref(false)
const isUploadingAudio = ref(false)
const isUploadingRefAudio = ref(false)
const isUploadingImage = ref(false)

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
  const urls = await uploadFilesToUrls([file])
  return urls?.[0] || ''
}

function getMediaDurationSeconds(file, kind = 'video') {
  return new Promise((resolve, reject) => {
    const el = document.createElement(kind)
    const url = URL.createObjectURL(file)
    el.preload = 'metadata'
    el.addEventListener('loadedmetadata', () => {
      URL.revokeObjectURL(url)
      resolve(Number(el.duration) || 0)
    })
    el.addEventListener('error', () => {
      URL.revokeObjectURL(url)
      reject(new Error(`Failed to read ${kind} duration`))
    })
    el.src = url
  })
}

const videoDuration = ref(null)
const audioDuration = ref(null)
const videoDurationLabel = computed(() => {
  const d = Number(videoDuration.value)
  return d > 0 ? `${Math.round(d)}s` : 'duration pending'
})
const audioDurationLabel = computed(() => {
  const d = Number(audioDuration.value)
  return d > 0 ? `${Math.round(d)}s` : 'duration pending'
})

async function handleVideoFile(e) {
  const file = e.target.files?.[0]
  if (!file) return
  if (file.size > 200 * 1024 * 1024) {
    showError('Video size must not exceed 200MB')
    if (videoInput.value) videoInput.value.value = ''
    return
  }
  isUploadingVideo.value = true
  try {
    let seconds = 0
    try { seconds = await getMediaDurationSeconds(file, 'video') } catch { /* duration unavailable */ }
    if (seconds > 0) {
      videoDuration.value = seconds
      const { min, max } = DURATION_RANGE[mode.value === 'video-dubbing' ? 'video-dubbing' : 'video-to-audio']
      if (seconds < min || seconds > max) {
        showError(`Video duration must be between ${min} and ${max} seconds`)
        return
      }
      formData.duration = Math.round(Math.min(Math.max(seconds, min), max))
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

async function handleAudioFile(e) {
  const file = e.target.files?.[0]
  if (!file) return
  if (file.size > 90 * 1024 * 1024) {
    showError('Audio size must not exceed 90MB')
    if (audioInput.value) audioInput.value.value = ''
    return
  }
  isUploadingAudio.value = true
  try {
    let seconds = 0
    try { seconds = await getMediaDurationSeconds(file, 'audio') } catch { /* duration unavailable */ }
    if (seconds > 0) {
      audioDuration.value = seconds
      const { min, max } = DURATION_RANGE['audio-separation']
      if (seconds < min || seconds > max) {
        showError(`Audio duration must be between ${min} and ${max} seconds`)
        return
      }
      formData.duration = Math.round(Math.min(Math.max(seconds, min), max))
    }
    formData.audioUrl = await uploadSingleFileToUrl(file)
    if (!formData.audioUrl) { showError('Audio upload failed'); formData.audioUrl = '' }
  } catch (err) {
    showError(err?.message || 'Audio upload failed')
    formData.audioUrl = ''
  } finally {
    isUploadingAudio.value = false
    if (audioInput.value) audioInput.value.value = ''
  }
}

async function handleRefAudioFiles(e) {
  const files = Array.from(e.target.files || [])
  if (!files.length) return
  if (files.length + formData.referenceAudioUrls.length > 6) {
    showError('Reference voices cannot exceed 6 items')
    if (refAudioInput.value) refAudioInput.value.value = ''
    return
  }
  isUploadingRefAudio.value = true
  try {
    const urls = await uploadFilesToUrls(files)
    formData.referenceAudioUrls = [...formData.referenceAudioUrls, ...urls.filter(Boolean)].slice(0, 6)
  } catch (err) {
    showError(err?.message || 'Upload failed')
  } finally {
    isUploadingRefAudio.value = false
    if (refAudioInput.value) refAudioInput.value.value = ''
  }
}

function removeRefAudio(i) {
  formData.referenceAudioUrls.splice(i, 1)
}

async function handleRefImage(e) {
  const file = e.target.files?.[0]
  if (!file) return
  if (file.size > 10 * 1024 * 1024) {
    showError('Image size must not exceed 10MB')
    if (imageInput.value) imageInput.value.value = ''
    return
  }
  if (formData.referenceAudioUrls.length) {
    showError('Reference voices and scene image cannot be used together')
    if (imageInput.value) imageInput.value.value = ''
    return
  }
  isUploadingImage.value = true
  try {
    formData.referenceImageUrl = await uploadSingleFileToUrl(file)
  } catch (err) {
    showError(err?.message || 'Upload failed')
    formData.referenceImageUrl = ''
  } finally {
    isUploadingImage.value = false
    if (imageInput.value) imageInput.value.value = ''
  }
}

// ===== 校验 =====
const canGenerate = computed(() => {
  const dur = Number(formData.duration)
  const { min, max } = durationRange.value
  if (!Number.isFinite(dur) || dur < min || dur > max) return false
  const prompt = (formData.prompt || '').trim()
  if (prompt.length > 10000) return false
  if (isTextMode.value) {
    if (!prompt) return false
    if (formData.referenceAudioUrls.length > 6) return false
    return true
  }
  if (isVideoAudioMode.value) {
    return !!prompt && !!formData.videoUrl && formData.referenceAudioUrls.length <= 6
  }
  if (isDubbing.value) {
    return !!formData.videoUrl && !!formData.targetLanguage
  }
  if (isSeparation.value) {
    return !!formData.audioUrl
  }
  return false
})

// ===== 计价（每秒单价 × 计费秒，无分辨率维度）=====
const discountText = computed(() => {
  const rate = Number(discount?.value ?? 1)
  if (Number.isNaN(rate) || rate <= 0 || rate === 1) return ''
  const percent = (rate * 100).toFixed(0)
  return ` · ${percent}%`
})

const priceText = computed(() => {
  const modelKey = MODEL_BY_MODE[mode.value]
  if (!modelKey) return ''
  const perSecond = getPrice(modelKey, { duration: 1 })
  if (perSecond == null) return ''
  const dur = Number(formData.duration) || 0
  if (dur <= 0) return ''
  const str = formatCredits(perSecond * dur)
  if (!str) return ''
  return `· ${str} credits${discountText.value}`
})

// ===== 详情回填 / 轮询 =====
function fillFormFromOriginalData(o) {
  if (!o || typeof o !== 'object') return
  if (o.prompt != null) formData.prompt = String(o.prompt)
  if (o.duration != null) formData.duration = Number(o.duration)
  const fmt = o.outputFormat || o.output_format
  if (fmt) formData.outputFormat = String(fmt)
  const lang = o.targetLanguage || o.target_language
  if (lang) formData.targetLanguage = String(lang)
  const refs = o.referenceAudioUrls || o.reference_audio_urls
  if (Array.isArray(refs)) formData.referenceAudioUrls = refs.map(String)
  const refImg = o.referenceImageUrl || o.reference_image_url
  if (refImg) formData.referenceImageUrl = String(refImg)
  const video = o.videoUrl || o.video_url
  if (video) formData.videoUrl = String(video)
  const audio = o.audioUrl || o.audio_url
  if (audio) formData.audioUrl = String(audio)
}

function getRouteRecordId() { return route.query['record-id'] || '' }
async function loadDetailByRecordId(recordId) {
  if (!recordId || getRouteRecordId() !== recordId) return
  if (loadingRecordId.value === recordId) return
  loadingRecordId.value = recordId
  detailData.value = null
  try {
    const data = await fetchRecordDetailOnce(recordId)
    if (getRouteRecordId() !== recordId) return
    detailData.value = data || null
    if (data?.originalData) fillFormFromOriginalData(data.originalData)
    const status = Number(data?.status)
    if (data == null || status === 0 || status === 1) {
      const res = await pollRecordByStatus(recordId, { getIsCancelled: () => getRouteRecordId() !== recordId })
      if (getRouteRecordId() === recordId) {
        detailData.value = res
        if (res?.originalData) fillFormFromOriginalData(res.originalData)
      }
    }
  } catch (e) { console.error('SeedAudio load record detail failed:', e) }
  finally { if (loadingRecordId.value === recordId) loadingRecordId.value = null }
}
watch(() => route.query['record-id'], (recordId) => {
  if (recordId) loadDetailByRecordId(recordId)
  else { loadingRecordId.value = null; detailData.value = null }
}, { immediate: true })

// ===== 结果 =====
function pickDetailAudioUrls(d) {
  if (!d || typeof d !== 'object') return []
  const urls = []
  const push = (v) => {
    const u = typeof v === 'string' ? v : v?.url
    if (u && !urls.includes(u)) urls.push(u)
  }
  push(d.audioUrl || d.audio_url || d.outputUrl)
  const list = d.outputUrls || d.outputs
  if (typeof list === 'string') push(list)
  else if (Array.isArray(list)) list.forEach(push)
  return urls
}

const displayAudioUrls = computed(() => {
  if (isDetailView.value && detailData.value && Number(detailData.value.status) === 2) {
    const urls = pickDetailAudioUrls(detailData.value)
    if (urls.length) return urls
  }
  const r = result.value
  if (!r) return []
  if (Array.isArray(r.imageUrls)) return []
  const urls = pickDetailAudioUrls(r)
  if (urls.length) return urls
  return r.url ? [r.url] : []
})

function getTrackLabel(i) {
  if (isSeparation.value || displayAudioUrls.value.length > 1) return `Track ${i + 1}`
  return 'Generated Audio'
}

function downloadAudio(url, i = 0) {
  if (!url) return
  const ext = formData.outputFormat === 'wav' ? 'wav' : 'mp3'
  const a = document.createElement('a')
  a.href = url
  a.download = `seed-audio-${mode.value}${displayAudioUrls.value.length > 1 ? `-${i + 1}` : ''}-${Date.now()}.${ext}`
  a.click()
}

// ===== 提交 =====
async function generate() {
  if (!canGenerate.value) return
  isGenerating.value = true
  try {
    const body = {
      model: MODEL_BY_MODE[mode.value],
      outputFormat: formData.outputFormat || 'mp3',
      duration: Number(formData.duration)
    }
    if (isTextMode.value) {
      body.prompt = formData.prompt.trim()
      if (formData.referenceAudioUrls.length) body.referenceAudioUrls = [...formData.referenceAudioUrls]
      else if (formData.referenceImageUrl) body.referenceImageUrl = formData.referenceImageUrl
    } else if (isVideoAudioMode.value) {
      body.prompt = formData.prompt.trim()
      body.videoUrl = formData.videoUrl
      if (formData.referenceAudioUrls.length) body.referenceAudioUrls = [...formData.referenceAudioUrls]
    } else if (isDubbing.value) {
      body.videoUrl = formData.videoUrl
      body.targetLanguage = formData.targetLanguage
    } else if (isSeparation.value) {
      body.audioUrl = formData.audioUrl
      if (formData.prompt.trim()) body.prompt = formData.prompt.trim()
    }
    const data = await post(`/api/audio/seed/1-5/${mode.value}`, body)
    const rid = data?.recordId ?? data?.data?.recordId
    if (rid) {
      router.push((modeTabToPath[mode.value] || '/home/seed-audio/text-to-audio') + '?record-id=' + encodeURIComponent(rid))
      return
    }
    // 无 recordId 时直接内联展示
    const urls = pickDetailAudioUrls(data) || []
    result.value = urls.length ? { outputUrls: urls } : data
  } catch (err) {
    if (!err?.__fromApi) showError(err?.message || 'Generation failed')
  } finally {
    isGenerating.value = false
  }
}
</script>

<style scoped>
.seed-audio-tool {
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

.file-input-hidden { position: absolute; opacity: 0; width: 0; height: 0; }
.upload-area { padding: 12px; border: 1px dashed #d1d5db; border-radius: 8px; background: #f9fafb; cursor: pointer; font-size: 14px; color: #6b7280; }
.upload-area:hover { border-color: var(--flux-primary); color: var(--flux-primary); }
.upload-area-disabled { opacity: 0.55; cursor: not-allowed; }
.upload-area-disabled:hover { border-color: #d1d5db; color: #6b7280; }

.ref-chips { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px; }
.ref-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 10px;
  border: 1px solid #e2e8f0;
  border-radius: 999px;
  background: #fff;
  font-size: 12px;
  color: var(--flux-muted);
}
.ref-chip i { color: var(--flux-primary); }
.chip-remove {
  border: none;
  background: transparent;
  color: #94a3b8;
  font-size: 14px;
  cursor: pointer;
  padding: 0 2px;
  line-height: 1;
}
.chip-remove:hover { color: #ef4444; }

.select-with-arrow { position: relative; }
.select-with-arrow select { appearance: none; -webkit-appearance: none; padding-right: 36px; }
.select-arrow-icon { position: absolute; right: 12px; top: 50%; transform: translateY(-50%); pointer-events: none; color: #64748b; font-size: 12px; }

.tab-group { display: flex; gap: 8px; flex-wrap: wrap; align-items: center; }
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
.detail-ref-video { width: 100%; border-radius: 8px; }
.detail-ref-audio { width: 100%; }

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

.audio-result { display: flex; flex-direction: column; gap: 16px; }
.audio-track {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 14px;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  background: #f8fafc;
}
.audio-track-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; }
.audio-track-label { font-size: 14px; font-weight: 600; color: var(--flux-foreground); display: inline-flex; align-items: center; gap: 6px; }
.audio-track-label i { color: var(--flux-primary); }
.audio-element { width: 100%; }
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

.usage-tips {
  margin-top: 24px;
  padding-top: 16px;
  border-top: 1px solid #e2e8f0;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 10px;
}
.tip-item {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  font-size: 13px;
  color: #6b7280;
  line-height: 1.5;
}
.tip-icon { flex-shrink: 0; }

@media (max-width: 1024px) {
  .main-content { flex-direction: column; }
  .config-panel, .result-panel { width: 100%; }
}
@media (max-width: 768px) {
  .mode-tabs { gap: 6px; }
  .mode-tab { padding: 8px 12px; font-size: 13px; }
}
</style>
