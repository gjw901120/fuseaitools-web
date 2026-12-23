<template>
  <div class="seedance-tool">
    <div class="tool-header">
      <div class="tool-avatar">
        <img src="/tools-logo/Seedance.png" alt="Seedance" />
      </div>
      <div class="tool-details">
        <h3>Seedance</h3>
        <p class="tool-description">Seedance is ByteDance's AI video suite on FuseAITools—from v1 Lite/Pro through Seedance 2 and 2.6 multimodal clips. Pair with <strong>Seedream</strong> for 2K/3K stills and image edits before video generation.</p>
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

        <!-- 服务暂停醒目提示（v1.5 Pro 专用，置于表单顶部最醒目位置，样式参照 SoraTool） -->
        <div v-if="isV15ProSuspended" class="seedance-suspended-notice" role="alert">
          <div class="seedance-suspended-icon"><i class="fas fa-ban"></i></div>
          <div class="seedance-suspended-body">
            <p class="seedance-suspended-title">Seedance 1.5 Pro has been retired</p>
            <p class="seedance-suspended-text">
              Since <strong>ByteDance has discontinued maintenance of the upstream model</strong>, Seedance 1.5 Pro was officially retired on <strong>October 20, 2026</strong>. The Seedance 1.5 Pro generation features on this site have been taken offline accordingly, and new generation tasks can no longer be submitted.
            </p>
            <p class="seedance-suspended-text">
              <strong>Videos you successfully generated previously</strong> are not affected. You can go to <strong>History</strong> to view and access them as usual.
            </p>
            <p class="seedance-suspended-foot">Other Seedance models (v1 Lite / v1 Pro / Seedance 2 / Seedance 2.5 / Seedance 2.6) remain available. We apologize for the inconvenience and appreciate your understanding and support.</p>
          </div>
        </div>

        <form class="config-form" @submit.prevent="generate">
          <fieldset class="config-fieldset" :disabled="isGenerating || isDetailView || isV15ProSuspended">
            <div class="form-group">
              <label for="seedance-prompt" class="form-label">
                Prompt <span v-if="mode !== 'seedance-2-6'" class="required">*</span>
              </label>
              <textarea
                id="seedance-prompt"
                v-model="formData.prompt"
                class="form-input"
                rows="4"
                :placeholder="promptPlaceholder"
                :maxlength="promptMaxLength"
                :required="mode !== 'seedance-2-6'"
              ></textarea>
              <div class="char-count" v-if="formData.prompt">{{ formData.prompt.length }}/{{ promptMaxLength }}</div>
              <div v-if="isSeedance2Mode" class="form-hint">{{ mode === 'seedance-2-6' ? 'Prompt optional—up to 20,480 characters. Provide a prompt and/or at least one frame or reference file.' : 'Prompt length: 3-20000 characters.' }}</div>
            </div>

            <template v-if="isSeedance2Mode">
              <div class="form-group">
                <label class="form-label">First Frame (optional)</label>
                <UploadImage :readonly="isDetailView"
                  ref="seedance2FirstFrameUploadRef"
                  input-id="seedance2-first-frame-upload"
                  label=""
                  upload-text="Click to upload first frame image"
                  upload-hint="JPEG, PNG, WebP, BMP, TIFF, GIF; max 30MB"
                  :max-files="1"
                  :max-file-size="30 * 1024 * 1024"
                  accept="image/jpeg,image/png,image/webp,image/bmp,image/tiff,image/gif"
                  :multiple="false"
                  @update:files="handleSeedance2FirstFrameFile"
                />
                <span v-if="isUploadingSeedance2FirstFrame" class="form-hint">Uploading...</span>
                <div v-if="isDetailView && formData.firstFrameUrl" class="detail-input-urls">
                  <span class="form-label">First frame (this task)</span>
                  <div class="detail-input-urls-links">
                    <a :href="formData.firstFrameUrl" target="_blank" rel="noopener noreferrer" class="detail-input-url-link">Open image</a>
                  </div>
                </div>
              </div>
              <div class="form-group">
                <label class="form-label">Last Frame (optional)</label>
                <UploadImage :readonly="isDetailView"
                  ref="seedance2LastFrameUploadRef"
                  input-id="seedance2-last-frame-upload"
                  label=""
                  upload-text="Click to upload last frame image"
                  upload-hint="JPEG, PNG, WebP, BMP, TIFF, GIF; max 30MB"
                  :max-files="1"
                  :max-file-size="30 * 1024 * 1024"
                  accept="image/jpeg,image/png,image/webp,image/bmp,image/tiff,image/gif"
                  :multiple="false"
                  @update:files="handleSeedance2LastFrameFile"
                />
                <span v-if="isUploadingSeedance2LastFrame" class="form-hint">Uploading...</span>
                <div v-if="isDetailView && formData.lastFrameUrl" class="detail-input-urls">
                  <span class="form-label">Last frame (this task)</span>
                  <div class="detail-input-urls-links">
                    <a :href="formData.lastFrameUrl" target="_blank" rel="noopener noreferrer" class="detail-input-url-link">Open image</a>
                  </div>
                </div>
              </div>
              <div class="form-group">
                <label class="form-label">Reference Images (optional)</label>
                <UploadImage :readonly="isDetailView"
                  ref="seedance2ReferenceImageUploadRef"
                  input-id="seedance2-reference-image-upload"
                  label=""
                  upload-text="Click to upload reference image(s)"
                  upload-hint="JPEG, PNG, WebP, BMP, TIFF, GIF; max 30MB each"
                  :max-files="mode === 'seedance-2-6' ? 30 : 9"
                  :max-file-size="30 * 1024 * 1024"
                  accept="image/jpeg,image/png,image/webp,image/bmp,image/tiff,image/gif"
                  :multiple="true"
                  @update:files="handleSeedance2ReferenceImageFiles"
                />
                <span v-if="isUploadingSeedance2ReferenceImages" class="form-hint">Uploading...</span>
                <div class="form-hint">{{ mode === 'seedance-2-6' ? 'Max 30 items. Reference images are mutually exclusive with first/last frames on Seedance 2.6.' : 'Max 9 items. Combined with first/last frame total should not exceed 9 images.' }}</div>
                <div v-if="isDetailView && formData.referenceImageUrls.length" class="detail-input-urls">
                  <span class="form-label">Reference images (this task)</span>
                  <div class="detail-input-urls-links">
                    <a
                      v-for="(u, idx) in formData.referenceImageUrls"
                      :key="'sd-ref-img-' + idx"
                      :href="u"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="detail-input-url-link"
                    >Image {{ idx + 1 }}</a>
                  </div>
                </div>
              </div>
              <div class="form-group">
                <label class="form-label">Reference Videos (optional)</label>
                <input
                  ref="seedance2ReferenceVideoInputRef"
                  type="file"
                  class="seedance-file-input"
                  accept="video/mp4,video/quicktime"
                  :multiple="true"
                  @change="handleSeedance2ReferenceVideoFiles"
                />
                <div class="seedance-upload-box" @click="triggerSeedance2ReferenceVideoInput">
                  <template v-if="formData.referenceVideoUrls.length">
                    <div class="seedance-upload-selected">
                      <i class="fas fa-check-circle"></i>
                      <span>{{ formData.referenceVideoUrls.length }} video(s) uploaded</span>
                    </div>
                  </template>
                  <template v-else>
                    <div class="seedance-upload-placeholder">
                      <i class="fas fa-cloud-upload-alt"></i>
                      <span>Click to upload reference video(s)</span>
                    </div>
                  </template>
                </div>
                <span v-if="isUploadingSeedance2ReferenceVideos" class="form-hint">Uploading...</span>
                <div class="form-hint">
                  <template v-if="mode === 'seedance-2-6'">Duration: each video [2, 30]s; up to 10 reference videos; combined duration must not exceed 30s. Mutually exclusive with first/last frames.</template>
                  <template v-else>Duration: each video [2, 15]s; up to {{ mode === 'seedance-2' ? 5 : 3 }} reference videos; combined duration must not exceed 15s.</template>
                </div>
                <div
                  v-if="isSeedance2Mode && formData.referenceVideoUrls.length"
                  class="seedance-ref-media-preview"
                  aria-label="Reference video previews"
                >
                  <div
                    v-for="(refVideoUrl, idx) in formData.referenceVideoUrls"
                    :key="'ref-video-' + idx + '-' + refVideoUrl"
                    class="seedance-ref-media-item"
                  >
                    <video
                      :src="refVideoUrl"
                      controls
                      playsinline
                      preload="metadata"
                      class="seedance-ref-preview-video"
                    ></video>
                  </div>
                </div>
              </div>
              <div class="form-group">
                <label class="form-label">Reference Audios (optional)</label>
                <input
                  ref="seedance2ReferenceAudioInputRef"
                  type="file"
                  class="seedance-file-input"
                  accept="audio/wav,audio/x-wav,audio/mpeg,audio/mp3"
                  :multiple="true"
                  @change="handleSeedance2ReferenceAudioFiles"
                />
                <div class="seedance-upload-box" @click="triggerSeedance2ReferenceAudioInput">
                  <template v-if="formData.referenceAudioUrls.length">
                    <div class="seedance-upload-selected">
                      <i class="fas fa-check-circle"></i>
                      <span>{{ formData.referenceAudioUrls.length }} audio file(s) uploaded</span>
                    </div>
                  </template>
                  <template v-else>
                    <div class="seedance-upload-placeholder">
                      <i class="fas fa-cloud-upload-alt"></i>
                      <span>Click to upload reference audio(s)</span>
                    </div>
                  </template>
                </div>
                <span v-if="isUploadingSeedance2ReferenceAudios" class="form-hint">Uploading...</span>
                <div class="form-hint">
                  <template v-if="mode === 'seedance-2-6'">Duration: each audio [2, 30]s; up to 10 reference audio clips; combined duration must not exceed 30s.</template>
                  <template v-else>Duration: each audio [2, 15]s; up to 3 reference audio clips; combined duration must not exceed 15s.</template>
                </div>
                <div
                  v-if="isSeedance2Mode && formData.referenceAudioUrls.length"
                  class="seedance-ref-media-preview seedance-ref-audio-preview"
                  aria-label="Reference audio previews"
                >
                  <div
                    v-for="(refAudioUrl, idx) in formData.referenceAudioUrls"
                    :key="'ref-audio-' + idx + '-' + refAudioUrl"
                    class="seedance-ref-media-item"
                  >
                    <audio :src="refAudioUrl" controls preload="metadata" class="seedance-ref-preview-audio"></audio>
                  </div>
                </div>
              </div>
            </template>

            <!-- Image modes: imageUrl (required) -->
            <div v-if="isImageMode" class="form-group">
              <label class="form-label">
                Image URL <span class="required">*</span>
              </label>
              <UploadImage :readonly="isDetailView"
                ref="imageUploadRef"
                input-id="seedance-image-upload"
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
              <div v-if="isDetailView && formData.imageUrl" class="detail-input-urls">
                <span class="form-label">Input image (this task)</span>
                <div class="detail-input-urls-links">
                  <a :href="formData.imageUrl" target="_blank" rel="noopener noreferrer" class="detail-input-url-link">Open image</a>
                </div>
              </div>
            </div>

            <!-- v1-lite-image-to-video: optional endImageUrl -->
            <div v-if="mode === 'v1-lite-image-to-video'" class="form-group">
              <label class="form-label">End Image URL (optional)</label>
              <UploadImage :readonly="isDetailView"
                ref="endImageUploadRef"
                input-id="seedance-end-image-upload"
                label=""
                upload-text="Click to upload end frame image"
                upload-hint="Optional; JPEG, PNG, WebP; max 10MB"
                :max-files="1"
                :max-file-size="10 * 1024 * 1024"
                accept="image/jpeg,image/png,image/webp"
                :multiple="false"
                @update:files="handleEndImageFile"
              />
              <span v-if="isUploadingEndImage" class="form-hint">Uploading...</span>
              <div v-if="isDetailView && formData.endImageUrl" class="detail-input-urls">
                <span class="form-label">End frame (this task)</span>
                <div class="detail-input-urls-links">
                  <a :href="formData.endImageUrl" target="_blank" rel="noopener noreferrer" class="detail-input-url-link">Open image</a>
                </div>
              </div>
            </div>

            <!-- v1.5-pro: optional input_urls (0-2) -->
            <div v-if="mode === 'v1-5-pro'" class="form-group">
              <label class="form-label">Input Image URLs (optional, 0-2)</label>
              <UploadImage :readonly="isDetailView"
                ref="pro15ImageUploadRef"
                input-id="seedance-pro15-image-upload"
                label=""
                upload-text="Click to upload image(s)"
                upload-hint="JPEG, PNG, WebP; max 10MB each; up to 2 images"
                :max-files="2"
                :max-file-size="10 * 1024 * 1024"
                accept="image/jpeg,image/png,image/webp"
                :multiple="true"
                @update:files="handlePro15ImageFiles"
              />
              <span v-if="isUploadingPro15Images" class="form-hint">Uploading...</span>
              <div v-if="isDetailView && formData.inputUrls?.length" class="detail-input-urls">
                <span class="form-label">Input images (this task)</span>
                <div class="detail-input-urls-links">
                  <a
                    v-for="(u, idx) in formData.inputUrls"
                    :key="idx"
                    :href="u"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="detail-input-url-link"
                  >Image {{ idx + 1 }}</a>
                </div>
              </div>
            </div>

            <!-- Aspect ratio: text-to-video modes only -->
            <div v-if="isTextToVideoMode || mode === 'v1-5-pro' || isSeedance2Mode" class="form-group">
              <label class="form-label">Aspect Ratio</label>
              <div class="tab-group">
                <button
                  v-for="ratio in aspectRatioOptions"
                  :key="ratio"
                  type="button"
                  class="tab-option"
                  :class="{ active: formData.aspectRatio === ratio }"
                  @click="formData.aspectRatio = ratio"
                >{{ ratio }}</button>
              </div>
            </div>

            <div class="form-group">
              <label class="form-label">Resolution</label>
              <div class="tab-group">
                <template v-if="isSeedance2Mode">
                  <button v-if="mode !== 'seedance-2-6'" type="button" class="tab-option" :class="{ active: formData.resolution === '480p' }" @click="formData.resolution = '480p'">480p</button>
                  <button type="button" class="tab-option" :class="{ active: formData.resolution === '720p' }" @click="formData.resolution = '720p'">720p</button>
                  <template v-if="mode !== 'seedance-2-mini'">
                    <button type="button" class="tab-option" :class="{ active: formData.resolution === '1080p' }" @click="formData.resolution = '1080p'">1080p</button>
                  </template>
                  <template v-if="mode === 'seedance-2' || mode === 'seedance-2-fast' || mode === 'seedance-2-5' || mode === 'seedance-2-6'">
                    <button type="button" class="tab-option" :class="{ active: formData.resolution === '4K' }" @click="formData.resolution = '4K'">4K</button>
                  </template>
                </template>
                <template v-else>
                  <button v-if="mode !== 'v1-pro-fast-image-to-video'" type="button" class="tab-option" :class="{ active: formData.resolution === '480p' }" @click="formData.resolution = '480p'">480p</button>
                  <button type="button" class="tab-option" :class="{ active: formData.resolution === '720p' }" @click="formData.resolution = '720p'">720p</button>
                  <button type="button" class="tab-option" :class="{ active: formData.resolution === '1080p' }" @click="formData.resolution = '1080p'">1080p</button>
                </template>
              </div>
            </div>

            <div class="form-group">
              <label class="form-label">Duration</label>
              <div class="tab-group">
                <template v-if="isSeedance2Mode">
                  <input
                    v-model.number="formData.durationInt"
                    type="range"
                    class="duration-range"
                    min="4"
                    :max="(mode === 'seedance-2-5' || mode === 'seedance-2-6') ? 30 : 15"
                    step="1"
                  />
                  <div class="form-hint">Duration: {{ formData.durationInt }}s (4-{{ (mode === 'seedance-2-5' || mode === 'seedance-2-6') ? '30' : '15' }}s)</div>
                </template>
                <template v-else-if="mode === 'v1-5-pro'">
                  <input
                    v-model.number="formData.durationInt"
                    type="range"
                    class="duration-range"
                    min="4"
                    max="12"
                    step="1"
                  />
                  <div class="form-hint">Duration: {{ formData.durationInt }}s (4-12s)</div>
                </template>
                <template v-else>
                  <button type="button" class="tab-option" :class="{ active: formData.duration === '5' }" @click="formData.duration = '5'">5s</button>
                  <button type="button" class="tab-option" :class="{ active: formData.duration === '10' }" @click="formData.duration = '10'">10s</button>
                </template>
              </div>
            </div>

            <!-- cameraFixed, seed, enableSafetyChecker: not in pro-fast -->
            <template v-if="mode !== 'v1-pro-fast-image-to-video' && mode !== 'v1-5-pro' && !isSeedance2Mode">
              <div class="form-group">
                <label class="checkbox-label">
                  <input v-model="formData.cameraFixed" type="checkbox" />
                  <span>Camera fixed</span>
                </label>
              </div>
              <div class="form-group">
                <label for="seedance-seed" class="form-label">Seed</label>
                <input
                  id="seedance-seed"
                  v-model.number="formData.seed"
                  type="number"
                  class="form-input"
                  placeholder="-1 for random"
                  min="-1"
                  :max="2147483647"
                />
                <div class="form-hint">Use -1 for random.</div>
              </div>
              <div v-if="isTextToVideoMode || mode === 'v1-pro-image-to-video'" class="form-group">
                <label class="checkbox-label">
                  <input v-model="formData.enableSafetyChecker" type="checkbox" />
                  <span>Enable safety checker</span>
                </label>
              </div>
            </template>
            <template v-if="mode === 'v1-5-pro'">
              <div class="form-group">
                <label class="checkbox-label">
                  <input v-model="formData.fixedLens" type="checkbox" />
                  <span>Fixed lens</span>
                </label>
                <div class="form-hint">Dynamic camera movement feature. Enable to lock camera and produce stable static shots.</div>
              </div>
              <div class="form-group">
                <label class="checkbox-label">
                  <input v-model="formData.generateAudio" type="checkbox" />
                  <span>Generate audio</span>
                </label>
                <div class="form-hint">Generate audio for the video. Enabling audio increases generation cost.</div>
              </div>
            </template>
            <template v-if="isSeedance2Mode">
              <div class="form-group">
                <label class="checkbox-label">
                  <input v-model="formData.generateAudioV2" type="checkbox" />
                  <span>Generate audio</span>
                </label>
              </div>
              <div class="form-group">
                <label class="checkbox-label">
                  <input v-model="formData.webSearch" type="checkbox" />
                  <span>Web search (required)</span>
                </label>
              </div>
            </template>

            <!-- Seedance 2.6 exclusive controls -->
            <template v-if="mode === 'seedance-2-6'">
              <div class="form-group">
                <label class="form-label">Omni Reference Task</label>
                <div class="tab-group">
                  <button v-for="taskType in ['auto', 'reference', 'edit', 'extend']" :key="taskType" type="button" class="tab-option" :class="{ active: formData.omniReferenceTaskType === taskType }" @click="formData.omniReferenceTaskType = taskType">{{ taskType }}</button>
                </div>
                <div class="form-hint">Applies only when reference media is uploaded. <strong>auto</strong> lets the model decide the task type.</div>
              </div>
              <div class="form-group">
                <label class="form-label">Output Format</label>
                <div class="tab-group">
                  <button type="button" class="tab-option" :class="{ active: formData.outputFormat === 'mp4' }" @click="formData.outputFormat = 'mp4'">mp4</button>
                  <button type="button" class="tab-option" :class="{ active: formData.outputFormat === 'mov' }" @click="formData.outputFormat = 'mov'">mov</button>
                </div>
              </div>
              <div class="form-group">
                <label class="checkbox-label">
                  <input v-model="formData.returnLastFrame" type="checkbox" />
                  <span>Return last frame</span>
                </label>
                <div class="form-hint">Also return the final video frame as a JPEG image.</div>
              </div>
            </template>

            <div class="form-actions">
              <button type="submit" class="btn-primary" :disabled="!canGenerate || isGenerating || isDetailView || isV15ProSuspended">
                <i v-if="isV15ProSuspended" class="fas fa-ban"></i>
                <i v-else-if="isGenerating" class="fas fa-spinner fa-spin"></i>
                <i v-else class="fas fa-play"></i>
                {{ isV15ProSuspended ? 'Service paused, submission unavailable' : (isGenerating ? 'Generating...' : 'Generate Video') }}
                <span v-if="seedancePriceText && !isV15ProSuspended" class="price-tag">{{ seedancePriceText }}</span>
              </button>
            </div>
          </fieldset>
        </form>
      </div>

      <div class="result-panel">
        <div class="video-header">
          <h4 class="panel-title">Result Preview</h4>
          <div class="video-actions" v-if="result && !isDetailView">
            <button type="button" @click="clearResults" class="btn-secondary">
              <i class="fas fa-trash"></i> Clear
            </button>
          </div>
        </div>

        <div v-if="!isDetailView && route.path === '/home/seedance/v1-5-pro'" class="tutorial-showcase">
          <p class="tutorial-showcase-title">🎬 Tutorial Showcase</p>
          <div class="tutorial-showcase-links">
            <a href="/news/seedance-nezha-i2v-props-race-tutorial" class="tutorial-link">
              From Images to Video: Seedance I2V — Props Race &amp; Fight (Nezha &amp; Ao Bing) — sample workflow &amp; video
            </a>
          </div>
        </div>

        <div v-if="!isDetailView && route.path === '/home/seedance/v1-lite-text-to-video'" class="tutorial-showcase">
          <p class="tutorial-showcase-title">🎬 Tutorial Showcase</p>
          <div class="tutorial-showcase-links">
            <a href="/news/seedance-emotional-brand-story-text-to-video-tutorial" class="tutorial-link">
              Create Cinematic AI Story Videos for Brand Emotion and Human Connection
            </a>
            <a href="/news/seedance-cyberpunk-city-night-text-to-video-tutorial" class="tutorial-link">
              Create a Cyberpunk City Nightscape with AI and Build a Futuristic Cinematic Visual
            </a>
          </div>
        </div>

        <div v-if="!isDetailView && route.path === '/home/seedance/v1-lite-image-to-video'" class="tutorial-showcase">
          <p class="tutorial-showcase-title">🎬 Tutorial Showcase</p>
          <div class="tutorial-showcase-links">
            <a href="/news/city-then-now-ai-time-travel-video-tutorial" class="tutorial-link">
              City Then &amp; Now: AI time-travel video — core scene, first/last frames, Seedance v1 Lite I2V
            </a>
          </div>
        </div>

        <div class="video-container">
          <div v-if="isDetailView && Number(detailData?.status) === 3" class="detail-failure-state">
            <div class="failure-icon"><i class="fas fa-exclamation-circle"></i></div>
            <p class="failure-message">Generation failed. You can try again with different parameters.</p>
          </div>
          <div v-else-if="isDetailView && (!detailData || [0, 1].includes(Number(detailData.status)))" class="detail-loading-state">
            <i class="fas fa-spinner fa-spin detail-spinner"></i>
            <p>Generating...</p>
          </div>
          <div v-else-if="!displayResult" class="empty-state">
            <h4>No video generated yet</h4>
            <p>Fill in the form and click "Generate Video" to start.</p>
          </div>
          <div v-else class="result-display">
            <div class="video-result">
              <div class="video-player">
                <video v-if="displayResult.videoUrl" :src="displayResult.videoUrl" controls preload="metadata" class="video-element"></video>
                <div v-else class="video-placeholder">
                  <i class="fas fa-spinner fa-spin"></i>
                  <p>Generating...</p>
                </div>
              </div>
              <div class="video-actions">
                <button v-if="displayResult.videoUrl" @click="downloadVideo" class="action-btn">
                  <i class="fas fa-download"></i> Download
                </button>
              </div>
            </div>
          </div>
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
onMounted(() => { fetchPrices() })
const batchUploadUrl = useBatchUploadUrl()
const { getUrlsForFiles } = useFileUploadUrlCache()

const modeList = [
  { id: 'v1-lite-text-to-video', label: 'v1 Lite T2V', icon: 'fas fa-font' },
  { id: 'v1-lite-image-to-video', label: 'v1 Lite I2V', icon: 'fas fa-image' },
  { id: 'v1-pro-text-to-video', label: 'v1 Pro T2V', icon: 'fas fa-font' },
  { id: 'v1-pro-image-to-video', label: 'v1 Pro I2V', icon: 'fas fa-image' },
  { id: 'v1-pro-fast-image-to-video', label: 'v1 Pro Fast I2V', icon: 'fas fa-bolt' },
  { id: 'v1-5-pro', label: 'v1.5 Pro', icon: 'fas fa-video' },
  { id: 'seedance-2-fast', label: 'Seedance 2 Fast', icon: 'fas fa-forward' },
  { id: 'seedance-2', label: 'Seedance 2', icon: 'fas fa-film' },
  { id: 'seedance-2-mini', label: 'Seedance 2 Mini', icon: 'fas fa-compress-arrows-alt' },
  { id: 'seedance-2-5', label: 'Seedance 2.5', icon: 'fas fa-star' },
  { id: 'seedance-2-6', label: 'Seedance 2.6', icon: 'fas fa-crown' }
]

const modeTabToPath = {
  'v1-lite-text-to-video': '/home/seedance/v1-lite-text-to-video',
  'v1-lite-image-to-video': '/home/seedance/v1-lite-image-to-video',
  'v1-pro-text-to-video': '/home/seedance/v1-pro-text-to-video',
  'v1-pro-image-to-video': '/home/seedance/v1-pro-image-to-video',
  'v1-pro-fast-image-to-video': '/home/seedance/v1-pro-fast-image-to-video',
  'v1-5-pro': '/home/seedance/v1-5-pro',
  'seedance-2-fast': '/home/seedance/v2-fast',
  'seedance-2': '/home/seedance/v2',
  'seedance-2-mini': '/home/seedance/v2-mini',
  'seedance-2-5': '/home/seedance/v2-5',
  'seedance-2-6': '/home/seedance/v2-6'
}
const pathToMode = {}
Object.keys(modeTabToPath).forEach(k => { pathToMode[modeTabToPath[k]] = k })

const mode = ref('v1-lite-text-to-video')

// 因字节跳动已停止上游模型维护，Seedance 1.5 Pro 于 2026-10-20 正式停用，本站同步下线该 tab 的生成功能；历史生成记录仍可在历史记录中查询。恢复服务时将 v15ProSuspended 改为 false 即可。
const v15ProSuspended = true
const isV15ProSuspended = computed(() => v15ProSuspended && mode.value === 'v1-5-pro')

function goToTab(m) {
  mode.value = m
  router.push(modeTabToPath[m] || modeTabToPath['v1-lite-text-to-video'])
}

watch(() => route.path, (path) => {
  const m = pathToMode[path]
  if (m && mode.value !== m) mode.value = m
}, { immediate: true })

const formData = reactive({
  prompt: '',
  imageUrl: '',
  endImageUrl: '',
  aspectRatio: '16:9',
  resolution: '720p',
  duration: '5',
  cameraFixed: false,
  inputUrls: [],
  fixedLens: false,
  generateAudio: false,
  firstFrameUrl: '',
  lastFrameUrl: '',
  referenceImageUrls: [],
  referenceVideoUrls: [],
  referenceAudioUrls: [],
  generateAudioV2: true,
  webSearch: false,
  /** Seedance 2 / 2 Fast：与后端 duration 默认 5s 对齐 */
  durationInt: 5,
  seed: -1,
  enableSafetyChecker: true,
  /** Seedance 2.6 专属 */
  omniReferenceTaskType: 'auto',
  outputFormat: 'mp4',
  returnLastFrame: false
})

// 折扣文本
const discountText = computed(() => {
  const rate = Number(discount?.value ?? 1)
  if (Number.isNaN(rate) || rate <= 0 || rate === 1) return ''
  const percent = (rate * 100).toFixed(0)
  return ` · ${percent}%`
})

// 价格：按 Duration + Resolution 匹配，与 Veo3/Runway 等视频模型定价规则一致
const seedancePriceModelKeyMap = {
  'v1-lite-text-to-video': 'seedance-v1-lite-text-to-video',
  'v1-lite-image-to-video': 'seedance-v1-lite-image-to-video',
  'v1-pro-text-to-video': 'seedance-v1-pro-text-to-video',
  'v1-pro-image-to-video': 'seedance-v1-pro-image-to-video',
  'v1-pro-fast-image-to-video': 'seedance-v1-pro-fast-image-to-video',
  'v1-5-pro': 'seedance-1.5-pro',
  'seedance-2-fast': 'seedance-2-fast',
  'seedance-2': 'seedance-2',
  'seedance-2-mini': 'seedance-2-mini',
  'seedance-2-5': 'seedance-2-5',
  'seedance-2-6': 'seedance-2-6'
}
const seedancePriceText = computed(() => {
  const modelKey = seedancePriceModelKeyMap[mode.value]
  if (!modelKey) return ''

  // seedance-2-fast / seedance-2：RULE 中 duration=1 为「每 1 秒」单价；scene=with_video 表示已上传 Reference Videos（与接口 rules 一致）
  if (mode.value === 'seedance-2-fast' || mode.value === 'seedance-2' || mode.value === 'seedance-2-mini' || mode.value === 'seedance-2-5' || mode.value === 'seedance-2-6') {
    const hasRefVideos = Array.isArray(formData.referenceVideoUrls) && formData.referenceVideoUrls.length > 0
    const scene = hasRefVideos ? 'with_video' : 'without_video'
    const perSecond = getPrice(modelKey, {
      duration: 1,
      quality: ['480p', '720p', '1080p', '4K'].includes(formData.resolution) ? formData.resolution : '720p',
      scene
    })
    if (perSecond == null) return ''
    const durOut = Math.max(4, Math.min((mode.value === 'seedance-2-5' || mode.value === 'seedance-2-6') ? 30 : 15, Number(formData.durationInt) || 4))
    const uploadCeil = Math.ceil(Number(referenceVideoUploadDurationSec.value) || 0)
    const totalCredits = hasRefVideos
      ? perSecond * (uploadCeil + durOut)
      : perSecond * durOut
    const str = formatCredits(totalCredits)
    if (!str) return ''
    return `· ${str} credits${discountText.value}`
  }

  const priceFields = {
    duration: String(formData.durationInt),
    quality: formData.resolution
  }
  if (mode.value === 'v1-5-pro') {
    priceFields.scene = formData.generateAudio ? 'with_sound' : 'without_sound'
  }
  const credits = getPrice(modelKey, priceFields)
  const str = formatCredits(credits)
  if (!str) return ''
  return `· ${str} credits${discountText.value}`
})

const imageUploadRef = ref(null)
const endImageUploadRef = ref(null)
const pro15ImageUploadRef = ref(null)
const seedance2FirstFrameUploadRef = ref(null)
const seedance2LastFrameUploadRef = ref(null)
const seedance2ReferenceImageUploadRef = ref(null)
const seedance2ReferenceVideoInputRef = ref(null)
const seedance2ReferenceAudioInputRef = ref(null)
const isUploadingImage = ref(false)
const isUploadingEndImage = ref(false)
const isUploadingPro15Images = ref(false)
const isUploadingSeedance2FirstFrame = ref(false)
const isUploadingSeedance2LastFrame = ref(false)
const isUploadingSeedance2ReferenceImages = ref(false)
const isUploadingSeedance2ReferenceVideos = ref(false)
const isUploadingSeedance2ReferenceAudios = ref(false)
/** Reference Videos 上传文件的总时长（秒），用于 uploadDuration */
const referenceVideoUploadDurationSec = ref(0)
const result = ref(null)
const isGenerating = ref(false)
const routeRecordId = computed(() => route.query['record-id'] || '')
const isDetailView = computed(() => !!routeRecordId.value)
const detailData = ref(null)
/** 与 Ideogram 等一致：防止同 record-id 并发重复拉详情（如 router.push 后 watch 与手动加载叠加） */
const loadingRecordId = ref(null)

const isTextToVideoMode = computed(() => mode.value === 'v1-lite-text-to-video' || mode.value === 'v1-pro-text-to-video')
const isSeedance2Mode = computed(() => mode.value === 'seedance-2-fast' || mode.value === 'seedance-2' || mode.value === 'seedance-2-mini' || mode.value === 'seedance-2-5' || mode.value === 'seedance-2-6')
const isSeedance26Mode = computed(() => mode.value === 'seedance-2-6')
const isImageMode = computed(() => [
  'v1-lite-image-to-video',
  'v1-pro-image-to-video',
  'v1-pro-fast-image-to-video'
].includes(mode.value))
const aspectRatioOptions = computed(() => {
  if (isSeedance2Mode.value) return ['1:1', '4:3', '3:4', '16:9', '9:16', '21:9', 'adaptive']
  if (mode.value === 'v1-5-pro') return ['1:1', '4:3', '3:4', '16:9', '9:16', '21:9']
  if (mode.value === 'v1-lite-text-to-video') return ['16:9', '4:3', '1:1', '3:4', '9:16', '9:21']
  return ['21:9', '16:9', '4:3', '1:1', '3:4', '9:16']
})
const promptMaxLength = computed(() => {
  if (isSeedance26Mode.value) return 20480
  if (isSeedance2Mode.value) return 20000
  return mode.value === 'v1-5-pro' ? 2500 : 10000
})
const promptPlaceholder = computed(() => mode.value === 'v1-5-pro'
  ? 'Prompt for Seedance 1.5 Pro (3-2500 characters)'
  : (isSeedance2Mode.value ? `Prompt for ${mode.value === 'seedance-2-mini' ? 'Seedance 2 Mini' : mode.value === 'seedance-2-5' ? 'Seedance 2.5' : mode.value === 'seedance-2-6' ? 'Seedance 2.6 (optional, up to 20480 characters)' : 'Seedance 2 / 2 Fast'}${mode.value === 'seedance-2-6' ? '' : ' (3-20000 characters)'}` : 'The text prompt used to generate the video (max 10000 characters)')
)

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
  const url = Array.isArray(urls) && urls.length ? urls[0] : ''
  return typeof url === 'string' ? url : (url?.url || '')
}

function getVideoDurationSecondsFromFile(file) {
  if (!file || typeof document === 'undefined') return Promise.resolve(0)
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file)
    const video = document.createElement('video')
    video.preload = 'metadata'
    video.muted = true
    const cleanup = () => {
      try { URL.revokeObjectURL(url) } catch { /* noop */ }
    }
    video.onloadedmetadata = () => {
      const d = Number(video.duration)
      cleanup()
      resolve(Number.isFinite(d) && d > 0 ? d : 0)
    }
    video.onerror = () => {
      cleanup()
      reject(new Error('Cannot read video duration'))
    }
    video.src = url
  })
}

async function uploadFilesToUrls(files) {
  if (!files?.length) return []
  const form = new FormData()
  files.forEach((f) => form.append('file', f))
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
  return Array.isArray(urls)
    ? urls.map((u) => (typeof u === 'string' ? u : (u?.url || ''))).filter(Boolean)
    : []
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

async function handleEndImageFile(files) {
  if (!files?.length) {
    formData.endImageUrl = ''
    return
  }
  const file = Array.isArray(files) ? files[0] : files
  isUploadingEndImage.value = true
  try {
    formData.endImageUrl = await uploadFileToUrl(file)
  } catch (e) {
    showError(e?.message || 'Upload failed')
    formData.endImageUrl = ''
    endImageUploadRef.value?.clearFiles?.()
  } finally {
    isUploadingEndImage.value = false
  }
}

async function handlePro15ImageFiles(files) {
  if (!files?.length) {
    formData.inputUrls = []
    return
  }
  isUploadingPro15Images.value = true
  try {
    const list = Array.isArray(files) ? files.slice(0, 2) : [files]
    const urls = await getUrlsForFiles(list, async (need) => {
      const out = []
      for (const f of need) {
        out.push(await uploadFileToUrl(f))
      }
      return out
    })
    formData.inputUrls = urls.filter(Boolean)
  } catch (e) {
    showError(e?.message || 'Upload failed')
    formData.inputUrls = []
    pro15ImageUploadRef.value?.clearFiles?.()
  } finally {
    isUploadingPro15Images.value = false
  }
}

function triggerSeedance2ReferenceVideoInput() {
  seedance2ReferenceVideoInputRef.value?.click()
}

function triggerSeedance2ReferenceAudioInput() {
  seedance2ReferenceAudioInputRef.value?.click()
}

async function handleSeedance2FirstFrameFile(files) {
  if (!files?.length) {
    formData.firstFrameUrl = ''
    return
  }
  const file = Array.isArray(files) ? files[0] : files
  isUploadingSeedance2FirstFrame.value = true
  try {
    formData.firstFrameUrl = await uploadFileToUrl(file)
  } catch (e) {
    showError(e?.message || 'Upload failed')
    formData.firstFrameUrl = ''
    seedance2FirstFrameUploadRef.value?.clearFiles?.()
  } finally {
    isUploadingSeedance2FirstFrame.value = false
  }
}

async function handleSeedance2LastFrameFile(files) {
  if (!files?.length) {
    formData.lastFrameUrl = ''
    return
  }
  const file = Array.isArray(files) ? files[0] : files
  isUploadingSeedance2LastFrame.value = true
  try {
    formData.lastFrameUrl = await uploadFileToUrl(file)
  } catch (e) {
    showError(e?.message || 'Upload failed')
    formData.lastFrameUrl = ''
    seedance2LastFrameUploadRef.value?.clearFiles?.()
  } finally {
    isUploadingSeedance2LastFrame.value = false
  }
}

async function handleSeedance2ReferenceImageFiles(files) {
  if (!files?.length) {
    formData.referenceImageUrls = []
    return
  }
  isUploadingSeedance2ReferenceImages.value = true
  try {
    const list = Array.isArray(files) ? files.slice(0, mode.value === 'seedance-2-6' ? 30 : 9) : [files]
    formData.referenceImageUrls = await getUrlsForFiles(list, uploadFilesToUrls)
  } catch (e) {
    showError(e?.message || 'Upload failed')
    formData.referenceImageUrls = []
    seedance2ReferenceImageUploadRef.value?.clearFiles?.()
  } finally {
    isUploadingSeedance2ReferenceImages.value = false
  }
}

async function handleSeedance2ReferenceVideoFiles(e) {
  const fileList = Array.from(e.target.files || [])
  if (!fileList.length) return
  const maxCount = mode.value === 'seedance-2-6' ? 10 : (mode.value === 'seedance-2' ? 5 : 3)
  const files = fileList.slice(0, maxCount)
  isUploadingSeedance2ReferenceVideos.value = true
  referenceVideoUploadDurationSec.value = 0
  try {
    let totalSec = 0
    for (const f of files) {
      try {
        totalSec += await getVideoDurationSecondsFromFile(f)
      } catch {
        showError('Could not read duration for a reference video; please re-upload.')
        formData.referenceVideoUrls = []
        referenceVideoUploadDurationSec.value = 0
        return
      }
    }
    referenceVideoUploadDurationSec.value = totalSec
    formData.referenceVideoUrls = await uploadFilesToUrls(files)
  } catch (err) {
    showError(err?.message || 'Upload failed')
    formData.referenceVideoUrls = []
    referenceVideoUploadDurationSec.value = 0
  } finally {
    isUploadingSeedance2ReferenceVideos.value = false
    e.target.value = ''
  }
}

async function handleSeedance2ReferenceAudioFiles(e) {
  const fileList = Array.from(e.target.files || [])
  if (!fileList.length) return
  const files = fileList.slice(0, mode.value === 'seedance-2-6' ? 10 : 3)
  isUploadingSeedance2ReferenceAudios.value = true
  try {
    formData.referenceAudioUrls = await uploadFilesToUrls(files)
  } catch (err) {
    showError(err?.message || 'Upload failed')
    formData.referenceAudioUrls = []
  } finally {
    isUploadingSeedance2ReferenceAudios.value = false
    e.target.value = ''
  }
}

const canGenerate = computed(() => {
  const p = (formData.prompt || '').trim()
  if (isSeedance26Mode.value) {
    // 2.6：prompt 可选（≤20480），但提示词与参考素材至少其一；帧与参考互斥；尾帧须随首帧
    if (p.length && (p.length < 3 || p.length > 20480)) return false
    if (formData.durationInt < 4 || formData.durationInt > 30) return false
    const hasFrames = !!(formData.firstFrameUrl || formData.lastFrameUrl)
    const hasRefs = (formData.referenceImageUrls?.length || 0) + (formData.referenceVideoUrls?.length || 0) + (formData.referenceAudioUrls?.length || 0) > 0
    if (hasFrames && hasRefs) return false
    if (formData.lastFrameUrl && !formData.firstFrameUrl) return false
    return !!p || hasFrames || hasRefs
  }
  if (isSeedance2Mode.value) {
    if (p.length < 3 || p.length > 20000) return false
    const durMax = mode.value === 'seedance-2-5' ? 30 : 15
    if (formData.durationInt < 4 || formData.durationInt > durMax) return false
    return true
  }
  if (mode.value === 'v1-5-pro') {
    if (p.length < 3 || p.length > 2500) return false
    return formData.inputUrls.length <= 2
  }
  if (!p || p.length > 10000) return false
  if (isImageMode.value) return !!formData.imageUrl
  return true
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
    if (url) return { videoUrl: url }
  }
  return result.value
})

function fillFormFromOriginalData(originalData) {
  if (!originalData || typeof originalData !== 'object') return
  const o = originalData
  if (o.prompt != null) formData.prompt = String(o.prompt)
  if (o.aspectRatio) formData.aspectRatio = String(o.aspectRatio)
  if (o.aspect_ratio) formData.aspectRatio = String(o.aspect_ratio)
  if (o.resolution) formData.resolution = String(o.resolution)
  if (o.duration != null) formData.duration = String(o.duration)
  if (o.firstFrameUrl) formData.firstFrameUrl = String(o.firstFrameUrl)
  else if (o.first_frame_url) formData.firstFrameUrl = String(o.first_frame_url)
  if (o.lastFrameUrl) formData.lastFrameUrl = String(o.lastFrameUrl)
  else if (o.last_frame_url) formData.lastFrameUrl = String(o.last_frame_url)
  if (Array.isArray(o.referenceImageUrls)) formData.referenceImageUrls = [...o.referenceImageUrls]
  else if (Array.isArray(o.reference_image_urls)) formData.referenceImageUrls = [...o.reference_image_urls]
  if (Array.isArray(o.referenceVideoUrls)) formData.referenceVideoUrls = [...o.referenceVideoUrls]
  else if (Array.isArray(o.reference_video_urls)) formData.referenceVideoUrls = [...o.reference_video_urls]
  if (Array.isArray(o.referenceAudioUrls)) formData.referenceAudioUrls = [...o.referenceAudioUrls]
  else if (Array.isArray(o.reference_audio_urls)) formData.referenceAudioUrls = [...o.reference_audio_urls]
  if (Array.isArray(o.inputUrls)) formData.inputUrls = [...o.inputUrls]
  else if (Array.isArray(o.input_urls)) formData.inputUrls = [...o.input_urls]
  if (o.uploadDuration != null && o.uploadDuration !== '') {
    const u = Number(o.uploadDuration)
    referenceVideoUploadDurationSec.value = Number.isFinite(u) ? u : 0
  } else if (o.upload_duration != null && o.upload_duration !== '') {
    const u = Number(o.upload_duration)
    referenceVideoUploadDurationSec.value = Number.isFinite(u) ? u : 0
  }
  if (o.duration != null) formData.durationInt = Number(o.duration) || formData.durationInt
  if ('generateAudio' in o) formData.generateAudioV2 = !!o.generateAudio
  if ('generate_audio' in o) formData.generateAudioV2 = !!o.generate_audio
  if ('webSearch' in o) formData.webSearch = !!o.webSearch
  if ('web_search' in o) formData.webSearch = !!o.web_search
  if ('omniReferenceTaskType' in o) formData.omniReferenceTaskType = String(o.omniReferenceTaskType || 'auto')
  else if ('omni_reference_task_type' in o) formData.omniReferenceTaskType = String(o.omni_reference_task_type || 'auto')
  if ('returnLastFrame' in o) formData.returnLastFrame = !!o.returnLastFrame
  else if ('return_last_frame' in o) formData.returnLastFrame = !!o.return_last_frame
  if (o.outputFormat) formData.outputFormat = String(o.outputFormat) === 'mov' ? 'mov' : 'mp4'
  else if (o.output_format) formData.outputFormat = String(o.output_format) === 'mov' ? 'mov' : 'mp4'
  if (mode.value === 'v1-5-pro') {
    if ('fixedLens' in o) formData.fixedLens = !!o.fixedLens
    if ('generateAudio' in o) formData.generateAudio = !!o.generateAudio
    return
  }
  if ('cameraFixed' in o) formData.cameraFixed = !!o.cameraFixed
  if (o.seed != null && o.seed !== '') {
    const n = Number(o.seed)
    if (!Number.isNaN(n)) formData.seed = n
  }
  if ('enableSafetyChecker' in o) formData.enableSafetyChecker = !!o.enableSafetyChecker
  if (o.imageUrl) formData.imageUrl = String(o.imageUrl)
  else if (o.image_url) formData.imageUrl = String(o.image_url)
  if (o.endImageUrl) formData.endImageUrl = String(o.endImageUrl)
  else if (o.end_image_url) formData.endImageUrl = String(o.end_image_url)
}

async function loadDetailByRecordId(recordId) {
  if (!recordId || routeRecordId.value !== recordId) return
  if (loadingRecordId.value === recordId) return
  loadingRecordId.value = recordId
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
  } catch (e) { console.error('Seedance load record detail failed:', e) }
  finally {
    if (loadingRecordId.value === recordId) loadingRecordId.value = null
  }
}
watch(() => route.query['record-id'], (recordId) => {
  if (recordId) loadDetailByRecordId(recordId)
  else {
    loadingRecordId.value = null
    detailData.value = null
  }
}, { immediate: true })

function clearResults() {
  result.value = null
}

async function generate() {
  if (isV15ProSuspended.value) {
    showError('Seedance 1.5 Pro has been retired on October 20, 2026. New generation tasks are unavailable; videos generated previously can still be found in History.')
    return
  }
  if (!canGenerate.value) return
  const p = (formData.prompt || '').trim()
  isGenerating.value = true
  try {
    const modeVal = mode.value
    let apiPath, body

    const toSeed = (v) => {
      if (v == null || v === '') return -1
      const n = Number(v)
      return Number.isNaN(n) ? -1 : n
    }

    if (modeVal === 'v1-lite-text-to-video') {
      apiPath = '/api/video/seedance/lite-text-to-video'
      body = {
        model: 'seedance-v1-lite-text-to-video',
        prompt: p,
        aspectRatio: formData.aspectRatio,
        resolution: formData.resolution,
        duration: String(formData.duration),
        cameraFixed: !!formData.cameraFixed,
        seed: toSeed(formData.seed),
        enableSafetyChecker: !!formData.enableSafetyChecker
      }
    } else if (modeVal === 'v1-lite-image-to-video') {
      apiPath = '/api/video/seedance/lite-image-to-video'
      body = {
        model: 'seedance-v1-lite-image-to-video',
        prompt: p,
        imageUrl: formData.imageUrl,
        resolution: formData.resolution,
        duration: String(formData.duration),
        cameraFixed: !!formData.cameraFixed,
        seed: toSeed(formData.seed),
        endImageUrl: (formData.endImageUrl || '').trim() || undefined
      }
    } else if (modeVal === 'v1-pro-text-to-video') {
      apiPath = '/api/video/seedance/pro-text-to-video'
      body = {
        model: 'seedance-v1-pro-text-to-video',
        prompt: p,
        aspectRatio: formData.aspectRatio,
        resolution: formData.resolution,
        duration: String(formData.duration),
        cameraFixed: !!formData.cameraFixed,
        seed: toSeed(formData.seed),
        enableSafetyChecker: !!formData.enableSafetyChecker
      }
    } else if (modeVal === 'v1-pro-image-to-video') {
      apiPath = '/api/video/seedance/pro-image-to-video'
      body = {
        model: 'seedance-v1-pro-image-to-video',
        prompt: p,
        imageUrl: formData.imageUrl,
        resolution: formData.resolution,
        duration: String(formData.duration),
        cameraFixed: !!formData.cameraFixed,
        seed: toSeed(formData.seed),
        enableSafetyChecker: !!formData.enableSafetyChecker
      }
    } else if (modeVal === 'v1-pro-fast-image-to-video') {
      apiPath = '/api/video/seedance/pro-fast-image-to-video'
      body = {
        model: 'seedance-v1-pro-fast-image-to-video',
        prompt: p,
        imageUrl: formData.imageUrl,
        resolution: formData.resolution,
        duration: String(formData.duration)
      }
    } else if (modeVal === 'v1-5-pro') {
      apiPath = '/api/video/seedance/pro-15-image-to-video'
      body = {
        model: 'seedance-1.5-pro',
        prompt: p,
        inputUrls: formData.inputUrls.length ? formData.inputUrls : undefined,
        aspectRatio: formData.aspectRatio,
        resolution: formData.resolution,
        duration: String(formData.durationInt || 8),
        fixedLens: !!formData.fixedLens,
        generateAudio: !!formData.generateAudio
      }
    } else if (modeVal === 'seedance-2-6') {
      apiPath = '/api/video/seedance/v2-6'
      const refImages = Array.isArray(formData.referenceImageUrls) ? formData.referenceImageUrls.slice(0, 30) : []
      const refVideos = Array.isArray(formData.referenceVideoUrls) ? formData.referenceVideoUrls.slice(0, 10) : []
      const refAudios = Array.isArray(formData.referenceAudioUrls) ? formData.referenceAudioUrls.slice(0, 10) : []
      const first = (formData.firstFrameUrl || '').trim()
      const last = (formData.lastFrameUrl || '').trim()
      const useFrames = !!(first || last)
      const hasRefs = refImages.length + refVideos.length + refAudios.length > 0
      const durStr = String(Math.max(4, Math.min(30, Number(formData.durationInt) || 4)))
      const uploadDur = refVideos.length > 0 ? String(Math.ceil(referenceVideoUploadDurationSec.value)) : undefined
      body = {
        model: 'seedance-2-6',
        prompt: p || undefined,
        firstFrameUrl: first || undefined,
        lastFrameUrl: useFrames ? (last || undefined) : undefined,
        referenceImageUrls: !useFrames && refImages.length ? refImages : undefined,
        referenceVideoUrls: !useFrames && refVideos.length ? refVideos : undefined,
        referenceAudioUrls: !useFrames && refAudios.length ? refAudios : undefined,
        omniReferenceTaskType: (!useFrames && hasRefs) ? (formData.omniReferenceTaskType || 'auto') : undefined,
        returnLastFrame: !!formData.returnLastFrame,
        generateAudio: !!formData.generateAudioV2,
        resolution: ['720p', '1080p', '4K'].includes(formData.resolution) ? formData.resolution : '720p',
        aspectRatio: formData.aspectRatio || 'adaptive',
        duration: durStr,
        outputFormat: formData.outputFormat === 'mov' ? 'mov' : 'mp4',
        webSearch: !!formData.webSearch,
        uploadDuration: uploadDur
      }
    } else {
      const referenceImageUrls = Array.isArray(formData.referenceImageUrls) ? formData.referenceImageUrls.slice(0, 9) : []
      const maxReferenceVideoCount = modeVal === 'seedance-2' ? 5 : 3
      const referenceVideoUrls = Array.isArray(formData.referenceVideoUrls) ? formData.referenceVideoUrls.slice(0, maxReferenceVideoCount) : []
      const referenceAudioUrls = Array.isArray(formData.referenceAudioUrls) ? formData.referenceAudioUrls.slice(0, 3) : []
      const first = (formData.firstFrameUrl || '').trim()
      const last = (formData.lastFrameUrl || '').trim()
      const totalImageCount = referenceImageUrls.length + (first ? 1 : 0) + (last ? 1 : 0)
      if (totalImageCount > 9) {
        throw new Error('first/last frame and reference images total must be <= 9')
      }
      if (modeVal === 'seedance-2-5') {
        apiPath = '/api/video/seedance/v2-5'
      } else if (modeVal === 'seedance-2-mini') {
        apiPath = '/api/video/seedance/v2-mini'
      } else if (modeVal === 'seedance-2-fast') {
        apiPath = '/api/video/seedance/v2-fast'
      } else {
        apiPath = '/api/video/seedance/v2'
      }
      const durMax = modeVal === 'seedance-2-5' ? 30 : 15
      const durStr = String(Math.max(4, Math.min(durMax, Number(formData.durationInt) || 4)))
      const uploadDur =
        referenceVideoUrls.length > 0
          ? String(Math.ceil(referenceVideoUploadDurationSec.value))
          : undefined
      body = {
        model: modeVal === 'seedance-2-5' ? 'seedance-2-5' : (modeVal === 'seedance-2-mini' ? 'seedance-2-mini' : (modeVal === 'seedance-2-fast' ? 'seedance-2-fast' : 'seedance-2')),
        prompt: p,
        firstFrameUrl: first || undefined,
        lastFrameUrl: last || undefined,
        referenceImageUrls: referenceImageUrls.length ? referenceImageUrls : undefined,
        referenceVideoUrls: referenceVideoUrls.length ? referenceVideoUrls : undefined,
        referenceAudioUrls: referenceAudioUrls.length ? referenceAudioUrls : undefined,
        generateAudio: !!formData.generateAudioV2,
        resolution: modeVal === 'seedance-2-mini'
          ? (formData.resolution === '480p' ? '480p' : '720p')
          : (modeVal === 'seedance-2-5'
            ? (['480p', '720p', '1080p', '4K'].includes(formData.resolution) ? formData.resolution : '720p')
            : (['480p', '720p', '1080p', '4K'].includes(formData.resolution) ? formData.resolution : '720p')),
        aspectRatio: formData.aspectRatio,
        duration: durStr,
        webSearch: !!formData.webSearch,
        uploadDuration: uploadDur
      }
    }

    const data = await post(apiPath, body)
    const rid = data?.recordId ?? data?.data?.recordId ?? data?.data?.id ?? data?.id
    if (rid) {
      // 仅 router.push，由 route.query['record-id'] 的 watch（immediate）拉详情，避免与手动 load 重复请求
      const target = (modeTabToPath[modeVal] || '/home/seedance/v1-lite-text-to-video') + '?record-id=' + encodeURIComponent(rid)
      detailData.value = null
      result.value = null
      await router.push(target)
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
    a.download = `seedance-video-${Date.now()}.mp4`
    a.click()
  }
}

watch(mode, (m) => {
  if (m === 'v1-5-pro') {
    formData.aspectRatio = '1:1'
    formData.resolution = '720p'
    formData.durationInt = 8
    formData.fixedLens = false
    formData.generateAudio = false
  }
  if (m === 'seedance-2-fast' || m === 'seedance-2' || m === 'seedance-2-mini' || m === 'seedance-2-5') {
    formData.aspectRatio = '16:9'
    formData.resolution = '720p'
    formData.durationInt = 5
    formData.generateAudioV2 = true
    formData.webSearch = false
    referenceVideoUploadDurationSec.value = 0
  }
  if (m === 'seedance-2-6') {
    formData.aspectRatio = 'adaptive'
    formData.resolution = '720p'
    formData.durationInt = 5
    formData.generateAudioV2 = true
    formData.webSearch = false
    formData.omniReferenceTaskType = 'auto'
    formData.outputFormat = 'mp4'
    formData.returnLastFrame = false
    referenceVideoUploadDurationSec.value = 0
  }
  const path = modeTabToPath[m]
  if (path && route.path !== path) router.replace(path)
})
</script>

<style scoped>
.seedance-tool {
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

/* 模式选择区域：统一 mode-tabs-wrap 样式，主色 #3b82f6 */
.mode-tabs-wrap {
  padding-bottom: 20px;
  border-bottom: 1px solid #e2e8f0;
  margin-bottom: 20px;
}
.mode-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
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
.mode-tab:hover {
  border-color: #3b82f6;
  color: #3b82f6;
}
.mode-tab.active {
  background: #3b82f6;
  color: #fff;
  border-color: #3b82f6;
}
.mode-tab i {
  font-size: 1em;
}
.mode-tab span {
  font-weight: 500;
}

.main-content { display: flex; flex: 1; min-height: 0; gap: 20px; }
.config-panel {
  width: 35%; background: #f8fafc; border-radius: 12px; padding: 20px; border: 1px solid #e2e8f0;
  display: flex; flex-direction: column; min-height: 0;
}
.config-header { margin-bottom: 20px; padding-bottom: 12px; border-bottom: 1px solid #e2e8f0; }
.config-header h4 { margin: 0; font-size: 18px; font-weight: 600; color: var(--flux-foreground); }
.config-fieldset { border: none; margin: 0; padding: 0; }
.config-form { display: flex; flex-direction: column; gap: 16px; flex: 1; overflow-y: auto; }

/* 服务暂停醒目提示（参照 SoraTool 暗红告警样式） */
.seedance-suspended-notice {
  display: flex;
  gap: 14px;
  align-items: flex-start;
  padding: 16px 18px;
  margin-bottom: 20px;
  border: 2px solid #dc2626;
  border-left: 6px solid #dc2626;
  border-radius: 12px;
  background: linear-gradient(135deg, #fef2f2 0%, #fff7ed 100%);
  box-shadow: 0 4px 14px rgba(220, 38, 38, 0.14);
}
.seedance-suspended-icon {
  flex: 0 0 auto;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: #dc2626;
  color: #fff;
  font-size: 20px;
}
.seedance-suspended-body { flex: 1; min-width: 0; }
.seedance-suspended-title { margin: 0 0 8px; font-size: 16px; font-weight: 700; color: #b91c1c; letter-spacing: .3px; }
.seedance-suspended-text { margin: 0 0 6px; font-size: 13.5px; line-height: 1.6; color: #7f1d1d; }
.seedance-suspended-text strong { color: #b91c1c; }
.seedance-suspended-foot { margin: 0; font-size: 12.5px; line-height: 1.5; color: #9a3412; }
.seedance-suspended-notice + .config-form .config-fieldset { opacity: .6; }

.form-group { display: flex; flex-direction: column; gap: 6px; margin-bottom: 24px; }
.form-group:last-of-type { margin-bottom: 0; }
.form-label { font-size: 14px; font-weight: 500; color: var(--flux-muted); }
.required { color: #ef4444; }
.form-input { padding: 10px 12px; border: 1px solid #d1d5db; border-radius: 8px; font-size: 14px; }
.form-input:focus { outline: none; border-color: #3b82f6; }
.form-hint { font-size: 12px; color: #6b7280; line-height: 1.4; }
.char-count { font-size: 12px; color: #6b7280; text-align: right; }
.select-with-arrow { position: relative; }
.select-with-arrow .form-input { width: 100%; appearance: none; padding-right: 32px; }
.select-arrow-icon { position: absolute; right: 10px; top: 50%; transform: translateY(-50%); pointer-events: none; color: #6b7280; }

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
.tab-option:hover {
  background: rgba(59, 130, 246, 0.05);
  border-color: #3b82f6;
  color: #3b82f6;
}
.tab-option.active {
  border-color: #3b82f6;
  background: #3b82f6;
  color: white;
}

.checkbox-label { display: flex; align-items: center; gap: 8px; cursor: pointer; font-size: 14px; color: var(--flux-muted); }
.checkbox-label input[type="checkbox"] { width: 16px; height: 16px; accent-color: #3b82f6; }

.form-actions { margin-top: 24px; padding-bottom: 20px; }
.price-tag { font-size: 15px; opacity: 0.8; margin-left: 4px; }
.btn-primary {
  width: 100%; padding: 16px; background: linear-gradient(135deg, #3b82f6, #1d4ed8); color: #fff; border: none;
  border-radius: 12px; font-size: 16px; font-weight: 600; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 8px;
}
.btn-primary:hover:not(:disabled) { transform: translateY(-2px); box-shadow: 0 8px 25px rgba(59,130,246,0.3); }
.btn-primary:disabled { opacity: 0.6; cursor: not-allowed; transform: none; }

.result-panel {
  width: 65%; background: #fff; border-radius: 12px; padding: 0; border: 1px solid #e2e8f0; min-height: 400px; display: flex; flex-direction: column; min-height: 0;
}
.video-header {
  padding: 16px 20px;
  border-bottom: 1px solid #e2e8f0;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-shrink: 0;
}
.video-header h4 {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  color: var(--flux-foreground);
}
.video-header .video-actions {
  display: flex;
  gap: 8px;
}
.btn-secondary {
  background: #f3f4f6;
  color: var(--flux-muted);
  border: 1px solid #d1d5db;
  padding: 8px 14px;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.btn-secondary:hover {
  background: #e5e7eb;
}
.tutorial-showcase {
  margin: 16px 20px;
  padding: 14px 16px;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  flex-shrink: 0;
}
.tutorial-showcase-title {
  margin: 0 0 10px 0;
  font-size: 14px;
  font-weight: 600;
  color: #334155;
}
.tutorial-showcase-links {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.tutorial-showcase-links .tutorial-link {
  font-size: 13px;
  color: #3b82f6;
  text-decoration: none;
  word-break: break-word;
}
.tutorial-showcase-links .tutorial-link:hover {
  text-decoration: underline;
}
.video-container {
  flex: 1;
  padding: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 280px;
  box-sizing: border-box;
}
.empty-state { display: flex; flex-direction: column; align-items: center; justify-content: center; flex: 1; text-align: center; color: #6b7280; gap: 16px; width: 100%; }
.empty-state h4 { margin: 0; font-size: 18px; color: var(--flux-foreground); }
.video-result { display: flex; flex-direction: column; gap: 16px; }
.video-player { background: #000; border-radius: 8px; overflow: hidden; }
.video-element { width: 100%; height: auto; display: block; }
.video-placeholder { display: flex; flex-direction: column; align-items: center; justify-content: center; height: 200px; color: #6b7280; }
.video-actions { display: flex; gap: 8px; }
.action-btn { background: var(--flux-card); color: var(--flux-muted); border: 1px solid var(--flux-border); padding: 8px 12px; border-radius: 6px; font-size: 12px; cursor: pointer; display: flex; align-items: center; gap: 4px; }
.action-btn:hover { background: #e5e7eb; }
.seedance-file-input { position: absolute; width: 0; height: 0; opacity: 0; pointer-events: none; }
.duration-range { width: 100%; accent-color: #3b82f6; }
.seedance-upload-box {
  border: 2px dashed #d1d5db;
  border-radius: 10px;
  padding: 14px;
  cursor: pointer;
  background: #fff;
  transition: all 0.2s ease;
}
.seedance-upload-box:hover {
  border-color: #3b82f6;
  background: #f8fbff;
}
.seedance-upload-placeholder,
.seedance-upload-selected {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  color: #64748b;
  font-size: 13px;
}
.seedance-upload-selected {
  color: #2563eb;
}

/* Seedance 2 / 2 Fast：参考视频/音频上传后内联预览播放 */
.seedance-ref-media-preview {
  margin-top: 12px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.seedance-ref-media-item {
  width: 100%;
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid #e2e8f0;
  background: #0f172a;
}
.seedance-ref-preview-video {
  width: 100%;
  max-height: 220px;
  display: block;
}
.seedance-ref-audio-preview .seedance-ref-media-item {
  background: #f8fafc;
  padding: 8px 10px;
}
.seedance-ref-preview-audio {
  width: 100%;
  min-height: 40px;
}

.detail-loading-state, .detail-failure-state {
  display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 16px; padding: 40px; text-align: center;
}
.detail-spinner { font-size: 48px; color: #3b82f6; }
.detail-loading-state p, .detail-failure-state p { margin: 0; font-size: 16px; color: #64748b; }
.detail-failure-state .failure-icon { font-size: 56px; color: #ef4444; }

.detail-input-urls {
  margin-top: 10px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.detail-input-urls-links {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}
.detail-input-url-link {
  font-size: 13px;
  color: #3b82f6;
  text-decoration: none;
}
.detail-input-url-link:hover {
  text-decoration: underline;
}

@media (max-width: 1024px) {
  .main-content { flex-direction: column; }
  .config-panel, .result-panel { width: 100%; }
}
@media (max-width: 768px) {
  .mode-tabs {
    gap: 6px;
  }
  .mode-tab {
    padding: 8px 12px;
    font-size: 13px;
  }
}
</style>
