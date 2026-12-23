<template>
  <div class="kling-tool">
    <div class="tool-header">
      <div class="tool-avatar">
        <img src="/tools-logo/Kling.png" alt="Kling" />
      </div>
      <div class="tool-details">
        <h3>Kling</h3>
        <p class="tool-description">Kling on FuseAITools—video generation across v2.5 Turbo, 2.6, and 3.0 tiers, a separate AI Avatar line for audio-driven talking heads, and <strong>4.0 Image</strong> for text-to-image / image-to-image up to 8k with series mode.</p>
      </div>
    </div>

    <div class="mode-tabs-wrap">
      <div class="mode-tabs">
        <div
          v-for="m in visibleModeList"
          :key="m.id"
          class="mode-tab"
          :class="tabClass(m.id)"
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

            <!-- Prompt: most modes -->
            <div class="form-group" v-if="showPrompt">
              <label class="form-label">Prompt <span class="required">*</span></label>
              <textarea
                v-model="formData.prompt"
                class="form-input"
                :rows="modeAvatar ? 3 : 4"
                :placeholder="promptPlaceholder"
                :maxlength="promptMaxLength"
              ></textarea>
              <div class="char-count" v-if="formData.prompt">{{ formData.prompt.length }}/{{ promptMaxLength }}</div>
            </div>

            <!-- v2-5-turbo-image-to-video-pro: image_url, tail_image_url -->
            <div class="form-group" v-if="mode === 'v2-5-turbo-image-to-video-pro'">
              <label class="form-label">Image URL <span class="required">*</span></label>
              <UploadImage :readonly="isDetailView" ref="imageUploadRef" input-id="kling-i2v-pro-img" label="" upload-text="Click to upload image" upload-hint="JPEG, PNG, WebP; max 10MB" :max-files="1" :max-file-size="10*1024*1024" accept="image/jpeg,image/png,image/webp" :multiple="false" @update:files="handleSingleImage" />
              <span v-if="isUploadingImage" class="form-hint">Uploading...</span>
            </div>
            <div class="form-group" v-if="mode === 'v2-5-turbo-image-to-video-pro'">
              <label class="form-label">Tail frame image (optional)</label>
              <UploadImage :readonly="isDetailView" ref="tailImageUploadRef" input-id="kling-i2v-pro-tail" label="" upload-text="Click to upload tail frame" upload-hint="Optional; JPEG, PNG, WebP; max 10MB" :max-files="1" :max-file-size="10*1024*1024" accept="image/jpeg,image/png,image/webp" :multiple="false" @update:files="handleTailImage" />
              <span v-if="isUploadingTail" class="form-hint">Uploading...</span>
            </div>

            <!-- v2-5-turbo: duration, negative_prompt, cfg_scale -->
            <template v-if="mode === 'v2-5-turbo-image-to-video-pro' || mode === 'v2-5-turbo-text-to-video-pro'">
              <div class="form-group">
                <label class="form-label">Duration</label>
                <div class="tab-group">
                  <button type="button" class="tab-option" :class="duration5Class()" @click="formData.duration = '5'">5s</button>
                  <button type="button" class="tab-option" :class="duration10Class()" @click="formData.duration = '10'">10s</button>
                </div>
              </div>
              <div class="form-group" v-if="mode === 'v2-5-turbo-text-to-video-pro'">
                <label class="form-label">Aspect ratio</label>
                <div class="tab-group">
                  <button type="button" class="tab-option" :class="aspectRatio16_9Class" @click="setAspectRatio(ASPECT_16_9)">16:9</button>
                  <button type="button" class="tab-option" :class="aspectRatio9_16Class" @click="setAspectRatio(ASPECT_9_16)">9:16</button>
                  <button type="button" class="tab-option" :class="aspectRatio1_1Class" @click="setAspectRatio(ASPECT_1_1)">1:1</button>
                </div>
              </div>
              <div class="form-group">
                <label class="form-label">Negative prompt (optional)</label>
                <textarea v-model="formData.negative_prompt" class="form-input" rows="2" :maxlength="mode === 'v2-5-turbo-image-to-video-pro' ? 2496 : 2500" placeholder="Elements to avoid"></textarea>
              </div>
              <div class="form-group">
                <label class="form-label">CFG scale (0-1)</label>
                <input v-model.number="formData.cfg_scale" type="number" min="0" max="1" step="0.1" class="form-input" />
              </div>
            </template>

            <!-- 2.6-text-to-video: sound, aspect_ratio, duration -->
            <template v-if="mode === 'v2-6-text-to-video'">
              <div class="form-group">
                <label class="form-label">Sound</label>
                <div class="tab-group">
                  <button type="button" class="tab-option" :class="soundOffClass()" @click="formData.sound = false">Off</button>
                  <button type="button" class="tab-option" :class="soundOnClass()" @click="formData.sound = true">On</button>
                </div>
              </div>
              <div class="form-group">
                <label class="form-label">Aspect ratio</label>
                <div class="tab-group">
                  <button type="button" class="tab-option" :class="aspectRatio1_1Class" @click="setAspectRatio(ASPECT_1_1)">1:1</button>
                  <button type="button" class="tab-option" :class="aspectRatio16_9Class" @click="setAspectRatio(ASPECT_16_9)">16:9</button>
                  <button type="button" class="tab-option" :class="aspectRatio9_16Class" @click="setAspectRatio(ASPECT_9_16)">9:16</button>
                </div>
              </div>
              <div class="form-group">
                <label class="form-label">Duration</label>
                <div class="tab-group">
                  <button type="button" class="tab-option" :class="duration5Class()" @click="formData.duration = '5'">5s</button>
                  <button type="button" class="tab-option" :class="duration10Class()" @click="formData.duration = '10'">10s</button>
                </div>
              </div>
            </template>

            <!-- 2.6-image-to-video: image_urls (array), sound, duration -->
            <template v-if="mode === 'v2-6-image-to-video'">
              <div class="form-group">
                <label class="form-label">Image URLs <span class="required">*</span></label>
                <UploadImage :readonly="isDetailView" ref="i2v26ImageRef" input-id="kling-26-i2v" label="" upload-text="Click to upload image" upload-hint="JPEG, PNG, WebP; max 10MB" :max-files="1" :max-file-size="10*1024*1024" accept="image/jpeg,image/png,image/webp" :multiple="false" @update:files="handleImageUrlsSingle" />
                <span v-if="isUploadingImage" class="form-hint">Uploading...</span>
              </div>
              <div class="form-group">
                <label class="form-label">Sound</label>
                <div class="tab-group">
                  <button type="button" class="tab-option" :class="soundOffClass()" @click="formData.sound = false">Off</button>
                  <button type="button" class="tab-option" :class="soundOnClass()" @click="formData.sound = true">On</button>
                </div>
              </div>
              <div class="form-group">
                <label class="form-label">Duration</label>
                <div class="tab-group">
                  <button type="button" class="tab-option" :class="duration5Class()" @click="formData.duration = '5'">5s</button>
                  <button type="button" class="tab-option" :class="duration10Class()" @click="formData.duration = '10'">10s</button>
                </div>
              </div>
            </template>

            <!-- V3 Turbo text/image to video: image (image only), aspect (text only), resolution, duration slider 3-15 -->
            <template v-if="mode === 'v3-turbo-text-to-video' || mode === 'v3-turbo-image-to-video'">
              <div class="form-group" v-if="mode === 'v3-turbo-image-to-video'">
                <label class="form-label">Image <span class="required">*</span></label>
                <UploadImage :readonly="isDetailView" ref="v3tboImageRef" input-id="kling-v3tbo-i2v" label="" upload-text="Click to upload image" upload-hint="JPEG, PNG; max 10MB" :max-files="1" :max-file-size="10*1024*1024" accept="image/jpeg,image/png" :multiple="false" @update:files="handleV3tboImage" />
                <span v-if="isUploadingV3tboImage" class="form-hint">Uploading...</span>
              </div>
              <div class="form-group" v-if="mode === 'v3-turbo-text-to-video'">
                <label class="form-label">Aspect ratio</label>
                <div class="tab-group">
                  <button type="button" class="tab-option" :class="aspectRatio1_1Class" @click="setAspectRatio(ASPECT_1_1)">1:1</button>
                  <button type="button" class="tab-option" :class="aspectRatio16_9Class" @click="setAspectRatio(ASPECT_16_9)">16:9</button>
                  <button type="button" class="tab-option" :class="aspectRatio9_16Class" @click="setAspectRatio(ASPECT_9_16)">9:16</button>
                </div>
              </div>
              <div class="form-group">
                <label class="form-label">Resolution</label>
                <div class="tab-group">
                  <button type="button" class="tab-option" :class="v3tboRes720Class()" @click="formData.v3tbo_resolution = '720p'">720p</button>
                  <button type="button" class="tab-option" :class="v3tboRes1080Class()" @click="formData.v3tbo_resolution = '1080p'">1080p</button>
                </div>
              </div>
              <div class="form-group">
                <label class="form-label">Duration: {{ formData.v3tbo_duration }}s</label>
                <input v-model="formData.v3tbo_duration" type="range" min="3" max="15" step="1" class="duration-range" />
                <span class="form-hint">3–15 seconds, billed per second at the selected resolution.</span>
              </div>
            </template>

            <!-- motion-control: input_urls (image), video_urls, character_orientation, mode -->
            <template v-if="mode === 'v2-6-motion-control' || mode === 'v3-0-motion-control'">
              <div class="form-group">
                <label class="form-label">Reference image <span class="required">*</span></label>
                <UploadImage :readonly="isDetailView" ref="motionImageRef" input-id="kling-motion-img" label="" upload-text="Click to upload reference image" upload-hint="JPG/PNG, max 10MB, min 300px" :max-files="1" :max-file-size="10*1024*1024" accept="image/jpeg,image/png,image/jpg" :multiple="false" @update:files="handleMotionImage" />
                <span v-if="isUploadingMotionImage" class="form-hint">Uploading...</span>
              </div>
              <div class="form-group">
                <label class="form-label">Reference video <span class="required">*</span></label>
                <div class="kling-video-upload">
                  <div class="kling-video-trigger" :class="{ 'has-video': formData.video_urls.length }">
                    <input
                      ref="motionVideoInput"
                      type="file"
                      accept="video/mp4,video/quicktime,video/x-matroska"
                      class="kling-video-file-input"
                      @change="handleMotionVideo"
                    />
                    <div class="kling-video-trigger-inner" @click="motionVideoInput && motionVideoInput.click()">
                      <i class="fas fa-cloud-upload-alt"></i>
                      <span>Click to upload video</span>
                      <small>Supports MP4/MOV/MKV, max 100MB</small>
                    </div>
                  </div>
                  <div v-if="isUploadingMotionVideo" class="kling-video-uploading">
                    <i class="fas fa-spinner fa-spin"></i> Uploading video...
                  </div>
                  <div v-if="formData.video_urls.length && !isUploadingMotionVideo" class="kling-video-display">
                    <div class="kling-video-preview-wrap">
                      <video :src="formData.video_urls[0]" class="kling-video-preview" controls preload="metadata"></video>
                    </div>
                  </div>
                </div>
              </div>
              <div class="form-group">
                <label class="form-label">Character orientation</label>
                <div class="tab-group">
                  <button type="button" class="tab-option" :class="orientationImageClass()" @click="formData.character_orientation = 'image'">Image</button>
                  <button type="button" class="tab-option" :class="orientationVideoClass()" @click="formData.character_orientation = 'video'">Video</button>
                </div>
              </div>
              <div class="form-group">
                <label class="form-label">{{ mode === 'v3-0-motion-control' ? 'Quality mode' : 'Resolution' }}</label>
                <div class="tab-group">
                  <template v-if="mode === 'v3-0-motion-control'">
                    <button type="button" class="tab-option" :class="{ active: formData.mode === 'std' }" @click="formData.mode = 'std'">std</button>
                    <button type="button" class="tab-option" :class="{ active: formData.mode === 'pro' }" @click="formData.mode = 'pro'">pro</button>
                  </template>
                  <template v-else>
                    <button type="button" class="tab-option" :class="mode720Class()" @click="formData.mode = '720p'">720p</button>
                    <button type="button" class="tab-option" :class="mode1080Class()" @click="formData.mode = '1080p'">1080p</button>
                  </template>
                </div>
                <p v-if="mode === 'v3-0-motion-control'" class="form-hint">std: standard 720p, pro: professional 1080p.</p>
              </div>
              <div class="form-group" v-if="mode === 'v3-0-motion-control'">
                <label class="form-label">Background source</label>
                <div class="tab-group">
                  <button type="button" class="tab-option" :class="{ active: formData.background_source === 'input_video' }" @click="formData.background_source = 'input_video'">video</button>
                  <button type="button" class="tab-option" :class="{ active: formData.background_source === 'input_image' }" @click="formData.background_source = 'input_image'">image</button>
                </div>
              </div>
            </template>

            <!-- ai-avatar-standard / ai-avatar-pro: image_url, audio_url, prompt -->
            <template v-if="modeAvatar">
              <div class="form-group">
                <label class="form-label">Avatar image <span class="required">*</span></label>
                <UploadImage :readonly="isDetailView" ref="avatarImageRef" input-id="kling-avatar-img" label="" upload-text="Click to upload avatar image" upload-hint="JPEG, PNG, WebP; max 10MB" :max-files="1" :max-file-size="10*1024*1024" accept="image/jpeg,image/png,image/webp" :multiple="false" @update:files="handleAvatarImage" />
                <span v-if="isUploadingAvatarImage" class="form-hint">Uploading...</span>
              </div>
              <div class="form-group">
                <label class="form-label">Audio URL <span class="required">*</span></label>
                <input ref="avatarAudioInput" type="file" accept="audio/mpeg,audio/wav,audio/x-wav,audio/aac,audio/mp4,audio/ogg" class="file-input-hidden" @change="handleAvatarAudio" />
                <div class="upload-area" @click="avatarAudioInput && avatarAudioInput.click()">
                  <span v-if="isUploadingAvatarAudio">Uploading...</span>
                  <span v-else-if="formData.audio_url">Audio uploaded</span>
                  <span v-else>Click to upload audio (MP3/WAV/AAC/OGG, max 10MB)</span>
                </div>
              </div>
            </template>

            <!-- 3.0-video: mode, image_urls (start/end), prompt or multi_prompt, duration, multi_shots, sound, aspect_ratio, kling_elements -->
            <div v-if="mode === 'v3-0-video'">
              <div class="form-group">
                <label class="form-label">Generation mode</label>
                <div class="tab-group">
                  <button type="button" class="tab-option" :class="klingModeStdClass()" @click="formData.kling_mode = 'std'">std</button>
                  <button type="button" class="tab-option" :class="klingModeProClass()" @click="formData.kling_mode = 'pro'">pro</button>
                  <button type="button" class="tab-option" :class="klingMode4kClass()" @click="formData.kling_mode = '4k'">4k</button>
                </div>
                <p class="form-hint">std: standard quality. pro: professional quality. 4k: ultra-high-definition 4K output. Higher tiers cost more per second.</p>
              </div>
              <div class="form-group">
                <label class="form-label">Multi-shot</label>
                <div class="tab-group">
                  <button type="button" class="tab-option" :class="v3MultiShotsOffClass" @click="setV3MultiShotsOff">Single shot</button>
                  <button type="button" class="tab-option" :class="v3MultiShotsOnClass" @click="setV3MultiShotsOn">Multi-shot</button>
                </div>
                <p class="form-hint">Single: one prompt, 3-15s. Multi-shot: up to 5 shots, each 1-12s, total 3-15s; sound must be On.</p>
              </div>
              <div class="form-group">
                <label class="form-label">Start frame image (optional)</label>
                <UploadImage :readonly="isDetailView" ref="kling30ImageRef" input-id="kling-30-img" label="" upload-text="Click to upload image" upload-hint="PNG, JPG, JPEG" :max-files="1" :max-file-size="10*1024*1024" accept="image/png,image/jpeg,image/jpg" :multiple="false" @update:files="handleKling30Image" />
                <span v-if="isUploadingKling30Image" class="form-hint">Uploading...</span>
              </div>
              <div v-if="!formData.v3_multi_shots" class="form-group">
                <label class="form-label">End frame image (optional, single shot)</label>
                <UploadImage :readonly="isDetailView" ref="kling30EndImageRef" input-id="kling-30-end-img" label="" upload-text="Click to upload end frame" upload-hint="PNG, JPG, JPEG" :max-files="1" :max-file-size="10*1024*1024" accept="image/png,image/jpeg,image/jpg" :multiple="false" @update:files="handleKling30EndImage" />
                <span v-if="isUploadingKling30EndImage" class="form-hint">Uploading...</span>
              </div>
              <div class="form-group">
                <label class="form-label">Shots + Element</label>
                <p class="form-hint">Add groups. Each: prompt + duration + optional element. Total duration 3-15s.</p>
                <div class="shots-list">
                  <div class="shot-card" v-for="(shot, idx) in formData.v3_multi_prompt" :key="idx">
                    <div class="shot-title">Shot {{ idx + 1 }}</div>
                    <textarea
                      class="shot-text"
                      v-model="shot.prompt"
                      rows="3"
                      :placeholder="'Describe this shot...'"
                      maxlength="500"
                    ></textarea>
                    <div class="shot-footer">
                      <div class="duration-input">
                        <select v-model.number="shot.duration" class="duration-field duration-select">
                          <option v-for="d in v3DurationOptions" :key="d" :value="d">{{ d }}</option>
                        </select>
                        <span class="duration-s">s</span>
                      </div>
                      <button v-if="formData.v3_multi_shots && formData.v3_multi_prompt.length > 1" type="button" class="shot-delete" @click="removeV3Shot(idx)" title="Delete shot">
                        <i class="fas fa-trash"></i>
                      </button>
                    </div>
                    <div v-if="shot.element" class="v3-shot-element">
                      <div class="shot-element-label">Element for this shot</div>
                      <input v-model="shot.element.name" type="text" class="form-input" placeholder="Element name (e.g. element_dog)" />
                      <textarea v-model="shot.element.description" class="shot-text shot-text-desc" rows="2" placeholder="Description (required)"></textarea>
                      <UploadImage :readonly="isDetailView"
                        :ref="(el) => setKlingShotElementRef(idx, el)"
                        :input-id="'kling-shot-el-' + idx"
                        label=""
                        upload-text="2-50 images"
                        upload-hint="JPG/PNG, 2-50 images"
                        :max-files="50"
                        :max-file-size="10*1024*1024"
                        accept="image/jpeg,image/jpg,image/png"
                        :multiple="true"
                        @update:files="(files) => handleKlingShotElementImages(idx, files)"
                      />
                      <button type="button" class="btn-secondary" @click="removeShotElement(idx)">Remove element</button>
                    </div>
                    <button v-else type="button" class="btn-secondary add-element-btn" @click="addShotElement(idx)">+ Add element for this shot</button>
                  </div>
                </div>
                <button v-if="formData.v3_multi_shots && formData.v3_multi_prompt.length < 5" type="button" class="add-shot" @click="addV3Shot">
                  <i class="fas fa-plus"></i> Add shot
                </button>
                <p v-if="formData.v3_multi_shots" class="form-hint">Total: {{ v3MultiShotTotalDuration }}s (must be 3-15s).</p>
              </div>
              <div v-if="!formData.v3_multi_shots">
                <div class="form-group">
                  <label class="form-label">Aspect ratio</label>
                  <div class="tab-group">
                    <button type="button" class="tab-option" :class="v3AspectRatio1_1Class" @click="setV3AspectRatio(V3_RATIO_1_1)">1:1</button>
                    <button type="button" class="tab-option" :class="v3AspectRatio16_9Class" @click="setV3AspectRatio(V3_RATIO_16_9)">16:9</button>
                    <button type="button" class="tab-option" :class="v3AspectRatio9_16Class" @click="setV3AspectRatio(V3_RATIO_9_16)">9:16</button>
                  </div>
                </div>
                <div class="form-group">
                  <label class="form-label">Sound</label>
                  <div class="tab-group">
                    <button type="button" class="tab-option" :class="v3SoundOffClass" @click="setV3SoundOff">Off</button>
                    <button type="button" class="tab-option" :class="v3SoundOnClass" @click="setV3SoundOn">On</button>
                  </div>
                </div>
              </div>
            </div>

            <!-- 3.0 Omni text/image/reference to video -->
            <div v-if="isOmniMode">
              <div class="form-group" v-if="mode === '3-0-omni-image-to-video'">
                <label class="form-label">First frame image <span class="required">*</span></label>
                <UploadImage :readonly="isDetailView" ref="omniImageRef" input-id="kling-omni-i2v" label="" upload-text="Click to upload image" upload-hint="JPG/JPEG/PNG, max 50MB, min 300px" :max-files="1" :max-file-size="50*1024*1024" accept="image/jpeg,image/jpg,image/png" :multiple="false" @update:files="handleOmniImage" />
                <span v-if="isUploadingOmniImage" class="form-hint">Uploading...</span>
              </div>
              <div class="form-group" v-if="mode === '3-0-omni-reference-to-video'">
                <label class="form-label">Reference images (optional)</label>
                <UploadImage :readonly="isDetailView" ref="omniRefImageRef" input-id="kling-omni-r2v-img" label="" upload-text="Click to upload images" upload-hint="Up to 7 images" :max-files="7" :max-file-size="10*1024*1024" accept="image/jpeg,image/jpg,image/png" :multiple="true" @update:files="handleOmniRefImages" />
                <span v-if="isUploadingOmniRefImage" class="form-hint">Uploading...</span>
              </div>
              <div class="form-group" v-if="mode === '3-0-omni-reference-to-video'">
                <label class="form-label">Reference videos (optional)</label>
                <div class="kling-video-upload">
                  <div class="kling-video-trigger" :class="{ 'has-video': formData.omni_ref_video_urls.length }">
                    <input ref="omniRefVideoInput" type="file" accept="video/mp4,video/quicktime,video/x-matroska" class="kling-video-file-input" @change="handleOmniRefVideo" />
                    <div class="kling-video-trigger-inner" @click="omniRefVideoInput && omniRefVideoInput.click()">
                      <i class="fas fa-cloud-upload-alt"></i>
                      <span>Click to upload videos</span>
                      <small>Up to 3 character videos (MP4/MOV/MKV)</small>
                    </div>
                  </div>
                  <div v-if="isUploadingOmniRefVideo" class="kling-video-uploading"><i class="fas fa-spinner fa-spin"></i> Uploading video...</div>
                  <div v-if="formData.omni_ref_video_urls.length && !isUploadingOmniRefVideo" class="kling-video-display">
                    <div v-for="(u, i) in formData.omni_ref_video_urls" :key="'omni-rv-' + i" class="kling-video-preview-wrap">
                      <video :src="u" class="kling-video-preview" controls preload="metadata"></video>
                    </div>
                  </div>
                </div>
              </div>
              <div class="form-group">
                <label class="form-label">Shot mode</label>
                <div class="tab-group">
                  <button type="button" class="tab-option" :class="omniShotClass('single')" @click="setOmniShotMode('single')">Single</button>
                  <button type="button" class="tab-option" :class="omniShotClass('smart')" @click="setOmniShotMode('smart')">Smart</button>
                  <button type="button" class="tab-option" :class="omniShotClass('custom')" @click="setOmniShotMode('custom')">Custom</button>
                </div>
                <p class="form-hint">Single: one prompt. Smart: auto shot-splitting. Custom: define 1–6 shots (each 1–12s, total ≤15s).</p>
              </div>
              <div class="form-group" v-if="formData.omni_shot_mode === 'custom'">
                <label class="form-label">Shots</label>
                <div class="shots-list">
                  <div class="shot-card" v-for="(shot, idx) in formData.omni_multi_prompt" :key="'omni-shot-' + idx">
                    <div class="shot-title">Shot {{ idx + 1 }}</div>
                    <textarea class="shot-text" v-model="shot.prompt" rows="3" placeholder="Describe this shot..." maxlength="3072"></textarea>
                    <div class="shot-footer">
                      <div class="duration-input">
                        <select v-model.number="shot.duration" class="duration-field duration-select">
                          <option v-for="d in 12" :key="d" :value="d">{{ d }}</option>
                        </select>
                        <span class="duration-s">s</span>
                      </div>
                      <button v-if="formData.omni_multi_prompt.length > 1" type="button" class="shot-delete" @click="removeOmniShot(idx)" title="Delete shot"><i class="fas fa-trash"></i></button>
                    </div>
                  </div>
                </div>
                <button v-if="formData.omni_multi_prompt.length < 6" type="button" class="add-shot" @click="addOmniShot"><i class="fas fa-plus"></i> Add shot</button>
                <p class="form-hint">Total: {{ omniShotTotalDuration }}s (must be 3–15s).</p>
              </div>
              <div class="form-group">
                <label class="form-label">Subject elements (optional)</label>
                <p class="form-hint">Reusable subjects referenced as @name in prompts.</p>
                <div class="shots-list">
                  <div class="shot-card" v-for="(el, idx) in formData.omni_elements" :key="'omni-el-' + idx">
                    <div class="shot-title">Element {{ idx + 1 }}</div>
                    <input v-model="el.name" type="text" class="form-input" placeholder="Name (e.g. dog)" />
                    <textarea v-model="el.description" class="shot-text" rows="2" placeholder="Description"></textarea>
                    <UploadImage :readonly="isDetailView" :ref="(x) => setOmniElementRef(idx, x)" :input-id="'kling-omni-el-' + idx" label="" upload-text="Upload subject media" upload-hint="Images or video" :max-files="8" :max-file-size="10*1024*1024" accept="image/jpeg,image/jpg,image/png,video/mp4,video/quicktime" :multiple="true" @update:files="(files) => handleOmniElementImages(idx, files)" />
                    <button type="button" class="btn-secondary" @click="removeOmniElement(idx)">Remove element</button>
                  </div>
                </div>
                <button v-if="formData.omni_elements.length < 7" type="button" class="add-shot" @click="addOmniElement"><i class="fas fa-plus"></i> Add element</button>
              </div>
              <div class="form-group">
                <label class="form-label">Resolution</label>
                <div class="tab-group">
                  <button type="button" class="tab-option" :class="omniRes720Class()" @click="formData.omni_resolution = '720p'">720p</button>
                  <button type="button" class="tab-option" :class="omniRes1080Class()" @click="formData.omni_resolution = '1080p'">1080p</button>
                  <button type="button" class="tab-option" :class="omniRes4kClass()" @click="formData.omni_resolution = '4k'">4k</button>
                </div>
              </div>
              <div class="form-group" v-if="mode === '3-0-omni-text-to-video' || mode === '3-0-omni-reference-to-video' || (mode === '3-0-omni-image-to-video' && formData.omni_shot_mode === 'custom')">
                <label class="form-label">Aspect ratio</label>
                <div class="tab-group">
                  <button type="button" class="tab-option" :class="omniAspect169Class" @click="setOmniAspect('16:9')">16:9</button>
                  <button type="button" class="tab-option" :class="omniAspect916Class" @click="setOmniAspect('9:16')">9:16</button>
                  <button type="button" class="tab-option" :class="omniAspect11Class" @click="setOmniAspect('1:1')">1:1</button>
                </div>
                <p v-if="mode === '3-0-omni-reference-to-video'" class="form-hint">Aspect ratio applies only when no reference video is used.</p>
              </div>
              <div class="form-group" v-if="mode !== '3-0-omni-reference-to-video' || !formData.omni_ref_video_urls.length">
                <label class="form-label">Audio</label>
                <div class="tab-group">
                  <button type="button" class="tab-option" :class="omniAudioOffClass" @click="formData.omni_audio = false">Off</button>
                  <button type="button" class="tab-option" :class="omniAudioOnClass" @click="formData.omni_audio = true">On</button>
                </div>
                <p class="form-hint">Native audio raises the per-second rate (with_audio).</p>
              </div>
              <div class="form-group" v-if="formData.omni_shot_mode !== 'custom'">
                <label class="form-label">Duration: {{ formData.omni_duration }}s</label>
                <input v-model.number="formData.omni_duration" type="range" min="3" max="15" step="1" class="duration-range" />
                <span class="form-hint">3–15 seconds, billed per second at the selected resolution.</span>
              </div>
            </div>

            <!-- 3.0 Omni Transformation: source video (billed by real length) + optional reference images + resolution + element -->
            <div v-if="isOmniTransformMode">
              <div class="form-group">
                <label class="form-label">Source video <span class="required">*</span></label>
                <div class="kling-video-upload">
                  <div class="kling-video-trigger" :class="{ 'has-video': formData.omni_trans_video_urls.length }">
                    <input ref="omniTransVideoInput" type="file" accept="video/mp4,video/quicktime" class="kling-video-file-input" @change="handleOmniTransformVideo" />
                    <div class="kling-video-trigger-inner" @click="omniTransVideoInput && omniTransVideoInput.click()">
                      <i class="fas fa-cloud-upload-alt"></i>
                      <span>Click to upload source video</span>
                      <small>MP4/MOV, max 200MB, 3–15.5s</small>
                    </div>
                  </div>
                  <div v-if="isUploadingOmniTransform" class="kling-video-uploading"><i class="fas fa-spinner fa-spin"></i> Uploading video...</div>
                  <div v-if="formData.omni_trans_video_urls.length && !isUploadingOmniTransform" class="kling-video-display">
                    <div class="kling-video-preview-wrap">
                      <video :src="formData.omni_trans_video_urls[0]" class="kling-video-preview" controls preload="metadata"></video>
                    </div>
                  </div>
                </div>
                <p class="form-hint">Billing uses the actual uploaded video length (rounded up); there is no duration selector. <span v-if="omniTransVideoDurationSec > 0">Detected: {{ omniTransBillSec }}s.</span><span v-else>Showing the 5s example price until a video is uploaded.</span></p>
              </div>
              <div class="form-group">
                <label class="form-label">Reference images (optional)</label>
                <UploadImage :readonly="isDetailView" ref="omniTransImageRef" input-id="kling-omni-trans-img" label="" upload-text="Click to upload images" upload-hint="Up to 4 images (JPG/JPEG/PNG)" :max-files="4" :max-file-size="50*1024*1024" accept="image/jpeg,image/jpg,image/png" :multiple="true" @update:files="handleOmniTransformImages" />
                <span v-if="isUploadingOmniTransImage" class="form-hint">Uploading...</span>
              </div>
              <div class="form-group">
                <label class="form-label">Resolution</label>
                <div class="tab-group">
                  <button type="button" class="tab-option" :class="omniRes720Class()" @click="formData.omni_resolution = '720p'">720p</button>
                  <button type="button" class="tab-option" :class="omniRes1080Class()" @click="formData.omni_resolution = '1080p'">1080p</button>
                  <button type="button" class="tab-option" :class="omniRes4kClass()" @click="formData.omni_resolution = '4k'">4k</button>
                </div>
              </div>
              <div class="form-group" v-if="formData.omni_trans_image_urls.length">
                <label class="form-label">Aspect ratio</label>
                <div class="tab-group">
                  <button type="button" class="tab-option" :class="omniAspect169Class" @click="setOmniAspect('16:9')">16:9</button>
                  <button type="button" class="tab-option" :class="omniAspect916Class" @click="setOmniAspect('9:16')">9:16</button>
                  <button type="button" class="tab-option" :class="omniAspect11Class" @click="setOmniAspect('1:1')">1:1</button>
                </div>
                <p class="form-hint">Aspect ratio is only configurable in the video+image variant; a video-only upload uses auto.</p>
              </div>
              <div class="form-group">
                <label class="form-label">Subject elements (optional)</label>
                <p class="form-hint">Reusable subjects referenced as @name in prompts.</p>
                <div class="shots-list">
                  <div class="shot-card" v-for="(el, idx) in formData.omni_elements" :key="'omni-trans-el-' + idx">
                    <div class="shot-title">Element {{ idx + 1 }}</div>
                    <input v-model="el.name" type="text" class="form-input" placeholder="Name (e.g. dog)" />
                    <textarea v-model="el.description" class="shot-text" rows="2" placeholder="Description"></textarea>
                    <UploadImage :readonly="isDetailView" :ref="(x) => setOmniElementRef(idx, x)" :input-id="'kling-omni-trans-el-' + idx" label="" upload-text="Upload subject media" upload-hint="Images or video" :max-files="8" :max-file-size="10*1024*1024" accept="image/jpeg,image/jpg,image/png,video/mp4,video/quicktime" :multiple="true" @update:files="(files) => handleOmniElementImages(idx, files)" />
                    <button type="button" class="btn-secondary" @click="removeOmniElement(idx)">Remove element</button>
                  </div>
                </div>
                <button v-if="formData.omni_elements.length < 7" type="button" class="add-shot" @click="addOmniElement"><i class="fas fa-plus"></i> Add element</button>
              </div>
            </div>

            <!-- 4.0 Flash keyframe / reference to video -->
            <div v-if="isFlashMode">
              <div class="form-group" v-if="mode === '4-0-flash-keyframe-to-video'">
                <label class="form-label">First frame image (optional)</label>
                <UploadImage :readonly="isDetailView" ref="flashFirstFrameRef" input-id="kling-flash-keyframe" label="" upload-text="Click to upload first frame" upload-hint="Referenced as @first_frame; JPEG/PNG/WebP; max 10MB" :max-files="1" :max-file-size="10*1024*1024" accept="image/jpeg,image/png,image/webp" :multiple="false" @update:files="handleFlashFirstFrame" />
                <span v-if="isUploadingFlashFirstFrame" class="form-hint">Uploading...</span>
                <p v-else class="form-hint">When a first frame is set, the output follows its aspect ratio.</p>
              </div>
              <div class="form-group" v-if="mode === '4-0-flash-reference-to-video'">
                <label class="form-label">Reference images (optional)</label>
                <UploadImage :readonly="isDetailView" ref="flashRefImageRef" input-id="kling-flash-r2v-img" label="" upload-text="Click to upload images" upload-hint="Up to 10 images; referenced as @image_1, @image_2, …" :max-files="10" :max-file-size="10*1024*1024" accept="image/jpeg,image/jpg,image/png" :multiple="true" @update:files="handleFlashRefImages" />
                <span v-if="isUploadingFlashRefImage" class="form-hint">Uploading...</span>
              </div>
              <div class="form-group" v-if="mode === '4-0-flash-reference-to-video'">
                <label class="form-label">Reference videos (optional)</label>
                <div class="kling-video-upload">
                  <div class="kling-video-trigger" :class="{ 'has-video': formData.flash_ref_video_urls.length }">
                    <input ref="flashRefVideoInput" type="file" accept="video/mp4,video/quicktime,video/x-matroska" class="kling-video-file-input" @change="handleFlashRefVideo" />
                    <div class="kling-video-trigger-inner" @click="flashRefVideoInput && flashRefVideoInput.click()">
                      <i class="fas fa-cloud-upload-alt"></i>
                      <span>Click to upload videos</span>
                      <small>Up to 5 videos (MP4/MOV/MKV); referenced as @video_1, @video_2, …</small>
                    </div>
                  </div>
                  <div v-if="isUploadingFlashRefVideo" class="kling-video-uploading"><i class="fas fa-spinner fa-spin"></i> Uploading video...</div>
                  <div v-if="formData.flash_ref_video_urls.length && !isUploadingFlashRefVideo" class="kling-video-display">
                    <div v-for="(u, i) in formData.flash_ref_video_urls" :key="'flash-rv-' + i" class="kling-video-preview-wrap">
                      <video :src="u" class="kling-video-preview" controls preload="metadata"></video>
                    </div>
                  </div>
                </div>
                <p class="form-hint">Uploading a reference video switches billing to the with_video rate.</p>
              </div>
              <div class="form-group" v-if="mode === '4-0-flash-reference-to-video' && formData.flash_ref_video_urls.length">
                <label class="form-label">Keep original sound</label>
                <div class="tab-group">
                  <button type="button" class="tab-option" :class="flashSoundOffClass()" @click="formData.flash_keep_original_sound = false">Off</button>
                  <button type="button" class="tab-option" :class="flashSoundOnClass()" @click="formData.flash_keep_original_sound = true">On</button>
                </div>
                <p class="form-hint">Preserve the reference videos' original audio (only applies when videos are uploaded).</p>
              </div>
              <div class="form-group" v-if="mode === '4-0-flash-reference-to-video'">
                <label class="form-label">Subject elements (optional)</label>
                <p class="form-hint">Reusable subjects referenced as @name in the prompt (up to 7, ≤3 video).</p>
                <div class="shots-list">
                  <div class="shot-card" v-for="(el, idx) in formData.flash_elements" :key="'flash-el-' + idx">
                    <div class="shot-title">Element {{ idx + 1 }}</div>
                    <input v-model="el.name" type="text" class="form-input" placeholder="Name (e.g. dog)" />
                    <textarea v-model="el.description" class="shot-text" rows="2" placeholder="Description"></textarea>
                    <UploadImage :readonly="isDetailView" :ref="(x) => setFlashElementRef(idx, x)" :input-id="'kling-flash-el-' + idx" label="" upload-text="Upload subject media" upload-hint="Images or video" :max-files="8" :max-file-size="10*1024*1024" accept="image/jpeg,image/jpg,image/png,video/mp4,video/quicktime" :multiple="true" @update:files="(files) => handleFlashElementImages(idx, files)" />
                    <button type="button" class="btn-secondary" @click="removeFlashElement(idx)">Remove element</button>
                  </div>
                </div>
                <button v-if="formData.flash_elements.length < 7" type="button" class="add-shot" @click="addFlashElement"><i class="fas fa-plus"></i> Add element</button>
              </div>
              <div class="form-group">
                <label class="form-label">Resolution</label>
                <div class="tab-group">
                  <button type="button" class="tab-option" :class="flashResClass('720p')" @click="setFlashRes('720p')">720p</button>
                  <button type="button" class="tab-option" :class="flashResClass('1080p')" @click="setFlashRes('1080p')">1080p</button>
                </div>
              </div>
              <div class="form-group" v-if="mode === '4-0-flash-reference-to-video' || !formData.flash_first_frame_url">
                <label class="form-label">Aspect ratio</label>
                <div class="tab-group">
                  <button v-if="mode === '4-0-flash-reference-to-video'" type="button" class="tab-option" :class="flashAspectClass('auto')" @click="setFlashAspect('auto')">Auto</button>
                  <button type="button" class="tab-option" :class="flashAspectClass('16:9')" @click="setFlashAspect('16:9')">16:9</button>
                  <button type="button" class="tab-option" :class="flashAspectClass('9:16')" @click="setFlashAspect('9:16')">9:16</button>
                  <button type="button" class="tab-option" :class="flashAspectClass('1:1')" @click="setFlashAspect('1:1')">1:1</button>
                  <button type="button" class="tab-option" :class="flashAspectClass('21:9')" @click="setFlashAspect('21:9')">21:9</button>
                </div>
                <p v-if="mode === '4-0-flash-keyframe-to-video'" class="form-hint">Applies only when no first frame image is set.</p>
              </div>
              <div class="form-group">
                <label class="form-label">Duration: {{ formData.flash_duration }}s</label>
                <input v-model.number="formData.flash_duration" type="range" min="3" max="20" step="1" class="duration-range" />
                <span class="form-hint">3–20 seconds, billed per second at the selected resolution.</span>
              </div>
            </div>

            <!-- Kling 4.0（正式版）keyframe / reference to video -->
            <div v-if="isKling40Mode">
              <div class="form-group" v-if="isK40Keyframe">
                <label class="form-label">First frame image (optional)</label>
                <UploadImage :readonly="isDetailView" ref="k40FirstFrameRef" input-id="kling-k40-first" label="" upload-text="Click to upload first frame" upload-hint="Referenced as @first_frame; JPEG/PNG/WebP; max 10MB" :max-files="1" :max-file-size="10*1024*1024" accept="image/jpeg,image/png,image/webp" :multiple="false" @update:files="handleK40FirstFrame" />
                <span v-if="isUploadingK40FirstFrame" class="form-hint">Uploading...</span>
                <p v-else class="form-hint">When a first frame is set, the output follows its aspect ratio.</p>
              </div>
              <div class="form-group" v-if="isK40Keyframe">
                <label class="form-label">Middle keyframes (optional)</label>
                <UploadImage :readonly="isDetailView" ref="k40KeyframeRef" input-id="kling-k40-keyframes" label="" upload-text="Click to upload keyframes" upload-hint="Up to 8 images in chronological order; referenced as @keyframe_1, @keyframe_2, …" :max-files="8" :max-file-size="10*1024*1024" accept="image/jpeg,image/png,image/webp" :multiple="true" @update:files="handleK40Keyframes" />
                <span v-if="isUploadingK40Keyframes" class="form-hint">Uploading...</span>
                <p v-else-if="formData.k40_keyframe_urls.length" class="form-hint">{{ formData.k40_keyframe_urls.length }} / 8 keyframes — the clip passes through them in order.</p>
              </div>
              <div class="form-group" v-if="isK40Keyframe">
                <label class="form-label">Last frame image (optional)</label>
                <UploadImage :readonly="isDetailView" ref="k40LastFrameRef" input-id="kling-k40-last" label="" upload-text="Click to upload last frame" upload-hint="Referenced as @last_frame; JPEG/PNG/WebP; max 10MB" :max-files="1" :max-file-size="10*1024*1024" accept="image/jpeg,image/png,image/webp" :multiple="false" @update:files="handleK40LastFrame" />
                <span v-if="isUploadingK40LastFrame" class="form-hint">Uploading...</span>
              </div>
              <div class="form-group" v-if="isK40Reference">
                <label class="form-label">Reference images (optional)</label>
                <UploadImage :readonly="isDetailView" ref="k40RefImageRef" input-id="kling-k40-r2v-img" label="" upload-text="Click to upload images" upload-hint="Up to 10 images; referenced as @image_1, @image_2, …" :max-files="10" :max-file-size="10*1024*1024" accept="image/jpeg,image/jpg,image/png" :multiple="true" @update:files="handleK40RefImages" />
                <span v-if="isUploadingK40RefImage" class="form-hint">Uploading...</span>
              </div>
              <div class="form-group" v-if="isK40Reference">
                <label class="form-label">Reference videos (optional)</label>
                <div class="kling-video-upload">
                  <div class="kling-video-trigger" :class="{ 'has-video': formData.k40_ref_video_urls.length }">
                    <input ref="k40RefVideoInput" type="file" accept="video/mp4,video/quicktime,video/x-matroska" class="kling-video-file-input" @change="handleK40RefVideo" />
                    <div class="kling-video-trigger-inner" @click="k40RefVideoInput && k40RefVideoInput.click()">
                      <i class="fas fa-cloud-upload-alt"></i>
                      <span>Click to upload videos</span>
                      <small>Up to 5 videos (MP4/MOV/MKV); referenced as @video_1, @video_2, …</small>
                    </div>
                  </div>
                  <div v-if="isUploadingK40RefVideo" class="kling-video-uploading"><i class="fas fa-spinner fa-spin"></i> Uploading video...</div>
                  <div v-if="formData.k40_ref_video_urls.length && !isUploadingK40RefVideo" class="kling-video-display">
                    <div v-for="(u, i) in formData.k40_ref_video_urls" :key="'k40-rv-' + i" class="kling-video-preview-wrap">
                      <video :src="u" class="kling-video-preview" controls preload="metadata"></video>
                    </div>
                  </div>
                </div>
                <p class="form-hint">Uploading a reference video switches billing to the with_video rate.</p>
              </div>
              <div class="form-group" v-if="isK40Reference && formData.k40_ref_video_urls.length">
                <label class="form-label">Keep original sound</label>
                <div class="tab-group">
                  <button type="button" class="tab-option" :class="k40SoundOffClass()" @click="formData.k40_keep_original_sound = false">Off</button>
                  <button type="button" class="tab-option" :class="k40SoundOnClass()" @click="formData.k40_keep_original_sound = true">On</button>
                </div>
                <p class="form-hint">Preserve the reference videos' original audio (only applies when videos are uploaded).</p>
              </div>
              <div class="form-group" v-if="isK40Reference">
                <label class="form-label">Subject elements (optional)</label>
                <p class="form-hint">Reusable subjects referenced as @name in the prompt (up to 7, ≤3 video). An optional voice audio can be bound to each subject.</p>
                <div class="shots-list">
                  <div class="shot-card" v-for="(el, idx) in formData.k40_elements" :key="'k40-el-' + idx">
                    <div class="shot-title">Element {{ idx + 1 }}</div>
                    <input v-model="el.name" type="text" class="form-input" placeholder="Name (e.g. dog)" />
                    <textarea v-model="el.description" class="shot-text" rows="2" placeholder="Description"></textarea>
                    <UploadImage :readonly="isDetailView" :ref="(x) => setK40ElementRef(idx, x)" :input-id="'kling-k40-el-' + idx" label="" upload-text="Upload subject media" upload-hint="Images or video" :max-files="8" :max-file-size="10*1024*1024" accept="image/jpeg,image/jpg,image/png,video/mp4,video/quicktime" :multiple="true" @update:files="(files) => handleK40ElementImages(idx, files)" />
                    <label class="btn-secondary k40-voice-btn">
                      <input type="file" accept="audio/mpeg,audio/wav,audio/x-wav,audio/aac,audio/mp4,audio/ogg" class="file-input-hidden" @change="handleK40ElementVoice($event, idx)" />
                      <i class="fas fa-microphone"></i> {{ el.voice_url ? 'Voice uploaded — replace' : 'Bind voice (optional)' }}
                    </label>
                    <button type="button" class="btn-secondary" @click="removeK40Element(idx)">Remove element</button>
                  </div>
                </div>
                <button v-if="formData.k40_elements.length < 7" type="button" class="add-shot" @click="addK40Element"><i class="fas fa-plus"></i> Add element</button>
              </div>
              <div class="form-group" v-if="isK40Reference">
                <label class="form-label">Voice references (optional)</label>
                <p class="form-hint">Standalone voice clips referenced as @name in the prompt (up to 3).</p>
                <div class="shots-list">
                  <div class="shot-card" v-for="(v, idx) in formData.k40_voices" :key="'k40-voice-' + idx">
                    <div class="shot-title">Voice {{ idx + 1 }}</div>
                    <input v-model="v.name" type="text" class="form-input" placeholder="Name (e.g. narrator)" />
                    <label class="btn-secondary k40-voice-btn">
                      <input type="file" accept="audio/mpeg,audio/wav,audio/x-wav,audio/aac,audio/mp4,audio/ogg" class="file-input-hidden" @change="handleK40VoiceAudio($event, idx)" />
                      <i class="fas fa-volume-up"></i> {{ v.audio_url ? 'Audio uploaded — replace' : 'Upload voice audio' }}
                    </label>
                    <audio v-if="v.audio_url" :src="v.audio_url" controls class="detail-ref-audio"></audio>
                    <button type="button" class="btn-secondary" @click="removeK40Voice(idx)">Remove voice</button>
                  </div>
                </div>
                <button v-if="formData.k40_voices.length < 3" type="button" class="add-shot" @click="addK40Voice"><i class="fas fa-plus"></i> Add voice</button>
              </div>
              <div class="form-group">
                <label class="form-label">Resolution</label>
                <div class="tab-group">
                  <button type="button" class="tab-option" :class="k40ResClass('720p')" @click="setK40Res('720p')">720p</button>
                  <button type="button" class="tab-option" :class="k40ResClass('1080p')" @click="setK40Res('1080p')">1080p</button>
                  <button type="button" class="tab-option" :class="k40ResClass('4k')" @click="setK40Res('4k')">4K</button>
                </div>
              </div>
              <div class="form-group">
                <label class="form-label">Dynamic range</label>
                <div class="tab-group">
                  <button type="button" class="tab-option" :class="k40DrClass('sdr')" @click="setK40Dr('sdr')">SDR</button>
                  <button type="button" class="tab-option" :class="k40DrClass('hdr')" @click="setK40Dr('hdr')">HDR</button>
                </div>
                <p class="form-hint">HDR is only available at 1080p or 4K; choosing 720p falls back to SDR.</p>
              </div>
              <div class="form-group" v-if="isK40Reference || !formData.k40_first_frame_url">
                <label class="form-label">Aspect ratio</label>
                <div class="tab-group">
                  <button v-if="isK40Reference" type="button" class="tab-option" :class="k40AspectClass('auto')" @click="setK40Aspect('auto')">Auto</button>
                  <button type="button" class="tab-option" :class="k40AspectClass('16:9')" @click="setK40Aspect('16:9')">16:9</button>
                  <button type="button" class="tab-option" :class="k40AspectClass('9:16')" @click="setK40Aspect('9:16')">9:16</button>
                  <button type="button" class="tab-option" :class="k40AspectClass('1:1')" @click="setK40Aspect('1:1')">1:1</button>
                  <button type="button" class="tab-option" :class="k40AspectClass('21:9')" @click="setK40Aspect('21:9')">21:9</button>
                  <button type="button" class="tab-option" :class="k40AspectClass('4:3')" @click="setK40Aspect('4:3')">4:3</button>
                  <button type="button" class="tab-option" :class="k40AspectClass('3:4')" @click="setK40Aspect('3:4')">3:4</button>
                </div>
                <p v-if="isK40Keyframe" class="form-hint">Applies only when no first frame image is set.</p>
                <p v-else class="form-hint">Auto keeps the dominant reference media's ratio; with no media the default is 16:9.</p>
              </div>
              <div class="form-group">
                <label class="form-label">Duration: {{ formData.k40_duration }}s</label>
                <input v-model.number="formData.k40_duration" type="range" min="3" max="30" step="1" class="duration-range" />
                <span class="form-hint">3–30 seconds, billed per second at the selected resolution.</span>
              </div>
            </div>

            <!-- Kling 4.0 Image（文生图 / 图生图 / 主体引用合一） -->
            <div v-if="isK40ImageMode">
              <div class="form-group">
                <label class="form-label">Reference images (optional)</label>
                <UploadImage :readonly="isDetailView" ref="k40ImgRefImageRef" input-id="kling-k40img-ref" label="" upload-text="Click to upload images" upload-hint="Up to 10 total with subjects; JPEG/PNG; referenced as @image_1, @image_2, …" :max-files="10" :max-file-size="10*1024*1024" accept="image/jpeg,image/jpg,image/png" :multiple="true" @update:files="handleK40ImgRefImages" />
                <span v-if="isUploadingK40ImgRefImage" class="form-hint">Uploading...</span>
                <p v-else class="form-hint">Empty = pure text-to-image; add references to guide restyle / composition.</p>
              </div>
              <div class="form-group">
                <label class="form-label">Subject elements (optional)</label>
                <p class="form-hint">Subjects created for this task, referenced as @name in the prompt (up to 10; together with reference images ≤10).</p>
                <div class="shots-list">
                  <div class="shot-card" v-for="(el, idx) in formData.k40img_elements" :key="'k40img-el-' + idx">
                    <div class="shot-title">Subject {{ idx + 1 }}</div>
                    <input v-model="el.name" type="text" class="form-input" placeholder="Name (e.g. dog)" />
                    <textarea v-model="el.description" class="shot-text" rows="2" placeholder="Description"></textarea>
                    <UploadImage :readonly="isDetailView" :ref="(x) => setK40ImgElementRef(idx, x)" :input-id="'kling-k40img-el-' + idx" label="" upload-text="Upload subject images" upload-hint="JPEG/PNG images" :max-files="8" :max-file-size="10*1024*1024" accept="image/jpeg,image/jpg,image/png" :multiple="true" @update:files="(files) => handleK40ImgElementImages(idx, files)" />
                    <button type="button" class="btn-secondary" @click="removeK40ImgElement(idx)">Remove subject</button>
                  </div>
                </div>
                <button v-if="formData.k40img_elements.length < 10" type="button" class="add-shot" @click="addK40ImgElement"><i class="fas fa-plus"></i> Add subject</button>
              </div>
              <div class="form-group">
                <label class="form-label">Mode</label>
                <div class="tab-group">
                  <button type="button" class="tab-option" :class="{ active: formData.k40img_mode === 'default' }" @click="setK40ImgMode('default')">Default</button>
                  <button type="button" class="tab-option" :class="{ active: formData.k40img_mode === 'series' }" @click="setK40ImgMode('series')">Series</button>
                </div>
                <p class="form-hint">Series produces a coherent image set and requires 2–10 images; default allows 1–9.</p>
              </div>
              <div class="form-group">
                <label class="form-label">Resolution <span class="required">*</span></label>
                <div class="tab-group">
                  <button type="button" class="tab-option" :class="{ active: formData.k40img_resolution === '2k' }" @click="formData.k40img_resolution = '2k'">2K</button>
                  <button type="button" class="tab-option" :class="{ active: formData.k40img_resolution === '4k' }" @click="formData.k40img_resolution = '4k'">4K</button>
                  <button type="button" class="tab-option" :class="{ active: formData.k40img_resolution === '8k' }" @click="formData.k40img_resolution = '8k'">8K</button>
                </div>
                <p class="form-hint">Billing dimension — the per-image rate follows this tier.</p>
              </div>
              <div class="form-group">
                <label class="form-label">Aspect ratio</label>
                <div class="tab-group">
                  <button v-for="r in K40IMG_ASPECTS" :key="r" type="button" class="tab-option" :class="{ active: formData.k40img_aspect_ratio === r }" @click="formData.k40img_aspect_ratio = r">{{ r === 'auto' ? 'Auto' : r }}</button>
                </div>
                <p class="form-hint">Auto lets the model decide from the prompt and references.</p>
              </div>
              <div class="form-group">
                <label class="form-label">Number of images <span class="required">*</span></label>
                <div class="tab-group">
                  <button v-for="n in 10" :key="n" type="button" class="tab-option" :class="{ active: Number(formData.k40img_count) === n, disabled: formData.k40img_mode === 'default' && n === 10 }" @click="setK40ImgCount(String(n))">{{ n }}</button>
                </div>
                <p class="form-hint">Total credits = per-image rate × this count.</p>
              </div>
            </div>

            <div class="form-actions">
              <div v-if="isDetailView && detailKlingImageUrls.length" class="detail-ref-urls">
                <span class="form-label">Input images (this task)</span>
                <div class="detail-ref-urls-links">
                  <a
                    v-for="(item, idx) in detailKlingImageUrls"
                    :key="'kling-img-' + idx"
                    :href="item.url"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="detail-ref-link"
                  >{{ item.label }}</a>
                </div>
              </div>
              <div v-if="isDetailView && detailKlingVideoUrls.length" class="detail-ref-urls">
                <span class="form-label">Input video (this task)</span>
                <video
                  v-for="(u, idx) in detailKlingVideoUrls"
                  :key="'kling-vid-' + idx"
                  :src="u"
                  controls
                  playsinline
                  preload="metadata"
                  class="detail-ref-video"
                ></video>
              </div>
              <div v-if="isDetailView && detailKlingAudioUrls.length" class="detail-ref-urls">
                <span class="form-label">Input audio (this task)</span>
                <audio
                  v-for="(u, idx) in detailKlingAudioUrls"
                  :key="'kling-aud-' + idx"
                  :src="u"
                  controls
                  class="detail-ref-audio"
                ></audio>
              </div>
              <div v-if="mode === 'v2-6-motion-control' || mode === 'v3-0-motion-control'" class="form-hint motion-price-hint">
                <span v-if="mode === 'v2-6-motion-control'">RULE: per-second rate (720p / 1080p) × uploaded reference video duration in seconds (rounded up). Total appears on the button after upload.</span>
                <span v-else>RULE: per-second rate (std → 720p, pro → 1080p) × uploaded reference video duration in seconds (rounded up). Total appears on the button after upload.</span>
              </div>
              <button type="submit" class="btn-primary" :disabled="!canGenerate || isGenerating || isDetailView">
                <i v-if="isGenerating" class="fas fa-spinner fa-spin"></i>
                <i v-else class="fas fa-play"></i>
                <span v-if="isGenerating">Generating...</span>
                <span v-else>
                  {{ isK40ImageMode ? 'Generate Images' : 'Generate Video' }}
                  <span v-if="klingPriceText" class="price-tag">{{ klingPriceText }}</span>
                </span>
              </button>
            </div>
          </fieldset>
        </form>
      </div>
      <div class="result-panel">
        <div v-if="isDetailView && detailData && Number(detailData.status) === 3" class="detail-failure-state">
          <div class="failure-icon"><i class="fas fa-exclamation-circle"></i></div>
          <p class="failure-message">Generation failed. You can try again with different parameters.</p>
        </div>
        <div v-else-if="isDetailView && (!detailData || [0, 1].includes(Number(detailData.status)))" class="detail-loading-state">
          <i class="fas fa-spinner fa-spin detail-spinner"></i>
          <p>Generating...</p>
        </div>
        <div v-else-if="isK40ImageMode && displayImageUrls.length" class="image-result">
          <div class="image-grid">
            <div v-for="(imgUrl, idx) in displayImageUrls" :key="imgUrl + idx" class="image-grid-item">
              <img :src="imgUrl" class="image-element" :alt="`Generated image ${idx + 1}`" loading="lazy" decoding="async" />
              <div class="video-actions image-item-actions">
                <button type="button" @click="downloadImageAsset(imgUrl, idx)" class="action-btn"><i class="fas fa-download"></i> Download</button>
              </div>
            </div>
          </div>
        </div>
        <div v-else-if="displayVideoUrl" class="video-result">
          <div class="video-player">
            <video :src="displayVideoUrl" controls preload="metadata" class="video-element"></video>
          </div>
          <div class="video-actions">
            <button @click="downloadVideo" class="action-btn"><i class="fas fa-download"></i> Download</button>
          </div>
        </div>
        <div v-else class="empty-state">
          <h4>{{ isK40ImageMode ? 'No images generated yet' : 'No video generated yet' }}</h4>
          <p>Fill in the form and click &quot;{{ isK40ImageMode ? 'Generate Images' : 'Generate Video' }}&quot; to start.</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, watch, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import UploadImage from './common/UploadImage.vue'
import { useToast } from '../../composables/useToast'
import { useApi } from '../../composables/useApi'
import { useRecordPolling } from '../../composables/useRecordPolling'
import { useModelPrice } from '~/composables/useModelPrice'
import { createToolTabs } from '~/composables/useToolTabs'

const router = useRouter()
const route = useRoute()
const { showError } = useToast()
const { post } = useApi()
const { fetchRecordDetailOnce, pollRecordByStatus } = useRecordPolling()
const { fetchPrices, getPrice, formatCredits, discount } = useModelPrice()
const batchUploadUrl = useBatchUploadUrl()
const { getUrlsForFiles } = useFileUploadUrlCache()

// tab 单一数据源：id/label/icon 一次声明，modeTabToPath / pathToMode 由路由约定 /home/kling/{id} 自动派生
// （历史上 modeList 与 modeTabToPath 是两套平行结构，加 tab 极易漏登记造成漂移，详见 useToolTabs）
const KLING_TABS = [
  { id: 'v2-5-turbo-image-to-video-pro', label: 'v2.5 Turbo I2V Pro', icon: 'fas fa-image' },
  { id: 'v2-5-turbo-text-to-video-pro', label: 'v2.5 Turbo T2V Pro', icon: 'fas fa-keyboard' },
  { id: 'v3-turbo-text-to-video', label: 'V3 Turbo T2V', icon: 'fas fa-bolt' },
  { id: 'v3-turbo-image-to-video', label: 'V3 Turbo I2V', icon: 'fas fa-bolt' },
  { id: 'v2-6-text-to-video', label: '2.6 Text to Video', icon: 'fas fa-font' },
  { id: 'v2-6-image-to-video', label: '2.6 Image to Video', icon: 'fas fa-image' },
  { id: 'v2-6-motion-control', label: '2.6 Motion Control', icon: 'fas fa-route' },
  { id: 'v3-0-motion-control', label: '3.0 Motion Control', icon: 'fas fa-bezier-curve' },
  { id: 'ai-avatar-standard', label: 'AI Avatar Standard', icon: 'fas fa-user' },
  { id: 'ai-avatar-pro', label: 'AI Avatar Pro', icon: 'fas fa-user-tie' },
  { id: 'v3-0-video', label: '3.0 Video', icon: 'fas fa-film' },
  { id: '3-0-omni-text-to-video', label: '3.0 Omni T2V', icon: 'fas fa-wand-magic-sparkles' },
  { id: '3-0-omni-image-to-video', label: '3.0 Omni I2V', icon: 'fas fa-wand-magic-sparkles' },
  { id: '3-0-omni-reference-to-video', label: '3.0 Omni R2V', icon: 'fas fa-wand-magic-sparkles' },
  { id: '3-0-omni-transformation', label: '3.0 Omni Transform', icon: 'fas fa-random' },
  { id: '4-0-flash-keyframe-to-video', label: '4.0 Flash Keyframe', icon: 'fas fa-bolt' },
  { id: '4-0-flash-reference-to-video', label: '4.0 Flash Reference', icon: 'fas fa-layer-group' },
  { id: '4-0-keyframe-to-video', label: '4.0 Keyframe', icon: 'fas fa-circle-play' },
  { id: '4-0-reference-to-video', label: '4.0 Reference', icon: 'fas fa-shapes' },
  { id: '4-0-image', label: '4.0 Image', icon: 'fas fa-image' }
]
const { modeList, tabToPath: modeTabToPath, pathToTab: pathToMode } = createToolTabs(KLING_TABS, '/home/kling')

// 图像/视频上下文切分（同 GrokToolCore tabsByCtx 模式）：4.0 Image 页只展示图像 tab，
// 视频各 tab 页不出现 4.0 Image，避免 image 入口与 video 工具页混排
const KLING_IMAGE_MODE_IDS = ['4-0-image']

const mode = ref('v2-5-turbo-image-to-video-pro')
const isKlingImageContext = computed(() => KLING_IMAGE_MODE_IDS.includes(mode.value))
const visibleModeList = computed(() =>
  modeList.filter(t => isKlingImageContext.value === KLING_IMAGE_MODE_IDS.includes(t.id))
)
function goToTab(m) {
  mode.value = m
  if (m === 'v3-0-motion-control' && (formData.mode !== 'std' && formData.mode !== 'pro')) formData.mode = 'std'
  if (m === 'v2-6-motion-control' && (formData.mode !== '720p' && formData.mode !== '1080p')) formData.mode = '720p'
  router.push(modeTabToPath[m] || modeTabToPath['v2-5-turbo-image-to-video-pro'])
}

const formData = reactive({
  prompt: '',
  image_url: '',
  tail_image_url: '',
  image_urls: [],
  duration: '5',
  aspect_ratio: '16:9',
  negative_prompt: '',
  cfg_scale: 0.5,
  sound: false,
  input_urls: [],
  video_urls: [],
  character_orientation: 'video',
  mode: '720p',
  background_source: 'input_video',
  audio_url: '',
  kling_mode: 'std',
  kling_image_urls: [],
  kling_end_frame_url: '',
  v3_multi_shots: false,
  v3_multi_prompt: [{ prompt: '', duration: 3, element: null }],
  v3_aspect_ratio: '1:1',
  kling_elements: [],
  v3tbo_duration: '5',
  v3tbo_resolution: '1080p',
  // Kling 3.0 Omni (text / image / reference)
  omni_duration: 5,
  omni_resolution: '1080p',
  omni_aspect_ratio: '16:9',
  omni_audio: false,
  omni_shot_mode: 'single',
  omni_multi_prompt: [{ prompt: '', duration: 3 }],
  omni_elements: [],
  omni_image_urls: [],
  omni_ref_image_urls: [],
  omni_ref_video_urls: [],
  // Kling 3.0 Omni Transformation (video-to-video)
  omni_trans_video_urls: [],
  omni_trans_image_urls: [],
  // Kling 4.0 Flash (keyframe / reference)
  flash_first_frame_url: '',
  flash_duration: 5,
  flash_resolution: '1080p',
  flash_aspect_ratio: '16:9',
  flash_ref_image_urls: [],
  flash_ref_video_urls: [],
  flash_keep_original_sound: false,
  flash_elements: [],
  // Kling 4.0（正式版 keyframe / reference）：首帧/中间关键帧≤8/尾帧、4k、SDR/HDR、独立 voices
  k40_first_frame_url: '',
  k40_keyframe_urls: [],
  k40_last_frame_url: '',
  k40_duration: 5,
  k40_resolution: '1080p',
  k40_dynamic_range: 'sdr',
  k40_aspect_ratio: '16:9',
  k40_ref_image_urls: [],
  k40_ref_video_urls: [],
  k40_keep_original_sound: false,
  k40_elements: [],
  k40_voices: [],
  // Kling 4.0 Image（文生图/图生图/主体引用合一）：resolution 2k/4k/8k 与 count 为计费维度（每张单价 × count）
  k40img_image_urls: [],
  k40img_elements: [],
  k40img_mode: 'default',
  k40img_resolution: '2k',
  k40img_aspect_ratio: 'auto',
  k40img_count: '1'
})

onMounted(() => { fetchPrices() })

const imageUploadRef = ref(null)
const i2v26ImageRef = ref(null)
const tailImageUploadRef = ref(null)
const motionImageRef = ref(null)
const motionVideoInput = ref(null)
const avatarImageRef = ref(null)
const avatarAudioInput = ref(null)
const kling30ImageRef = ref(null)
const kling30EndImageRef = ref(null)
const v3tboImageRef = ref(null)
const omniImageRef = ref(null)
const omniRefImageRef = ref(null)
const omniRefVideoInput = ref(null)
const omniElementUploadRefs = ref({})
const omniTransVideoInput = ref(null)
const omniTransImageRef = ref(null)
const flashFirstFrameRef = ref(null)
const flashRefImageRef = ref(null)
const flashRefVideoInput = ref(null)
const flashElementUploadRefs = ref({})
const k40FirstFrameRef = ref(null)
const k40KeyframeRef = ref(null)
const k40LastFrameRef = ref(null)
const k40RefImageRef = ref(null)
const k40RefVideoInput = ref(null)
const k40ElementUploadRefs = ref({})
const k40ImgRefImageRef = ref(null)
const k40ImgElementUploadRefs = ref({})
const klingElementUploadRefs = ref({})
const klingShotElementUploadRefs = ref({})

const isUploadingImage = ref(false)
const isUploadingTail = ref(false)
const isUploadingMotionImage = ref(false)
const isUploadingMotionVideo = ref(false)
const isUploadingAvatarImage = ref(false)
const isUploadingAvatarAudio = ref(false)
const isUploadingKling30Image = ref(false)
const isUploadingKling30EndImage = ref(false)
const isUploadingV3tboImage = ref(false)
const isUploadingOmniImage = ref(false)
const isUploadingOmniRefImage = ref(false)
const isUploadingOmniRefVideo = ref(false)
const isUploadingOmniElement = ref(false)
const isUploadingOmniTransform = ref(false)
const isUploadingOmniTransImage = ref(false)
const isUploadingFlashFirstFrame = ref(false)
const isUploadingFlashRefImage = ref(false)
const isUploadingFlashRefVideo = ref(false)
const isUploadingFlashElement = ref(false)
const isUploadingK40FirstFrame = ref(false)
const isUploadingK40Keyframes = ref(false)
const isUploadingK40LastFrame = ref(false)
const isUploadingK40RefImage = ref(false)
const isUploadingK40RefVideo = ref(false)
const isUploadingK40Element = ref(false)
const isUploadingK40Voice = ref(false)
const isUploadingK40ImgRefImage = ref(false)
const isUploadingK40ImgElement = ref(false)
const omniTransVideoDurationSec = ref(0)
const isUploadingKlingElement = ref(false)

const result = ref(null)
const isGenerating = ref(false)
const routeRecordId = computed(() => route.query['record-id'] || '')
const isDetailView = computed(() => !!routeRecordId.value)
const detailData = ref(null)
const loadingRecordId = ref(null)

// 折扣文本
const discountText = computed(() => {
  const rate = Number(discount?.value ?? 1)
  if (Number.isNaN(rate) || rate <= 0 || rate === 1) return ''
  const percent = (rate * 100).toFixed(0)
  return ` · ${percent}%`
})

// 价格：
// - v2.5 Turbo T2V/I2V Pro：按 Duration 匹配 RULE（scene 固定 generate）
// - 2.6 Text/Image to Video：按 Duration + Sound 匹配 RULE（sound=false -> without_sound；true -> with_sound）
// - 2.6 / 3.0 Motion Control：RULE duration=1 为每秒单价 × 参考视频时长（pricing：kling-2.6-motion-control / kling-3.0-motion-control）
// - 3.0 Video：RULE duration=1 为每秒单价 × 成片总时长（单镜头时长或多镜头各 shot 之和）；size=std|pro|4k，scene=with_sound|without_sound（kling-3.0-video）
const klingPriceText = computed(() => {
  let modelKey = ''
  const durationNum = Number(formData.duration) || 0
  const m = mode.value

  if (m === 'v2-5-turbo-image-to-video-pro') {
    modelKey = 'kling-v2-5-turbo-image-to-video-pro'
    const credits = getPrice(modelKey, { duration: durationNum, scene: 'generate' })
    const str = formatCredits(credits)
    return str ? `· ${str} credits${discountText.value}` : ''
  }
  if (m === 'v2-5-turbo-text-to-video-pro') {
    modelKey = 'kling-v2-5-turbo-text-to-video-pro'
    const credits = getPrice(modelKey, { duration: durationNum, scene: 'generate' })
    const str = formatCredits(credits)
    return str ? `· ${str} credits${discountText.value}` : ''
  }
  if (m === 'v2-6-text-to-video') {
    modelKey = 'kling-2.6-text-to-video'
    const scene = formData.sound ? 'with_sound' : 'without_sound'
    const credits = getPrice(modelKey, { duration: durationNum, scene })
    const str = formatCredits(credits)
    return str ? `· ${str} credits${discountText.value}` : ''
  }
  if (m === 'v2-6-image-to-video') {
    modelKey = 'kling-2.6-image-to-video'
    const scene = formData.sound ? 'with_sound' : 'without_sound'
    const credits = getPrice(modelKey, { duration: durationNum, scene })
    const str = formatCredits(credits)
    return str ? `· ${str} credits${discountText.value}` : ''
  }
  if (m === 'v3-0-video') {
    modelKey = 'kling-3.0-video'
    const size = ['std', 'pro', '4k'].includes(formData.kling_mode) ? formData.kling_mode : 'std'
    let totalDuration = 0
    if (formData.v3_multi_shots) {
      totalDuration = v3MultiShotTotalDuration.value || 0
    } else {
      const firstShot = (formData.v3_multi_prompt || [])[0]
      totalDuration = Number(firstShot?.duration) || 0
    }
    if (!Number.isFinite(totalDuration) || totalDuration <= 0) return ''
    const scene = formData.sound ? 'with_sound' : 'without_sound'
    const perSecond = getPrice(modelKey, {
      duration: 1,
      size,
      scene
    })
    if (perSecond == null) return ''
    const billSec = Math.ceil(totalDuration)
    const totalCredits = perSecond * billSec
    const str = formatCredits(totalCredits)
    return str ? `· ${str} credits${discountText.value}` : ''
  }
  if (m === 'v3-turbo-text-to-video' || m === 'v3-turbo-image-to-video') {
    modelKey = m === 'v3-turbo-text-to-video' ? 'kling-v3-turbo-text-to-video' : 'kling-v3-turbo-image-to-video'
    const dur = Math.max(3, Math.min(15, Number(formData.v3tbo_duration) || 0))
    if (!dur) return ''
    const perSecond = getPrice(modelKey, { duration: 1, quality: formData.v3tbo_resolution })
    if (perSecond == null) return ''
    const totalCredits = perSecond * dur
    const str = formatCredits(totalCredits)
    return str ? `· ${str} credits${discountText.value}` : ''
  }
  if (m === '3-0-omni-text-to-video' || m === '3-0-omni-image-to-video' || m === '3-0-omni-reference-to-video') {
    modelKey = omniModelKeyByMode[m]
    const scene = (m === '3-0-omni-reference-to-video' && (formData.omni_ref_video_urls || []).length > 0)
      ? 'with_video'
      : (formData.omni_audio ? 'with_audio' : 'no_audio')
    const rawSec = formData.omni_shot_mode === 'custom'
      ? omniShotTotalDuration.value
      : (Number(formData.omni_duration) || 0)
    const billSec = Math.max(0, Math.min(15, Math.round(rawSec)))
    if (!billSec) return ''
    const perSecond = getPrice(modelKey, { duration: 1, quality: formData.omni_resolution, scene })
    if (perSecond == null) return ''
    const totalCredits = perSecond * billSec
    const str = formatCredits(totalCredits)
    return str ? `· ${str} credits${discountText.value}` : ''
  }
  if (m === '3-0-omni-transformation') {
    modelKey = 'kling-3.0-omni-transformation'
    const credits = getPrice(modelKey, { duration: omniTransBillSec.value, quality: formData.omni_resolution })
    if (credits == null) return ''
    const str = formatCredits(credits)
    return str ? `· ${str} credits${discountText.value}` : ''
  }
  if (m === '4-0-flash-keyframe-to-video') {
    modelKey = 'kling-4.0-flash-keyframe-to-video'
    const dur = Math.max(3, Math.min(20, Number(formData.flash_duration) || 0))
    if (!dur) return ''
    const perSecond = getPrice(modelKey, { duration: 1, quality: formData.flash_resolution })
    if (perSecond == null) return ''
    const totalCredits = perSecond * dur
    const str = formatCredits(totalCredits)
    return str ? `· ${str} credits${discountText.value}` : ''
  }
  if (m === '4-0-flash-reference-to-video') {
    modelKey = 'kling-4.0-flash-reference-to-video'
    const scene = (formData.flash_ref_video_urls || []).length > 0 ? 'with_video' : 'no_video'
    const dur = Math.max(3, Math.min(20, Number(formData.flash_duration) || 0))
    if (!dur) return ''
    const perSecond = getPrice(modelKey, { duration: 1, quality: formData.flash_resolution, scene })
    if (perSecond == null) return ''
    const totalCredits = perSecond * dur
    const str = formatCredits(totalCredits)
    return str ? `· ${str} credits${discountText.value}` : ''
  }
  if (m === '4-0-keyframe-to-video') {
    modelKey = 'kling-4.0-keyframe-to-video'
    const dur = Math.max(3, Math.min(30, Number(formData.k40_duration) || 0))
    if (!dur) return ''
    const perSecond = getPrice(modelKey, { duration: 1, quality: formData.k40_resolution })
    if (perSecond == null) return ''
    const totalCredits = perSecond * dur
    const str = formatCredits(totalCredits)
    return str ? `· ${str} credits${discountText.value}` : ''
  }
  if (m === '4-0-reference-to-video') {
    modelKey = 'kling-4.0-reference-to-video'
    const scene = (formData.k40_ref_video_urls || []).length > 0 ? 'with_video' : 'no_video'
    const dur = Math.max(3, Math.min(30, Number(formData.k40_duration) || 0))
    if (!dur) return ''
    const perSecond = getPrice(modelKey, { duration: 1, quality: formData.k40_resolution, scene })
    if (perSecond == null) return ''
    const totalCredits = perSecond * dur
    const str = formatCredits(totalCredits)
    return str ? `· ${str} credits${discountText.value}` : ''
  }
  if (m === '4-0-image') {
    // PER_BATCH_SIZE_QUALITY：每张单价（quality=2k/4k/8k）× count；同 wan-2-7-image 先例，batchSize/quality 双尝试
    modelKey = 'kling-4-0-image'
    const count = Math.max(1, Math.min(10, Number(formData.k40img_count) || 1))
    const perImage = getPrice(modelKey, { quality: formData.k40img_resolution, batchSize: 1 }) ?? getPrice(modelKey, { quality: formData.k40img_resolution })
    if (perImage == null) return ''
    const totalCredits = perImage * count
    const str = formatCredits(totalCredits)
    return str ? `· ${str} credits${discountText.value}` : ''
  }
  if (m === 'v2-6-motion-control') {
    modelKey = 'kling-2.6-motion-control'
    const quality = formData.mode === '1080p' ? '1080p' : '720p'
    const perSecond = getPrice(modelKey, {
      duration: 1,
      quality,
      scene: 'generate'
    })
    if (perSecond == null) return ''
    const billSec = formData.video_urls.length > 0
      ? Math.max(1, Math.ceil(Number(formData.duration) || 0))
      : 0
    if (!billSec) return ''
    const totalCredits = perSecond * billSec
    const str = formatCredits(totalCredits)
    return str ? `· ${str} credits${discountText.value}` : ''
  }
  if (m === 'v3-0-motion-control') {
    modelKey = 'kling-3.0-motion-control'
    const quality = formData.mode === 'pro' ? '1080p' : '720p'
    const perSecond = getPrice(modelKey, {
      duration: 1,
      quality,
      scene: 'generate'
    })
    if (perSecond == null) return ''
    const billSec = formData.video_urls.length > 0
      ? Math.max(1, Math.ceil(Number(formData.duration) || 0))
      : 0
    if (!billSec) return ''
    const totalCredits = perSecond * billSec
    const str = formatCredits(totalCredits)
    return str ? `· ${str} credits${discountText.value}` : ''
  }
  if (m === 'ai-avatar-standard') {
    modelKey = 'kling-ai-avatar-standard'
    const credits = getPrice(modelKey)
    const str = formatCredits(credits)
    return str ? `· ${str} credits${discountText.value}` : ''
  }
  if (m === 'ai-avatar-pro') {
    modelKey = 'kling-ai-avatar-pro'
    const credits = getPrice(modelKey)
    const str = formatCredits(credits)
    return str ? `· ${str} credits${discountText.value}` : ''
  }
  return ''
})

const showPrompt = computed(() => ['v2-5-turbo-image-to-video-pro', 'v2-5-turbo-text-to-video-pro', 'v3-turbo-text-to-video', 'v3-turbo-image-to-video', '3-0-omni-text-to-video', '3-0-omni-image-to-video', '3-0-omni-reference-to-video', '3-0-omni-transformation', '4-0-flash-keyframe-to-video', '4-0-flash-reference-to-video', '4-0-keyframe-to-video', '4-0-reference-to-video', 'v2-6-text-to-video', 'v2-6-image-to-video', 'v2-6-motion-control', 'v3-0-motion-control', 'ai-avatar-standard', 'ai-avatar-pro', '4-0-image'].includes(mode.value))
const modeAvatar = computed(() => mode.value === 'ai-avatar-standard' || mode.value === 'ai-avatar-pro')
const isOmniMode = computed(() => ['3-0-omni-text-to-video', '3-0-omni-image-to-video', '3-0-omni-reference-to-video'].includes(mode.value))
const isOmniTransformMode = computed(() => mode.value === '3-0-omni-transformation')
const isFlashMode = computed(() => ['4-0-flash-keyframe-to-video', '4-0-flash-reference-to-video'].includes(mode.value))
// Kling 4.0 正式版（非 flash）：kling-4.0-keyframe-to-video / kling-4.0-reference-to-video
const isKling40Mode = computed(() => ['4-0-keyframe-to-video', '4-0-reference-to-video'].includes(mode.value))
const isK40ImageMode = computed(() => mode.value === '4-0-image')
const isK40Keyframe = computed(() => mode.value === '4-0-keyframe-to-video')
const isK40Reference = computed(() => mode.value === '4-0-reference-to-video')
const K40IMG_ASPECTS = ['auto', '9:16', '2:3', '3:4', '1:1', '4:3', '3:2', '16:9', '21:9']
function setK40ImgMode(next) {
  formData.k40img_mode = next
  const c = Number(formData.k40img_count) || 1
  if (next === 'default' && c > 9) formData.k40img_count = '9'
  if (next === 'series' && c < 2) formData.k40img_count = '2'
}
function setK40ImgCount(n) {
  const num = Number(n) || 1
  if (formData.k40img_mode === 'default' && num > 9) return
  if (formData.k40img_mode === 'series' && num < 2) { formData.k40img_count = '2'; return }
  formData.k40img_count = String(num)
}
const promptMaxLength = computed(() => modeAvatar.value ? 5000 : (isK40ImageMode.value ? 20000 : ((isFlashMode.value || isKling40Mode.value) ? 8000 : ((isOmniMode.value || isOmniTransformMode.value) ? 3072 : 2500))))
const promptPlaceholder = computed(() => modeAvatar.value ? 'Prompt for video generation (max 5000)' : (isK40ImageMode.value ? 'Image description (max 20000); with references use @image_1, @image_2, … in upload order; subjects via @name' : ((isFlashMode.value || isKling40Mode.value) ? 'Text description for the video (max 8000); reference media with @first_frame / @keyframe_N / @last_frame / @image_N / @video_N / @name' : ((isOmniMode.value || isOmniTransformMode.value) ? 'Text description for the video (max 3072)' : 'Text description for the video (max 2500)'))))
const ASPECT_16_9 = '16:9'
const ASPECT_9_16 = '9:16'
const ASPECT_1_1 = '1:1'
function tabClass(modeId) { return { active: mode.value === modeId } }
const aspectRatio16_9Class = computed(() => ({ active: formData.aspect_ratio === ASPECT_16_9 }))
const aspectRatio9_16Class = computed(() => ({ active: formData.aspect_ratio === ASPECT_9_16 }))
const aspectRatio1_1Class = computed(() => ({ active: formData.aspect_ratio === ASPECT_1_1 }))
function setAspectRatio(r) { formData.aspect_ratio = r }
const v3AspectRatio1_1 = computed(() => formData.v3_aspect_ratio === '1:1')
const v3AspectRatio16_9 = computed(() => formData.v3_aspect_ratio === '16:9')
const v3AspectRatio9_16 = computed(() => formData.v3_aspect_ratio === '9:16')
const v3AspectRatio1_1Class = computed(() => ({ active: formData.v3_aspect_ratio === '1:1' }))
const v3AspectRatio16_9Class = computed(() => ({ active: formData.v3_aspect_ratio === '16:9' }))
const v3AspectRatio9_16Class = computed(() => ({ active: formData.v3_aspect_ratio === '9:16' }))
const v3DurationOptions = computed(() => formData.v3_multi_shots ? [1,2,3,4,5,6,7,8,9,10,11,12] : [3,4,5,6,7,8,9,10,11,12,13,14,15])
const v3MultiShotsOffClass = computed(() => ({ active: formData.v3_multi_shots === false }))
const v3MultiShotsOnClass = computed(() => ({ active: formData.v3_multi_shots === true }))
function setV3MultiShotsOff() { formData.v3_multi_shots = false }
function setV3MultiShotsOn() { formData.v3_multi_shots = true; formData.sound = true }
const V3_RATIO_1_1 = '1:1'
const V3_RATIO_16_9 = '16:9'
const V3_RATIO_9_16 = '9:16'
const v3SoundOff = computed(() => formData.sound === false)
const v3SoundOn = computed(() => formData.sound === true)
const v3SoundOffClass = computed(() => ({ active: formData.sound === false }))
const v3SoundOnClass = computed(() => ({ active: formData.sound === true }))
function setV3SoundOff() { formData.sound = false }
function setV3SoundOn() { formData.sound = true }
function setKlingShotElementRef(i, el) { if (el) klingShotElementUploadRefs.value[i] = el }
function duration5Class() { return { active: formData.duration === '5' } }
function duration10Class() { return { active: formData.duration === '10' } }
function soundOffClass() { return { active: formData.sound === false } }
function soundOnClass() { return { active: formData.sound === true } }
function orientationImageClass() { return { active: formData.character_orientation === 'image' } }
function orientationVideoClass() { return { active: formData.character_orientation === 'video' } }
function mode720Class() { return { active: formData.mode === '720p' } }
function mode1080Class() { return { active: formData.mode === '1080p' } }
function v3tboRes720Class() { return { active: formData.v3tbo_resolution === '720p' } }
function v3tboRes1080Class() { return { active: formData.v3tbo_resolution === '1080p' } }
function klingModeStdClass() { return { active: formData.kling_mode === 'std' } }
function klingModeProClass() { return { active: formData.kling_mode === 'pro' } }
function klingMode4kClass() { return { active: formData.kling_mode === '4k' } }

// Kling 3.0 Omni controls
const OMNI_SINGLE = 'single'
const OMNI_SMART = 'smart'
const OMNI_CUSTOM = 'custom'
function omniRes720Class() { return { active: formData.omni_resolution === '720p' } }
function omniRes1080Class() { return { active: formData.omni_resolution === '1080p' } }
function omniRes4kClass() { return { active: formData.omni_resolution === '4k' } }
function setOmniAspect(r) { formData.omni_aspect_ratio = r }
const omniAspect169Class = computed(() => ({ active: formData.omni_aspect_ratio === '16:9' })) 
const omniAspect916Class = computed(() => ({ active: formData.omni_aspect_ratio === '9:16' }))
const omniAspect11Class = computed(() => ({ active: formData.omni_aspect_ratio === '1:1' }))
const omniAudioOffClass = computed(() => ({ active: formData.omni_audio === false }))
const omniAudioOnClass = computed(() => ({ active: formData.omni_audio === true }))
function setOmniShotMode(v) {
  formData.omni_shot_mode = v
  if (v === OMNI_CUSTOM && (formData.omni_multi_prompt || []).length === 0) formData.omni_multi_prompt = [{ prompt: '', duration: 3 }]
}
function omniShotClass(v) { return { active: formData.omni_shot_mode === v } }
function addOmniShot() {
  if ((formData.omni_multi_prompt || []).length >= 6) return
  formData.omni_multi_prompt.push({ prompt: '', duration: 3 })
}
function removeOmniShot(idx) {
  formData.omni_multi_prompt.splice(idx, 1)
  if (formData.omni_multi_prompt.length === 0) formData.omni_multi_prompt.push({ prompt: '', duration: 3 })
}
function addOmniElement() {
  if ((formData.omni_elements || []).length >= 7) return
  formData.omni_elements.push({ name: '', description: '', element_input_urls: [] })
}
function removeOmniElement(idx) {
  formData.omni_elements.splice(idx, 1)
}
function setOmniElementRef(i, el) { if (el) omniElementUploadRefs.value[i] = el }

// Kling 4.0 Flash controls
function flashResClass(r) { return { active: formData.flash_resolution === r } }
function setFlashRes(r) { formData.flash_resolution = r }
function flashAspectClass(r) { return { active: formData.flash_aspect_ratio === r } }
function setFlashAspect(r) { formData.flash_aspect_ratio = r }
function flashSoundOffClass() { return { active: !formData.flash_keep_original_sound } }
function flashSoundOnClass() { return { active: !!formData.flash_keep_original_sound } }
function addFlashElement() {
  if ((formData.flash_elements || []).length >= 7) return
  formData.flash_elements.push({ name: '', description: '', element_input_urls: [] })
}
function removeFlashElement(idx) { formData.flash_elements.splice(idx, 1) }
function setFlashElementRef(i, el) { if (el) flashElementUploadRefs.value[i] = el }

// Kling 4.0（正式版）controls
function k40ResClass(r) { return { active: formData.k40_resolution === r } }
function setK40Res(r) {
  formData.k40_resolution = r
  // HDR 仅 1080p/4k 支持：降到 720p 时自动回 sdr
  if (r === '720p') formData.k40_dynamic_range = 'sdr'
}
function k40AspectClass(r) { return { active: formData.k40_aspect_ratio === r } }
function setK40Aspect(r) { formData.k40_aspect_ratio = r }
function k40DrClass(v) { return { active: formData.k40_dynamic_range === v } }
function setK40Dr(v) {
  if (v === 'hdr' && !['1080p', '4k'].includes(formData.k40_resolution)) { showError('HDR requires 1080p or 4K'); return }
  formData.k40_dynamic_range = v
}
function k40SoundOffClass() { return { active: !formData.k40_keep_original_sound } }
function k40SoundOnClass() { return { active: !!formData.k40_keep_original_sound } }
function addK40Element() {
  if ((formData.k40_elements || []).length >= 7) return
  formData.k40_elements.push({ name: '', description: '', element_input_urls: [], voice_url: '' })
}
function removeK40Element(idx) { formData.k40_elements.splice(idx, 1) }
function setK40ElementRef(i, el) { if (el) k40ElementUploadRefs.value[i] = el }
function addK40Voice() {
  if ((formData.k40_voices || []).length >= 3) return
  formData.k40_voices.push({ name: '', audio_url: '' })
}
function removeK40Voice(idx) { formData.k40_voices.splice(idx, 1) }

async function uploadOneFile(file, isVideo = false) {
  const form = new FormData()
  form.append('file', file)
  const headers = { Accept: 'application/json' }
  const token = typeof localStorage !== 'undefined' ? localStorage.getItem('auth_token') : null
  if (token) headers['Authorization'] = `Bearer ${token}`
  const res = await fetch(batchUploadUrl, { method: 'POST', headers, body: form, credentials: 'include' })
  const data = await parseBatchUploadFetchResponse(res)
  const urls = data?.data?.urls || data?.fileUrls || (Array.isArray(data?.data) ? data.data : [])
  const url = Array.isArray(urls) && urls.length ? urls[0] : (data?.data?.url || '')
  return typeof url === 'string' ? url : ''
}

async function handleSingleImage(files) {
  if (!files?.length) { formData.image_url = ''; return }
  isUploadingImage.value = true
  try {
    formData.image_url = await uploadOneFile(Array.isArray(files) ? files[0] : files)
  } catch (e) {
    showError(e?.message || 'Upload failed')
    formData.image_url = ''
    imageUploadRef.value?.clearFiles?.()
  } finally { isUploadingImage.value = false }
}
async function handleTailImage(files) {
  if (!files?.length) { formData.tail_image_url = ''; return }
  isUploadingTail.value = true
  try {
    formData.tail_image_url = await uploadOneFile(Array.isArray(files) ? files[0] : files)
  } catch (e) {
    showError(e?.message || 'Upload failed')
    formData.tail_image_url = ''
    tailImageUploadRef.value?.clearFiles?.()
  } finally { isUploadingTail.value = false }
}
async function handleImageUrlsSingle(files) {
  if (!files?.length) { formData.image_urls = []; return }
  isUploadingImage.value = true
  try {
    const url = await uploadOneFile(Array.isArray(files) ? files[0] : files)
    formData.image_urls = url ? [url] : []
  } catch (e) {
    showError(e?.message || 'Upload failed')
    formData.image_urls = []
    i2v26ImageRef.value?.clearFiles?.()
  } finally { isUploadingImage.value = false }
}
async function handleMotionImage(files) {
  if (!files?.length) { formData.input_urls = []; return }
  isUploadingMotionImage.value = true
  try {
    const url = await uploadOneFile(Array.isArray(files) ? files[0] : files)
    formData.input_urls = url ? [url] : []
  } catch (e) {
    showError(e?.message || 'Upload failed')
    formData.input_urls = []
    motionImageRef.value?.clearFiles?.()
  } finally { isUploadingMotionImage.value = false }
}

async function getVideoDurationSeconds(file) {
  if (typeof document === 'undefined') return 0
  return new Promise((resolve) => {
    try {
      const url = URL.createObjectURL(file)
      const video = document.createElement('video')
      const cleanup = () => {
        video.removeEventListener('loadedmetadata', onLoaded)
        video.removeEventListener('error', onError)
        URL.revokeObjectURL(url)
      }
      const onLoaded = () => {
        const d = Number(video.duration) || 0
        cleanup()
        resolve(d)
      }
      const onError = () => {
        cleanup()
        resolve(0)
      }
      video.addEventListener('loadedmetadata', onLoaded)
      video.addEventListener('error', onError)
      video.src = url
    } catch {
      resolve(0)
    }
  })
}

async function handleMotionVideo(e) {
  const file = e.target?.files?.[0]
  if (!file) {
    formData.video_urls = []
    if (mode.value === 'v3-0-motion-control' || mode.value === 'v2-6-motion-control') formData.duration = ''
    return
  }
  if (file.size > 100 * 1024 * 1024) { showError('Video max 100MB'); e.target.value = ''; return }
  isUploadingMotionVideo.value = true
  try {
    const secs = await getVideoDurationSeconds(file)
    if (secs > 0) formData.duration = String(Math.ceil(secs))
    else if (mode.value === 'v3-0-motion-control' || mode.value === 'v2-6-motion-control') formData.duration = ''
    const url = await uploadOneFile(file, true)
    formData.video_urls = url ? [url] : []
  } catch (err) {
    showError(err?.message || 'Upload failed')
    formData.video_urls = []
    if (mode.value === 'v3-0-motion-control' || mode.value === 'v2-6-motion-control') formData.duration = ''
  } finally { isUploadingMotionVideo.value = false; e.target.value = '' }
}
async function handleAvatarImage(files) {
  if (!files?.length) return
  isUploadingAvatarImage.value = true
  try {
    formData.image_url = await uploadOneFile(Array.isArray(files) ? files[0] : files)
  } catch (e) {
    showError(e?.message || 'Upload failed')
    formData.image_url = ''
    avatarImageRef.value?.clearFiles?.()
  } finally { isUploadingAvatarImage.value = false }
}
async function handleAvatarAudio(e) {
  const file = e.target?.files?.[0]
  if (!file) return
  isUploadingAvatarAudio.value = true
  try {
    formData.audio_url = await uploadOneFile(file)
  } catch (err) {
    showError(err?.message || 'Upload failed')
    formData.audio_url = ''
  } finally { isUploadingAvatarAudio.value = false; e.target.value = '' }
}
async function handleKling30Image(files) {
  if (!files?.length) { formData.kling_image_urls = []; return }
  isUploadingKling30Image.value = true
  try {
    const url = await uploadOneFile(Array.isArray(files) ? files[0] : files)
    formData.kling_image_urls = url ? [url] : []
  } catch (e) {
    showError(e?.message || 'Upload failed')
    formData.kling_image_urls = []
    kling30ImageRef.value?.clearFiles?.()
  } finally { isUploadingKling30Image.value = false }
}
async function handleKling30EndImage(files) {
  if (!files?.length) { formData.kling_end_frame_url = ''; return }
  isUploadingKling30EndImage.value = true
  try {
    formData.kling_end_frame_url = await uploadOneFile(Array.isArray(files) ? files[0] : files)
  } catch (e) {
    showError(e?.message || 'Upload failed')
    formData.kling_end_frame_url = ''
    kling30EndImageRef.value?.clearFiles?.()
  } finally { isUploadingKling30EndImage.value = false }
}
async function handleV3tboImage(files) {
  if (!files?.length) { formData.image_urls = []; return }
  isUploadingV3tboImage.value = true
  try {
    const url = await uploadOneFile(Array.isArray(files) ? files[0] : files)
    formData.image_urls = url ? [url] : []
  } catch (e) {
    showError(e?.message || 'Upload failed')
    formData.image_urls = []
    v3tboImageRef.value?.clearFiles?.()
  } finally { isUploadingV3tboImage.value = false }
}
// Kling 3.0 Omni uploads
async function handleOmniImage(files) {
  if (!files?.length) { formData.omni_image_urls = []; return }
  isUploadingOmniImage.value = true
  try {
    const url = await uploadOneFile(Array.isArray(files) ? files[0] : files)
    formData.omni_image_urls = url ? [url] : []
  } catch (e) {
    showError(e?.message || 'Upload failed')
    formData.omni_image_urls = []
    omniImageRef.value?.clearFiles?.()
  } finally { isUploadingOmniImage.value = false }
}
async function handleOmniRefImages(files) {
  if (!files?.length) { formData.omni_ref_image_urls = []; return }
  isUploadingOmniRefImage.value = true
  try {
    const fileList = Array.isArray(files) ? files : [files]
    if (fileList.length > 7) { showError('Max 7 reference images'); return }
    const urls = await getUrlsForFiles(fileList, async (need) => {
      const out = []
      for (const f of need) out.push(await uploadOneFile(f))
      return out
    })
    formData.omni_ref_image_urls = urls.filter(Boolean)
  } catch (e) {
    showError(e?.message || 'Upload failed')
    formData.omni_ref_image_urls = []
    omniRefImageRef.value?.clearFiles?.()
  } finally { isUploadingOmniRefImage.value = false }
}
async function handleOmniRefVideo(e) {
  const files = e.target?.files
  const fileList = files ? Array.from(files) : []
  if (!fileList.length) { formData.omni_ref_video_urls = []; return }
  if (fileList.length > 3) { showError('Max 3 reference videos'); e.target.value = ''; return }
  isUploadingOmniRefVideo.value = true
  try {
    const out = []
    for (const f of fileList) out.push(await uploadOneFile(f, true))
    formData.omni_ref_video_urls = out.filter(Boolean)
  } catch (err) {
    showError(err?.message || 'Upload failed')
    formData.omni_ref_video_urls = []
  } finally { isUploadingOmniRefVideo.value = false; e.target.value = '' }
}
async function handleOmniElementImages(idx, files) {
  const el = formData.omni_elements[idx]
  if (!el) return
  if (!files?.length) { el.element_input_urls = []; return }
  isUploadingOmniElement.value = true
  try {
    const fileList = Array.isArray(files) ? files : [files]
    const urls = await getUrlsForFiles(fileList, async (need) => {
      const out = []
      for (const f of need) out.push(await uploadOneFile(f))
      return out
    })
    el.element_input_urls = urls.filter(Boolean)
  } catch (e) {
    showError(e?.message || 'Upload failed')
    el.element_input_urls = []
    const ref = omniElementUploadRefs.value[idx]
    if (ref?.clearFiles) ref.clearFiles()
  } finally { isUploadingOmniElement.value = false }
}
// Kling 3.0 Omni Transformation uploads (source video + optional reference images)
async function handleOmniTransformVideo(e) {
  const file = e.target?.files?.[0]
  if (!file) { formData.omni_trans_video_urls = []; omniTransVideoDurationSec.value = 0; return }
  if (file.size > 200 * 1024 * 1024) { showError('Video max 200MB'); e.target.value = ''; return }
  isUploadingOmniTransform.value = true
  try {
    const secs = await getVideoDurationSeconds(file)
    omniTransVideoDurationSec.value = secs > 0 ? secs : 0
    const url = await uploadOneFile(file, true)
    formData.omni_trans_video_urls = url ? [url] : []
  } catch (err) {
    showError(err?.message || 'Upload failed')
    formData.omni_trans_video_urls = []
    omniTransVideoDurationSec.value = 0
  } finally { isUploadingOmniTransform.value = false; e.target.value = '' }
}
async function handleOmniTransformImages(files) {
  if (!files?.length) { formData.omni_trans_image_urls = []; return }
  isUploadingOmniTransImage.value = true
  try {
    const fileList = Array.isArray(files) ? files : [files]
    if (fileList.length > 4) { showError('Max 4 reference images'); return }
    const urls = await getUrlsForFiles(fileList, async (need) => {
      const out = []
      for (const f of need) out.push(await uploadOneFile(f))
      return out
    })
    formData.omni_trans_image_urls = urls.filter(Boolean)
  } catch (e) {
    showError(e?.message || 'Upload failed')
    formData.omni_trans_image_urls = []
    omniTransImageRef.value?.clearFiles?.()
  } finally { isUploadingOmniTransImage.value = false }
}
// Kling 4.0 Flash uploads (keyframe first frame / reference images+videos / elements)
async function handleFlashFirstFrame(files) {
  if (!files?.length) { formData.flash_first_frame_url = ''; return }
  isUploadingFlashFirstFrame.value = true
  try {
    formData.flash_first_frame_url = await uploadOneFile(Array.isArray(files) ? files[0] : files)
  } catch (e) {
    showError(e?.message || 'Upload failed')
    formData.flash_first_frame_url = ''
    flashFirstFrameRef.value?.clearFiles?.()
  } finally { isUploadingFlashFirstFrame.value = false }
}
async function handleFlashRefImages(files) {
  if (!files?.length) { formData.flash_ref_image_urls = []; return }
  isUploadingFlashRefImage.value = true
  try {
    const fileList = Array.isArray(files) ? files : [files]
    if (fileList.length > 10) { showError('Max 10 reference images'); return }
    const urls = await getUrlsForFiles(fileList, async (need) => {
      const out = []
      for (const f of need) out.push(await uploadOneFile(f))
      return out
    })
    formData.flash_ref_image_urls = urls.filter(Boolean)
  } catch (e) {
    showError(e?.message || 'Upload failed')
    formData.flash_ref_image_urls = []
    flashRefImageRef.value?.clearFiles?.()
  } finally { isUploadingFlashRefImage.value = false }
}
async function handleFlashRefVideo(e) {
  const files = e.target?.files
  const fileList = files ? Array.from(files) : []
  if (!fileList.length) { formData.flash_ref_video_urls = []; formData.flash_keep_original_sound = false; return }
  if (fileList.length > 5) { showError('Max 5 reference videos'); e.target.value = ''; return }
  isUploadingFlashRefVideo.value = true
  try {
    const out = []
    for (const f of fileList) out.push(await uploadOneFile(f, true))
    formData.flash_ref_video_urls = out.filter(Boolean)
    if (!formData.flash_ref_video_urls.length) formData.flash_keep_original_sound = false
  } catch (err) {
    showError(err?.message || 'Upload failed')
    formData.flash_ref_video_urls = []
    formData.flash_keep_original_sound = false
  } finally { isUploadingFlashRefVideo.value = false; e.target.value = '' }
}
async function handleFlashElementImages(idx, files) {
  const el = formData.flash_elements[idx]
  if (!el) return
  if (!files?.length) { el.element_input_urls = []; return }
  isUploadingFlashElement.value = true
  try {
    const fileList = Array.isArray(files) ? files : [files]
    const urls = await getUrlsForFiles(fileList, async (need) => {
      const out = []
      for (const f of need) out.push(await uploadOneFile(f))
      return out
    })
    el.element_input_urls = urls.filter(Boolean)
  } catch (e) {
    showError(e?.message || 'Upload failed')
    el.element_input_urls = []
    const ref = flashElementUploadRefs.value[idx]
    if (ref?.clearFiles) ref.clearFiles()
  } finally { isUploadingFlashElement.value = false }
}
// Kling 4.0（正式版）uploads：首帧/中间关键帧/尾帧 + 参考图/视频 + elements(含 voice) + voices
async function handleK40FirstFrame(files) {
  if (!files?.length) { formData.k40_first_frame_url = ''; return }
  isUploadingK40FirstFrame.value = true
  try {
    formData.k40_first_frame_url = await uploadOneFile(Array.isArray(files) ? files[0] : files)
  } catch (e) {
    showError(e?.message || 'Upload failed')
    formData.k40_first_frame_url = ''
    k40FirstFrameRef.value?.clearFiles?.()
  } finally { isUploadingK40FirstFrame.value = false }
}
async function handleK40Keyframes(files) {
  if (!files?.length) { formData.k40_keyframe_urls = []; return }
  isUploadingK40Keyframes.value = true
  try {
    const fileList = Array.isArray(files) ? files : [files]
    if (fileList.length > 8) { showError('Max 8 middle keyframes'); return }
    const urls = await getUrlsForFiles(fileList, async (need) => {
      const out = []
      for (const f of need) out.push(await uploadOneFile(f))
      return out
    })
    formData.k40_keyframe_urls = urls.filter(Boolean).slice(0, 8)
  } catch (e) {
    showError(e?.message || 'Upload failed')
    formData.k40_keyframe_urls = []
    k40KeyframeRef.value?.clearFiles?.()
  } finally { isUploadingK40Keyframes.value = false }
}
async function handleK40LastFrame(files) {
  if (!files?.length) { formData.k40_last_frame_url = ''; return }
  isUploadingK40LastFrame.value = true
  try {
    formData.k40_last_frame_url = await uploadOneFile(Array.isArray(files) ? files[0] : files)
  } catch (e) {
    showError(e?.message || 'Upload failed')
    formData.k40_last_frame_url = ''
    k40LastFrameRef.value?.clearFiles?.()
  } finally { isUploadingK40LastFrame.value = false }
}
async function handleK40RefImages(files) {
  if (!files?.length) { formData.k40_ref_image_urls = []; return }
  isUploadingK40RefImage.value = true
  try {
    const fileList = Array.isArray(files) ? files : [files]
    if (fileList.length > 10) { showError('Max 10 reference images'); return }
    const urls = await getUrlsForFiles(fileList, async (need) => {
      const out = []
      for (const f of need) out.push(await uploadOneFile(f))
      return out
    })
    formData.k40_ref_image_urls = urls.filter(Boolean)
  } catch (e) {
    showError(e?.message || 'Upload failed')
    formData.k40_ref_image_urls = []
    k40RefImageRef.value?.clearFiles?.()
  } finally { isUploadingK40RefImage.value = false }
}
async function handleK40RefVideo(e) {
  const files = e.target?.files
  const fileList = files ? Array.from(files) : []
  if (!fileList.length) { formData.k40_ref_video_urls = []; formData.k40_keep_original_sound = false; return }
  if (fileList.length > 5) { showError('Max 5 reference videos'); e.target.value = ''; return }
  isUploadingK40RefVideo.value = true
  try {
    const out = []
    for (const f of fileList) out.push(await uploadOneFile(f, true))
    formData.k40_ref_video_urls = out.filter(Boolean)
    if (!formData.k40_ref_video_urls.length) formData.k40_keep_original_sound = false
  } catch (err) {
    showError(err?.message || 'Upload failed')
    formData.k40_ref_video_urls = []
    formData.k40_keep_original_sound = false
  } finally { isUploadingK40RefVideo.value = false; e.target.value = '' }
}
async function handleK40ElementImages(idx, files) {
  const el = formData.k40_elements[idx]
  if (!el) return
  if (!files?.length) { el.element_input_urls = []; return }
  isUploadingK40Element.value = true
  try {
    const fileList = Array.isArray(files) ? files : [files]
    const urls = await getUrlsForFiles(fileList, async (need) => {
      const out = []
      for (const f of need) out.push(await uploadOneFile(f))
      return out
    })
    el.element_input_urls = urls.filter(Boolean)
  } catch (e) {
    showError(e?.message || 'Upload failed')
    el.element_input_urls = []
    const ref = k40ElementUploadRefs.value[idx]
    if (ref?.clearFiles) ref.clearFiles()
  } finally { isUploadingK40Element.value = false }
}
async function handleK40ElementVoice(e, idx) {
  const el = formData.k40_elements[idx]
  if (!el) return
  const file = e.target?.files?.[0]
  if (!file) { el.voice_url = ''; return }
  isUploadingK40Voice.value = true
  try {
    el.voice_url = await uploadOneFile(file)
  } catch (err) {
    showError(err?.message || 'Upload failed')
    el.voice_url = ''
  } finally { isUploadingK40Voice.value = false; e.target.value = '' }
}
async function handleK40VoiceAudio(e, idx) {
  const v = formData.k40_voices[idx]
  if (!v) return
  const file = e.target?.files?.[0]
  if (!file) { v.audio_url = ''; return }
  isUploadingK40Voice.value = true
  try {
    v.audio_url = await uploadOneFile(file)
  } catch (err) {
    showError(err?.message || 'Upload failed')
    v.audio_url = ''
  } finally { isUploadingK40Voice.value = false; e.target.value = '' }
}
// Kling 4.0 Image 上传：参考图 + 主体 elements（仅图片）
async function handleK40ImgRefImages(files) {
  if (!files?.length) { formData.k40img_image_urls = []; return }
  isUploadingK40ImgRefImage.value = true
  try {
    const fileList = Array.isArray(files) ? files : [files]
    if (fileList.length + formData.k40img_elements.length > 10) { showError('Reference images and subjects together cannot exceed 10'); return }
    const urls = await getUrlsForFiles(fileList, async (need) => {
      const out = []
      for (const f of need) out.push(await uploadOneFile(f))
      return out
    })
    formData.k40img_image_urls = urls.filter(Boolean).slice(0, 10)
  } catch (e) {
    showError(e?.message || 'Upload failed')
    formData.k40img_image_urls = []
    k40ImgRefImageRef.value?.clearFiles?.()
  } finally { isUploadingK40ImgRefImage.value = false }
}
function setK40ImgElementRef(idx, el) { k40ImgElementUploadRefs.value = { ...k40ImgElementUploadRefs.value, [idx]: el } }
function addK40ImgElement() {
  if (formData.k40img_elements.length >= 10) return
  if (formData.k40img_elements.length + formData.k40img_image_urls.length >= 10) { showError('Reference images and subjects together cannot exceed 10'); return }
  formData.k40img_elements.push({ name: '', description: '', element_input_urls: [] })
}
function removeK40ImgElement(idx) {
  formData.k40img_elements.splice(idx, 1)
}
async function handleK40ImgElementImages(idx, files) {
  const el = formData.k40img_elements[idx]
  if (!el) return
  if (!files?.length) { el.element_input_urls = []; return }
  isUploadingK40ImgElement.value = true
  try {
    const fileList = Array.isArray(files) ? files : [files]
    const urls = await getUrlsForFiles(fileList, async (need) => {
      const out = []
      for (const f of need) out.push(await uploadOneFile(f))
      return out
    })
    el.element_input_urls = urls.filter(Boolean)
  } catch (e) {
    showError(e?.message || 'Upload failed')
    el.element_input_urls = []
    const ref = k40ImgElementUploadRefs.value[idx]
    if (ref?.clearFiles) ref.clearFiles()
  } finally { isUploadingK40ImgElement.value = false }
}
function addV3Shot() {
  if (formData.v3_multi_prompt.length >= 5) return
  formData.v3_multi_prompt.push({ prompt: '', duration: 3, element: null })
}
function removeV3Shot(idx) {
  formData.v3_multi_prompt.splice(idx, 1)
  if (formData.v3_multi_prompt.length === 0) formData.v3_multi_prompt.push({ prompt: '', duration: 3, element: null })
}
function addShotElement(shotIdx) {
  formData.v3_multi_prompt[shotIdx].element = { name: '', description: '', element_input_urls: [] }
}
function removeShotElement(shotIdx) {
  formData.v3_multi_prompt[shotIdx].element = null
}
watch(() => formData.v3_multi_shots, (multi) => {
  if (!multi && formData.v3_multi_prompt.length > 1) {
    const first = formData.v3_multi_prompt[0]
    const d = Number(first?.duration)
    formData.v3_multi_prompt = [{ prompt: first?.prompt ?? '', duration: (d >= 3 && d <= 15) ? d : 5, element: first?.element ?? null }]
  }
}, { flush: 'sync' })
const v3MultiShotTotalDuration = computed(() => {
  return formData.v3_multi_prompt.reduce((sum, s) => sum + (Number(s.duration) || 0), 0)
})
const omniShotTotalDuration = computed(() => {
  return (formData.omni_multi_prompt || []).reduce((sum, s) => sum + (Number(s.duration) || 0), 0)
})
// Kling 3.0 Omni Transformation：计费时长 = 上传源视频实际时长向上取整（未上传时默认 5s）
const omniTransBillSec = computed(() => {
  const raw = Math.ceil(Number(omniTransVideoDurationSec.value) || 0)
  if (raw <= 0) return 5
  return Math.max(3, Math.min(15, raw))
})
function addKlingElement() {
  formData.kling_elements = [{ name: '', description: '', element_input_urls: [] }]
}
function removeKlingElement(idx) {
  formData.kling_elements.splice(idx, 1)
}
async function handleKlingElementImages(eIdx, files) {
  if (!formData.kling_elements[eIdx]) return
  if (!files?.length) { formData.kling_elements[eIdx].element_input_urls = []; return }
  const el = formData.kling_elements[eIdx]
  isUploadingKlingElement.value = true
  try {
    const fileList = Array.isArray(files) ? files : [files]
    if (fileList.length < 2 || fileList.length > 50) {
      showError('Element requires 2-50 images')
      return
    }
    const urls = await getUrlsForFiles(fileList, async (need) => {
      const out = []
      for (const f of need) {
        out.push(await uploadOneFile(f))
      }
      return out
    })
    el.element_input_urls = urls.filter(Boolean)
  } catch (e) {
    showError(e?.message || 'Upload failed')
    el.element_input_urls = []
    const ref = klingElementUploadRefs.value[eIdx]
    if (ref?.clearFiles) ref.clearFiles()
  } finally { isUploadingKlingElement.value = false }
}
async function handleKlingShotElementImages(shotIdx, files) {
  const shot = formData.v3_multi_prompt[shotIdx]
  if (!shot?.element) return
  if (!files?.length) { shot.element.element_input_urls = []; return }
  isUploadingKlingElement.value = true
  try {
    const fileList = Array.isArray(files) ? files : [files]
    if (fileList.length < 2 || fileList.length > 50) {
      showError('Element requires 2-50 images')
      return
    }
    const urls = await getUrlsForFiles(fileList, async (need) => {
      const out = []
      for (const f of need) {
        out.push(await uploadOneFile(f))
      }
      return out
    })
    shot.element.element_input_urls = urls.filter(Boolean)
  } catch (e) {
    showError(e?.message || 'Upload failed')
    shot.element.element_input_urls = []
    const ref = klingShotElementUploadRefs.value[shotIdx]
    if (ref?.clearFiles) ref.clearFiles()
  } finally { isUploadingKlingElement.value = false }
}

const canGenerate = computed(() => {
  const m = mode.value
  const p = (formData.prompt || '').trim()
  if (m === 'v2-5-turbo-image-to-video-pro') return p.length <= 2500 && !!formData.image_url
  if (m === 'v2-5-turbo-text-to-video-pro') return p.length <= 2500
  if (m === 'v2-6-text-to-video') return p.length <= 2500
  if (m === 'v2-6-image-to-video') return p.length <= 2500 && formData.image_urls.length > 0
  if (m === 'v2-6-motion-control') return formData.input_urls.length > 0 && formData.video_urls.length > 0
  if (m === 'v3-0-motion-control') {
    const motionDuration = Number(formData.duration)
    return p.length <= 2500 && formData.input_urls.length > 0 && formData.video_urls.length > 0 && Number.isFinite(motionDuration) && motionDuration > 0
  }
  if (m === 'v3-turbo-text-to-video') return p.length >= 1 && p.length <= 2500
  if (m === 'v3-turbo-image-to-video') return p.length >= 1 && p.length <= 2500 && (formData.image_urls || []).length === 1
  if (m === 'ai-avatar-standard' || m === 'ai-avatar-pro') return !!formData.image_url && !!formData.audio_url && p.length <= 5000
  if (m === 'v3-0-video') {
    const shots = formData.v3_multi_prompt || []
    const isV3ElementValid = (el) => {
      if (!el) return false
      const name = (el.name || '').trim()
      const desc = (el.description || '').trim()
      const urls = el.element_input_urls || []
      if (!name || !desc) return false
      return urls.length === 0 || (urls.length >= 2 && urls.length <= 50)
    }
    if (formData.v3_multi_shots) {
      const total = shots.reduce((s, x) => s + (Number(x.duration) || 0), 0)
      const totalChars = shots.reduce((s, x) => s + (x.prompt || '').trim().length, 0)
      const shotsValid = shots.every(sh => {
        const pOk = (sh.prompt || '').trim().length <= 500 && (Number(sh.duration) || 0) >= 1 && (Number(sh.duration) || 0) <= 12
        if (!sh.element) return pOk
        return pOk && isV3ElementValid(sh.element)
      })
      return shots.length >= 1 && shotsValid && total >= 3 && total <= 15 && totalChars <= 2500
    }
    const sh = shots[0]
    if (!sh) return false
    const p = (sh.prompt || '').trim()
    const d = Number(sh.duration) || 0
    const base = p.length >= 1 && p.length <= 2500 && d >= 3 && d <= 15
    if (!sh.element) return base
    const urls = sh.element.element_input_urls || []
    return base && (sh.element.name || '').trim() && (sh.element.description || '').trim() && (urls.length === 0 || (urls.length >= 2 && urls.length <= 50))
  }
  if (isOmniMode.value) {
    if (p.length < 1 || p.length > 3072) return false
    const elementsOk = (formData.omni_elements || []).every(el => (el.name || '').trim() && (el.description || '').trim())
    if (!elementsOk) return false
    if (m === '3-0-omni-image-to-video' && (formData.omni_image_urls || []).length !== 1) return false
    if (m === '3-0-omni-reference-to-video') {
      if ((formData.omni_ref_image_urls || []).length > 7) return false
      if ((formData.omni_ref_video_urls || []).length > 3) return false
    }
    if (formData.omni_shot_mode === 'custom') {
      const shots = formData.omni_multi_prompt || []
      if (shots.length < 1 || shots.length > 6) return false
      const total = shots.reduce((s, x) => s + (Number(x.duration) || 0), 0)
      const shotsOk = shots.every(sh => {
        const sp = (sh.prompt || '').trim()
        const d = Number(sh.duration) || 0
        return sp.length >= 1 && sp.length <= 3072 && d >= 1 && d <= 12
      })
      if (!shotsOk || total < 3 || total > 15) return false
    }
    return true
  }
  if (m === '3-0-omni-transformation') {
    if (p.length < 1 || p.length > 3072) return false
    if ((formData.omni_trans_video_urls || []).length !== 1) return false
    if (!(Number(omniTransVideoDurationSec.value) > 0)) return false
    if ((formData.omni_trans_image_urls || []).length > 4) return false
    const elementsValid = (formData.omni_elements || []).every(el => (el.name || '').trim() && (el.description || '').trim())
    if (!elementsValid) return false
    return true
  }
  if (m === '4-0-flash-keyframe-to-video') {
    return p.length >= 1 && p.length <= 8000
  }
  if (m === '4-0-flash-reference-to-video') {
    if (p.length < 1 || p.length > 8000) return false
    if ((formData.flash_ref_image_urls || []).length > 10) return false
    if ((formData.flash_ref_video_urls || []).length > 5) return false
    const els = formData.flash_elements || []
    if (els.length > 7) return false
    const flashElementsOk = els.every(el => (el.name || '').trim() && (el.description || '').trim())
    if (!flashElementsOk) return false
    return true
  }
  if (m === '4-0-keyframe-to-video') {
    if (p.length < 1 || p.length > 8000) return false
    if ((formData.k40_keyframe_urls || []).length > 8) return false
    const d = Number(formData.k40_duration) || 0
    if (d < 3 || d > 30) return false
    return true
  }
  if (m === '4-0-reference-to-video') {
    if (p.length < 1 || p.length > 8000) return false
    const imgs = (formData.k40_ref_image_urls || []).length
    const vids = (formData.k40_ref_video_urls || []).length
    const els = formData.k40_elements || []
    const voices = formData.k40_voices || []
    if (imgs > 10 || vids > 5 || els.length > 7 || voices.length > 3) return false
    if (!els.every(el => (el.name || '').trim() && (el.description || '').trim())) return false
    if (!voices.every(v => (v.name || '').trim())) return false
    // DTO：image_urls + video_urls + elements + voices 合计 ≤15
    if (imgs + vids + els.length + voices.length > 15) return false
    const d = Number(formData.k40_duration) || 0
    if (d < 3 || d > 30) return false
    return true
  }
  if (m === '4-0-image') {
    if (p.length < 1 || p.length > 20000) return false
    const imgs = (formData.k40img_image_urls || []).length
    const els = formData.k40img_elements || []
    if (els.length > 10 || imgs + els.length > 10) return false
    if (!els.every(el => (el.name || '').trim() && (el.description || '').trim())) return false
    const c = Number(formData.k40img_count) || 0
    if (formData.k40img_mode === 'series') {
      if (c < 2 || c > 10) return false
    } else if (c < 1 || c > 9) return false
    return true
  }
  return false
})

function pickKlingDetailVideoUrl(d) {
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

function cloneJsonSafe(v) {
  try {
    return JSON.parse(JSON.stringify(v))
  } catch {
    return v
  }
}

function fillFormFromOriginalData(originalData) {
  if (!originalData || typeof originalData !== 'object') return
  const o = originalData
  const merged = { ...o }
  const camelMap = [
    ['imageUrl', 'image_url'],
    ['tailImageUrl', 'tail_image_url'],
    ['imageUrls', 'image_urls'],
    ['aspectRatio', 'aspect_ratio'],
    ['negativePrompt', 'negative_prompt'],
    ['cfgScale', 'cfg_scale'],
    ['inputUrls', 'input_urls'],
    ['videoUrls', 'video_urls'],
    ['characterOrientation', 'character_orientation'],
    ['backgroundSource', 'background_source'],
    ['audioUrl', 'audio_url'],
    ['klingMode', 'kling_mode'],
    ['klingImageUrls', 'kling_image_urls'],
    ['klingEndFrameUrl', 'kling_end_frame_url'],
    ['v3MultiShots', 'v3_multi_shots'],
    ['v3MultiPrompt', 'v3_multi_prompt'],
    ['v3AspectRatio', 'v3_aspect_ratio'],
    ['klingElements', 'kling_elements'],
    ['v3tboDuration', 'v3tbo_duration'],
    ['v3tboResolution', 'v3tbo_resolution']
  ]
  for (const [camel, snake] of camelMap) {
    if (o[camel] !== undefined && merged[snake] === undefined) merged[snake] = o[camel]
  }

  const normUrlList = (v) => {
    if (v == null) return []
    if (Array.isArray(v)) return v.map(x => (typeof x === 'string' ? x : x?.url || '')).filter(Boolean)
    if (typeof v === 'string') return v ? [v] : []
    return []
  }

  const apply = (snake, val) => {
    if (val === undefined || val === null) return
    if (snake === 'v3_multi_prompt' || snake === 'kling_elements') {
      const c = cloneJsonSafe(val)
      if (Array.isArray(c)) formData[snake] = c
      return
    }
    if (['image_urls', 'input_urls', 'video_urls', 'kling_image_urls'].includes(snake)) {
      formData[snake] = normUrlList(val)
      return
    }
    if (snake === 'duration') {
      formData.duration = String(val)
      return
    }
    if (Object.prototype.hasOwnProperty.call(formData, snake)) {
      formData[snake] = val
    }
  }

  for (const k of Object.keys(formData)) {
    if (merged[k] !== undefined) apply(k, merged[k])
  }
  if (merged.prompt != null) formData.prompt = String(merged.prompt)

  // V3 Turbo：history 里 duration/resolution 为通用字段，回填到专属控件（通用 apply 会写 formData.duration，不影响本模式）
  if (mode.value === 'v3-turbo-text-to-video' || mode.value === 'v3-turbo-image-to-video') {
    if (merged.duration != null && merged.duration !== '') formData.v3tbo_duration = String(merged.duration)
    if (o.resolution != null) formData.v3tbo_resolution = String(o.resolution)
    else if (merged.resolution != null) formData.v3tbo_resolution = String(merged.resolution)
  }

  // Kling 3.0 Omni：history 使用 DTO 驼峰字段（duration/resolution/audio/customizeMultiShots/preferMultiShots/multiPrompt/elements/imageUrls/videoUrls/aspectRatio），回填到 omni_* 专属控件
  if (isOmniMode.value) {
    const d = o.duration != null ? o.duration : merged.duration
    if (d != null && d !== '') formData.omni_duration = Number(d) || 5
    if (o.resolution != null) formData.omni_resolution = String(o.resolution)
    if (o.audio != null) formData.omni_audio = !!o.audio
    if (o.customizeMultiShots) formData.omni_shot_mode = 'custom'
    else if (o.preferMultiShots) formData.omni_shot_mode = 'smart'
    else formData.omni_shot_mode = 'single'
    if (o.aspectRatio != null) formData.omni_aspect_ratio = String(o.aspectRatio)
    const shots = o.multiPrompt
    if (Array.isArray(shots) && shots.length) {
      formData.omni_multi_prompt = cloneJsonSafe(shots).map(s => ({ prompt: s.prompt || '', duration: Number(s.duration) || 3 }))
    }
    const els = o.elements
    if (Array.isArray(els) && els.length) {
      formData.omni_elements = els.map(e => ({
        name: e.name || '',
        description: e.description || '',
        element_input_urls: Array.isArray(e.elementInputUrls) ? e.elementInputUrls : (Array.isArray(e.element_input_urls) ? e.element_input_urls : [])
      }))
    }
    const imgs = normUrlList(o.imageUrls)
    if (mode.value === '3-0-omni-image-to-video') formData.omni_image_urls = imgs
    else if (mode.value === '3-0-omni-reference-to-video') formData.omni_ref_image_urls = imgs
    if (mode.value === '3-0-omni-reference-to-video') formData.omni_ref_video_urls = normUrlList(o.videoUrls)
  }

  // Kling 3.0 Omni Transformation：videoUrls(源视频)/imageUrls(参考图)/duration(实际时长)/resolution/aspectRatio/elements 回填
  if (mode.value === '3-0-omni-transformation') {
    if (o.resolution != null) formData.omni_resolution = String(o.resolution)
    const srcVid = normUrlList(o.videoUrls)
    if (srcVid.length) formData.omni_trans_video_urls = srcVid.slice(0, 1)
    formData.omni_trans_image_urls = normUrlList(o.imageUrls)
    if (o.aspectRatio != null && o.aspectRatio !== 'auto') formData.omni_aspect_ratio = String(o.aspectRatio)
    const d = o.duration != null ? o.duration : merged.duration
    if (d != null && d !== '') omniTransVideoDurationSec.value = Number(d) || 0
    const els = o.elements
    if (Array.isArray(els) && els.length) {
      formData.omni_elements = els.map(e => ({
        name: e.name || '',
        description: e.description || '',
        element_input_urls: Array.isArray(e.elementInputUrls) ? e.elementInputUrls : (Array.isArray(e.element_input_urls) ? e.element_input_urls : [])
      }))
    }
  }

  // Kling 4.0 Flash（keyframe / reference）：history 使用 DTO 驼峰字段，回填到 flash_* 专属控件
  if (isFlashMode.value) {
    if (o.resolution != null) formData.flash_resolution = String(o.resolution)
    const d = o.duration != null ? o.duration : merged.duration
    if (d != null && d !== '') formData.flash_duration = Number(d) || 5
    if (o.aspectRatio != null && o.aspectRatio !== '') formData.flash_aspect_ratio = String(o.aspectRatio)
    if (mode.value === '4-0-flash-keyframe-to-video') {
      const ff = o.firstFrameUrl != null ? o.firstFrameUrl : merged.firstFrameUrl
      formData.flash_first_frame_url = typeof ff === 'string' ? ff : ''
    } else if (mode.value === '4-0-flash-reference-to-video') {
      formData.flash_ref_image_urls = normUrlList(o.imageUrls)
      formData.flash_ref_video_urls = normUrlList(o.videoUrls)
      if (o.keepOriginalSound != null) formData.flash_keep_original_sound = !!o.keepOriginalSound
      const els = o.elements
      if (Array.isArray(els) && els.length) {
        formData.flash_elements = els.map(e => ({
          name: e.name || '',
          description: e.description || '',
          element_input_urls: Array.isArray(e.elementInputUrls) ? e.elementInputUrls : (Array.isArray(e.element_input_urls) ? e.element_input_urls : [])
        }))
      }
    }
  }

  // Kling 4.0（正式版）：history 使用 DTO 驼峰字段，回填到 k40_* 专属控件
  if (isKling40Mode.value) {
    if (o.resolution != null) formData.k40_resolution = String(o.resolution)
    const d = o.duration != null ? o.duration : merged.duration
    if (d != null && d !== '') formData.k40_duration = Number(d) || 5
    if (o.aspectRatio != null && o.aspectRatio !== '') formData.k40_aspect_ratio = String(o.aspectRatio)
    const dr = o.dynamicRange != null ? o.dynamicRange : merged.dynamic_range
    if (dr === 'sdr' || dr === 'hdr') formData.k40_dynamic_range = dr
    if (mode.value === '4-0-keyframe-to-video') {
      const ff = o.firstFrameUrl != null ? o.firstFrameUrl : merged.firstFrameUrl
      formData.k40_first_frame_url = typeof ff === 'string' ? ff : ''
      formData.k40_keyframe_urls = normUrlList(o.keyframeUrls != null ? o.keyframeUrls : merged.keyframe_urls)
      const lf = o.lastFrameUrl != null ? o.lastFrameUrl : merged.lastFrameUrl
      formData.k40_last_frame_url = typeof lf === 'string' ? lf : ''
    } else if (mode.value === '4-0-reference-to-video') {
      formData.k40_ref_image_urls = normUrlList(o.imageUrls)
      formData.k40_ref_video_urls = normUrlList(o.videoUrls)
      if (o.keepOriginalSound != null) formData.k40_keep_original_sound = !!o.keepOriginalSound
      const els = o.elements
      if (Array.isArray(els) && els.length) {
        formData.k40_elements = els.map(e => ({
          name: e.name || '',
          description: e.description || '',
          element_input_urls: Array.isArray(e.elementInputUrls) ? e.elementInputUrls : (Array.isArray(e.element_input_urls) ? e.element_input_urls : []),
          voice_url: e.voiceUrl || e.voice_url || ''
        }))
      }
      const vs = o.voices
      if (Array.isArray(vs) && vs.length) {
        formData.k40_voices = vs.map(v => ({ name: v.name || '', audio_url: v.audioUrl || v.audio_url || '' }))
      }
    }
  }
  // Kling 4.0 Image：history 使用 DTO 驼峰字段，回填到 k40img_* 专属控件
  if (mode.value === '4-0-image') {
    formData.k40img_image_urls = normUrlList(o.imageUrls != null ? o.imageUrls : merged.image_urls).slice(0, 10)
    if (o.mode === 'default' || o.mode === 'series') formData.k40img_mode = o.mode
    if (o.resolution != null) formData.k40img_resolution = String(o.resolution)
    if (o.aspectRatio != null && o.aspectRatio !== '') formData.k40img_aspect_ratio = String(o.aspectRatio)
    if (o.count != null && o.count !== '') formData.k40img_count = String(o.count)
    const els = o.elements
    if (Array.isArray(els) && els.length) {
      formData.k40img_elements = els.map(e => ({
        name: e.name || '',
        description: e.description || '',
        element_input_urls: Array.isArray(e.elementInputUrls) ? e.elementInputUrls : (Array.isArray(e.element_input_urls) ? e.element_input_urls : [])
      }))
    }
  }
}

const displayResult = computed(() => {
  if (isDetailView.value && detailData.value && Number(detailData.value.status) === 2) {
    const url = pickKlingDetailVideoUrl(detailData.value)
    return url ? { videoUrl: url } : result.value
  }
  return result.value
})
const displayVideoUrl = computed(() => {
  if (isK40ImageMode.value) return ''
  const r = displayResult.value
  return (r && r.videoUrl) || ''
})

// Kling 4.0 Image 多图结果（count 1-10 张，详情页从 record 提取全部 outputUrls）
function pickDetailImageUrls(d) {
  if (!d || typeof d !== 'object') return []
  const out = []
  const pushUrl = (v) => {
    if (!v) return
    if (typeof v === 'string') {
      const t = v.trim()
      if (t) out.push(t)
      return
    }
    const u = typeof v?.url === 'string' ? v.url.trim() : ''
    if (u) out.push(u)
  }
  pushUrl(d.imageUrl)
  pushUrl(d.outputUrl)
  const ou = d.outputUrls
  if (typeof ou === 'string') pushUrl(ou)
  else if (Array.isArray(ou)) ou.forEach(pushUrl)
  return [...new Set(out)]
}
const displayImageUrls = computed(() => {
  if (isDetailView.value) {
    const d = detailData.value
    if (!d || Number(d.status) !== 2) return []
    return pickDetailImageUrls(d)
  }
  const r = result.value
  if (!r) return []
  if (Array.isArray(r.imageUrls) && r.imageUrls.length) return r.imageUrls
  return r.imageUrl ? [r.imageUrl] : []
})

const detailKlingImageUrls = computed(() => {
  if (!isDetailView.value) return []
  const m = mode.value
  const urls = []
  if (m === 'v2-5-turbo-image-to-video-pro') {
    if (formData.image_url) urls.push({ label: 'Input image', url: formData.image_url })
    if (formData.tail_image_url) urls.push({ label: 'Tail frame', url: formData.tail_image_url })
  } else if (m === 'v2-6-image-to-video') {
    ;(formData.image_urls || []).forEach((u, i) => urls.push({ label: `Image ${i + 1}`, url: u }))
  } else if (m === 'v2-6-motion-control' || m === 'v3-0-motion-control') {
    ;(formData.input_urls || []).forEach((u, i) => urls.push({ label: `Reference image ${i + 1}`, url: u }))
  } else if (modeAvatar.value) {
    if (formData.image_url) urls.push({ label: 'Avatar image', url: formData.image_url })
  } else if (m === 'v3-0-video') {
    ;(formData.kling_image_urls || []).forEach((u, i) => urls.push({ label: `Frame ${i + 1}`, url: u }))
    if (formData.kling_end_frame_url) urls.push({ label: 'End frame', url: formData.kling_end_frame_url })
  } else if (m === 'v3-turbo-image-to-video') {
    ;(formData.image_urls || []).forEach((u, i) => urls.push({ label: `Image ${i + 1}`, url: u }))
  } else if (m === '3-0-omni-image-to-video') {
    ;(formData.omni_image_urls || []).forEach((u, i) => urls.push({ label: `Frame ${i + 1}`, url: u }))
  } else if (m === '3-0-omni-reference-to-video') {
    ;(formData.omni_ref_image_urls || []).forEach((u, i) => urls.push({ label: `Reference image ${i + 1}`, url: u }))
  } else if (m === '3-0-omni-transformation') {
    ;(formData.omni_trans_image_urls || []).forEach((u, i) => urls.push({ label: `Reference image ${i + 1}`, url: u }))
  } else if (m === '4-0-flash-keyframe-to-video') {
    if (formData.flash_first_frame_url) urls.push({ label: 'First frame', url: formData.flash_first_frame_url })
  } else if (m === '4-0-flash-reference-to-video') {
    ;(formData.flash_ref_image_urls || []).forEach((u, i) => urls.push({ label: `Reference image ${i + 1}`, url: u }))
  } else if (m === '4-0-keyframe-to-video') {
    if (formData.k40_first_frame_url) urls.push({ label: 'First frame', url: formData.k40_first_frame_url })
    ;(formData.k40_keyframe_urls || []).forEach((u, i) => urls.push({ label: `Keyframe ${i + 1}`, url: u }))
    if (formData.k40_last_frame_url) urls.push({ label: 'Last frame', url: formData.k40_last_frame_url })
  } else if (m === '4-0-reference-to-video') {
    ;(formData.k40_ref_image_urls || []).forEach((u, i) => urls.push({ label: `Reference image ${i + 1}`, url: u }))
  } else if (m === '4-0-image') {
    ;(formData.k40img_image_urls || []).forEach((u, i) => urls.push({ label: `Reference image ${i + 1}`, url: u }))
    ;(formData.k40img_elements || []).forEach((el, i) => { (el.element_input_urls || []).forEach((u, j) => urls.push({ label: `Subject ${i + 1} image ${j + 1}`, url: u })) })
  }
  return urls.filter(x => x.url)
})
const detailKlingVideoUrls = computed(() => {
  if (!isDetailView.value) return []
  const m = mode.value
  if (m === 'v2-6-motion-control' || m === 'v3-0-motion-control') {
    return (formData.video_urls || []).filter(Boolean)
  }
  if (m === '3-0-omni-reference-to-video') {
    return (formData.omni_ref_video_urls || []).filter(Boolean)
  }
  if (m === '3-0-omni-transformation') {
    return (formData.omni_trans_video_urls || []).filter(Boolean)
  }
  if (m === '4-0-flash-reference-to-video') {
    return (formData.flash_ref_video_urls || []).filter(Boolean)
  }
  if (m === '4-0-reference-to-video') {
    return (formData.k40_ref_video_urls || []).filter(Boolean)
  }
  return []
})
const detailKlingAudioUrls = computed(() => {
  if (!isDetailView.value) return []
  if (modeAvatar.value && formData.audio_url) return [formData.audio_url]
  if (mode.value === '4-0-reference-to-video') {
    const out = []
    ;(formData.k40_voices || []).forEach(v => { if (v.audio_url) out.push(v.audio_url) })
    ;(formData.k40_elements || []).forEach(el => { if (el.voice_url) out.push(el.voice_url) })
    return out
  }
  return []
})

const omniModelKeyByMode = {
  '3-0-omni-text-to-video': 'kling-3.0-omni-text-to-video',
  '3-0-omni-image-to-video': 'kling-3.0-omni-image-to-video',
  '3-0-omni-reference-to-video': 'kling-3.0-omni-reference-to-video'
}

const flashModelKeyByMode = {
  '4-0-flash-keyframe-to-video': 'kling-4.0-flash-keyframe-to-video',
  '4-0-flash-reference-to-video': 'kling-4.0-flash-reference-to-video'
}

const kling40ModelKeyByMode = {
  '4-0-keyframe-to-video': 'kling-4.0-keyframe-to-video',
  '4-0-reference-to-video': 'kling-4.0-reference-to-video'
}

const apiPathByMode = {
  'v2-5-turbo-image-to-video-pro': '/api/video/kling/turbo-image-to-video-pro',
  'v2-5-turbo-text-to-video-pro': '/api/video/kling/turbo-text-to-video-pro',
  'v3-turbo-text-to-video': '/api/video/kling/v3-turbo-text-to-video',
  'v3-turbo-image-to-video': '/api/video/kling/v3-turbo-image-to-video',
  'v2-6-text-to-video': '/api/video/kling/2-6-text-to-video',
  'v2-6-image-to-video': '/api/video/kling/2-6-image-to-video',
  'v2-6-motion-control': '/api/video/kling/2-6-motion-control',
  'v3-0-motion-control': '/api/video/kling/3-0-motion-control',
  'ai-avatar-standard': '/api/video/kling/ai-avatar-standard',
  'ai-avatar-pro': '/api/video/kling/ai-avatar-pro',
  'v3-0-video': '/api/video/kling/3-0-video',
  '3-0-omni-text-to-video': '/api/video/kling/3-0-omni-text-to-video',
  '3-0-omni-image-to-video': '/api/video/kling/3-0-omni-image-to-video',
  '3-0-omni-reference-to-video': '/api/video/kling/3-0-omni-reference-to-video',
  '3-0-omni-transformation': '/api/video/kling/3-0-omni-transformation',
  '4-0-flash-keyframe-to-video': '/api/video/kling/4-0-flash-keyframe-to-video',
  '4-0-flash-reference-to-video': '/api/video/kling/4-0-flash-reference-to-video',
  '4-0-keyframe-to-video': '/api/video/kling/4-0-keyframe-to-video',
  '4-0-reference-to-video': '/api/video/kling/4-0-reference-to-video',
  '4-0-image': '/api/image/kling/4-0-image',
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
  } catch (e) { console.error('Kling load record detail failed:', e) }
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

async function generate() {
  if (!canGenerate.value) return
  const m = mode.value
  if (showPrompt.value && !['v2-6-motion-control', 'v3-0-motion-control'].includes(m) && !(formData.prompt || '').trim()) {
    showError('Prompt is required')
    return
  }
  isGenerating.value = true
  const apiPath = apiPathByMode[m]
  let body = {}
  try {
    if (m === 'v2-5-turbo-image-to-video-pro') {
      body = {
        model: 'kling-v2-5-turbo-image-to-video-pro',
        prompt: (formData.prompt || '').trim(),
        imageUrl: formData.image_url,
        duration: formData.duration
      }
      if (formData.tail_image_url) body.tailImageUrl = formData.tail_image_url
      if (formData.negative_prompt) body.negativePrompt = formData.negative_prompt
      if (formData.cfg_scale != null) body.cfgScale = formData.cfg_scale
    } else if (m === 'v2-5-turbo-text-to-video-pro') {
      body = {
        model: 'kling-v2-5-turbo-text-to-video-pro',
        prompt: (formData.prompt || '').trim(),
        duration: formData.duration,
        aspectRatio: formData.aspect_ratio
      }
      if (formData.negative_prompt) body.negativePrompt = formData.negative_prompt
      if (formData.cfg_scale != null) body.cfgScale = formData.cfg_scale
    } else if (m === 'v2-6-text-to-video') {
      body = {
        model: 'kling-2.6-text-to-video',
        prompt: (formData.prompt || '').trim(),
        sound: !!formData.sound,
        aspectRatio: formData.aspect_ratio,
        duration: formData.duration
      }
    } else if (m === 'v2-6-image-to-video') {
      body = {
        model: 'kling-2.6-image-to-video',
        prompt: (formData.prompt || '').trim(),
        imageUrls: formData.image_urls,
        sound: !!formData.sound,
        duration: formData.duration
      }
    } else if (m === 'v3-turbo-text-to-video') {
      body = {
        model: 'kling-v3-turbo-text-to-video',
        prompt: (formData.prompt || '').trim(),
        duration: String(formData.v3tbo_duration || '5'),
        aspectRatio: formData.aspect_ratio,
        resolution: formData.v3tbo_resolution
      }
    } else if (m === 'v3-turbo-image-to-video') {
      body = {
        model: 'kling-v3-turbo-image-to-video',
        prompt: (formData.prompt || '').trim(),
        imageUrls: [...(formData.image_urls || [])],
        duration: String(formData.v3tbo_duration || '5'),
        resolution: formData.v3tbo_resolution
      }
    } else if (m === 'v2-6-motion-control') {
      body = {
        model: 'kling-2.6-motion-control',
        prompt: (formData.prompt || '').trim() || undefined,
        inputUrls: formData.input_urls,
        videoUrls: formData.video_urls,
        characterOrientation: formData.character_orientation,
        mode: formData.mode,
        duration: formData.duration ? String(formData.duration) : undefined
      }
    } else if (m === 'v3-0-motion-control') {
      const motionDuration = Number(formData.duration)
      if (!Number.isFinite(motionDuration) || motionDuration <= 0) {
        showError('Duration from uploaded video is required')
        return
      }
      body = {
        model: 'kling-3.0-motion-control',
        prompt: (formData.prompt || '').trim() || undefined,
        inputUrls: formData.input_urls,
        videoUrls: formData.video_urls,
        duration: Math.ceil(motionDuration),
        mode: (formData.mode === 'pro' || formData.mode === 'std') ? formData.mode : 'std',
        characterOrientation: formData.character_orientation || 'video',
        backgroundSource: formData.background_source || 'input_video'
      }
    } else if (m === 'ai-avatar-standard' || m === 'ai-avatar-pro') {
      body = {
        model: m === 'ai-avatar-standard' ? 'kling-ai-avatar-standard' : 'kling-ai-avatar-pro',
        imageUrl: formData.image_url,
        audioUrl: formData.audio_url,
        prompt: (formData.prompt || '').trim()
      }
    } else if (m === 'v3-0-video') {
      const multiShots = !!formData.v3_multi_shots
      body = {
        model: 'kling-3.0-video',
        mode: formData.kling_mode,
        multiShots,
        sound: multiShots ? true : !!formData.sound
      }
      if (multiShots) {
        const isV3ElementValid = (el) => {
          if (!el) return false
          const name = (el.name || '').trim()
          const desc = (el.description || '').trim()
          const urls = el.element_input_urls || []
          return !!name && !!desc && (urls.length === 0 || (urls.length >= 2 && urls.length <= 50))
        }
        const shotElements = (formData.v3_multi_prompt || []).map(s => s.element).filter(isV3ElementValid)
        body.multiPrompt = formData.v3_multi_prompt.map(sh => ({
          prompt: (sh.prompt || '').trim(),
          duration: Number(sh.duration) || 3,
          elementName: isV3ElementValid(sh.element) ? (sh.element.name || '').trim() : null
        })).filter(sh => sh.prompt.length > 0)
        const totalDur = body.multiPrompt.reduce((s, sh) => s + sh.duration, 0)
        body.duration = String(totalDur)
        if (formData.kling_image_urls?.length > 0) body.imageUrls = [formData.kling_image_urls[0]]
        body.klingElements = shotElements.length > 0 ? shotElements.map(el => {
          const urls = el.element_input_urls || []
          return {
            name: (el.name || '').trim(),
            description: (el.description || '').trim(),
            elementInputUrls: urls.length >= 2 && urls.length <= 50 ? urls : []
          }
        }) : []
      } else {
        const sh = formData.v3_multi_prompt[0]
        body.prompt = (sh?.prompt || '').trim()
        body.duration = String(sh?.duration ?? 5)
        const startUrl = formData.kling_image_urls?.[0]
        const endUrl = formData.kling_end_frame_url
        if (startUrl) body.imageUrls = endUrl ? [startUrl, endUrl] : [startUrl]
        if (!startUrl && formData.v3_aspect_ratio) body.aspectRatio = formData.v3_aspect_ratio
        const el = sh?.element
        const singleElValid = el && (el.name || '').trim() && (el.description || '').trim() && ((el.element_input_urls || []).length === 0 || ((el.element_input_urls || []).length >= 2 && (el.element_input_urls || []).length <= 50))
        if (singleElValid) {
          const urls = el.element_input_urls || []
          body.klingElements = [{
            name: (el.name || '').trim(),
            description: (el.description || '').trim(),
            elementInputUrls: urls.length >= 2 && urls.length <= 50 ? urls : []
          }]
        }
      }
    } else if (m === '3-0-omni-transformation') {
      const srcVideo = (formData.omni_trans_video_urls || [])[0]
      const hasImages = (formData.omni_trans_image_urls || []).length > 0
      body = {
        model: 'kling-3.0-omni-transformation',
        prompt: (formData.prompt || '').trim(),
        videoUrls: srcVideo ? [srcVideo] : [],
        duration: String(omniTransBillSec.value),
        resolution: formData.omni_resolution,
        audio: false
      }
      if (hasImages) {
        body.imageUrls = [...formData.omni_trans_image_urls]
        body.aspectRatio = formData.omni_aspect_ratio
      } else {
        body.aspectRatio = 'auto'
      }
      const transValidElements = (formData.omni_elements || []).filter(el => (el.name || '').trim() && (el.description || '').trim())
      if (transValidElements.length) {
        body.elements = transValidElements.map(el => ({
          name: (el.name || '').trim(),
          description: (el.description || '').trim(),
          elementInputUrls: (el.element_input_urls || []).filter(Boolean)
        }))
      }
    } else if (isOmniMode.value) {
      const customizeMultiShots = formData.omni_shot_mode === OMNI_CUSTOM
      const preferMultiShots = formData.omni_shot_mode === OMNI_SMART
      const hasRefVideo = m === '3-0-omni-reference-to-video' && (formData.omni_ref_video_urls || []).length > 0
      body = {
        model: omniModelKeyByMode[m],
        prompt: (formData.prompt || '').trim(),
        duration: Number(formData.omni_duration) || 5,
        resolution: formData.omni_resolution,
        audio: !!formData.omni_audio,
        customizeMultiShots,
        preferMultiShots
      }
      if (m === '3-0-omni-text-to-video') {
        body.aspectRatio = formData.omni_aspect_ratio
      } else if (m === '3-0-omni-image-to-video') {
        body.imageUrls = [...(formData.omni_image_urls || [])]
        body.aspectRatio = customizeMultiShots ? formData.omni_aspect_ratio : 'auto'
      } else if (m === '3-0-omni-reference-to-video') {
        if ((formData.omni_ref_image_urls || []).length) body.imageUrls = [...formData.omni_ref_image_urls]
        if ((formData.omni_ref_video_urls || []).length) body.videoUrls = [...formData.omni_ref_video_urls]
        if (!hasRefVideo) body.aspectRatio = formData.omni_aspect_ratio
      }
      if (customizeMultiShots) {
        body.multiPrompt = (formData.omni_multi_prompt || []).map(sh => ({
          prompt: (sh.prompt || '').trim(),
          duration: Number(sh.duration) || 1
        })).filter(sh => sh.prompt.length > 0)
      }
      const omniValidElements = (formData.omni_elements || []).filter(el => (el.name || '').trim() && (el.description || '').trim())
      if (omniValidElements.length) {
        body.elements = omniValidElements.map(el => ({
          name: (el.name || '').trim(),
          description: (el.description || '').trim(),
          elementInputUrls: (el.element_input_urls || []).filter(Boolean)
        }))
      }
    } else if (m === '4-0-flash-keyframe-to-video') {
      body = {
        model: flashModelKeyByMode[m],
        prompt: (formData.prompt || '').trim(),
        duration: Number(formData.flash_duration) || 5,
        resolution: formData.flash_resolution
      }
      if (formData.flash_first_frame_url) {
        body.firstFrameUrl = formData.flash_first_frame_url
      } else if (formData.flash_aspect_ratio && formData.flash_aspect_ratio !== 'auto') {
        body.aspectRatio = formData.flash_aspect_ratio
      }
    } else if (m === '4-0-flash-reference-to-video') {
      body = {
        model: flashModelKeyByMode[m],
        prompt: (formData.prompt || '').trim(),
        duration: Number(formData.flash_duration) || 5,
        resolution: formData.flash_resolution,
        aspectRatio: formData.flash_aspect_ratio || 'auto'
      }
      if ((formData.flash_ref_image_urls || []).length) body.imageUrls = [...formData.flash_ref_image_urls]
      if ((formData.flash_ref_video_urls || []).length) {
        body.videoUrls = [...formData.flash_ref_video_urls]
        body.keepOriginalSound = !!formData.flash_keep_original_sound
      }
      const flashValidElements = (formData.flash_elements || []).filter(el => (el.name || '').trim() && (el.description || '').trim())
      if (flashValidElements.length) {
        body.elements = flashValidElements.map(el => ({
          name: (el.name || '').trim(),
          description: (el.description || '').trim(),
          elementInputUrls: (el.element_input_urls || []).filter(Boolean)
        }))
      }
    } else if (m === '4-0-keyframe-to-video') {
      body = {
        model: kling40ModelKeyByMode[m],
        prompt: (formData.prompt || '').trim(),
        duration: Number(formData.k40_duration) || 5,
        resolution: formData.k40_resolution,
        dynamicRange: formData.k40_dynamic_range || 'sdr'
      }
      if (formData.k40_first_frame_url) body.firstFrameUrl = formData.k40_first_frame_url
      if ((formData.k40_keyframe_urls || []).length) body.keyframeUrls = [...formData.k40_keyframe_urls]
      if (formData.k40_last_frame_url) body.lastFrameUrl = formData.k40_last_frame_url
      // aspectRatio 仅在未提供首帧时生效
      if (!formData.k40_first_frame_url && formData.k40_aspect_ratio && formData.k40_aspect_ratio !== 'auto') {
        body.aspectRatio = formData.k40_aspect_ratio
      }
    } else if (m === '4-0-reference-to-video') {
      body = {
        model: kling40ModelKeyByMode[m],
        prompt: (formData.prompt || '').trim(),
        duration: Number(formData.k40_duration) || 5,
        resolution: formData.k40_resolution,
        dynamicRange: formData.k40_dynamic_range || 'sdr',
        aspectRatio: formData.k40_aspect_ratio || 'auto'
      }
      if ((formData.k40_ref_image_urls || []).length) body.imageUrls = [...formData.k40_ref_image_urls]
      if ((formData.k40_ref_video_urls || []).length) {
        body.videoUrls = [...formData.k40_ref_video_urls]
        body.keepOriginalSound = !!formData.k40_keep_original_sound
      }
      const k40ValidElements = (formData.k40_elements || []).filter(el => (el.name || '').trim() && (el.description || '').trim())
      if (k40ValidElements.length) {
        body.elements = k40ValidElements.map(el => {
          const item = {
            name: (el.name || '').trim(),
            description: (el.description || '').trim(),
            elementInputUrls: (el.element_input_urls || []).filter(Boolean)
          }
          if (el.voice_url) item.voiceUrl = el.voice_url
          return item
        })
      }
      const k40ValidVoices = (formData.k40_voices || []).filter(v => (v.name || '').trim() && v.audio_url)
      if (k40ValidVoices.length) {
        body.voices = k40ValidVoices.map(v => ({ name: (v.name || '').trim(), audioUrl: v.audio_url }))
      }
    } else if (m === '4-0-image') {
      body = {
        model: 'kling-4-0-image',
        prompt: (formData.prompt || '').trim(),
        mode: formData.k40img_mode,
        resolution: formData.k40img_resolution,
        aspectRatio: formData.k40img_aspect_ratio || 'auto',
        count: String(formData.k40img_count || '1')
      }
      if ((formData.k40img_image_urls || []).length) body.imageUrls = [...formData.k40img_image_urls]
      const k40ImgValidElements = (formData.k40img_elements || []).filter(el => (el.name || '').trim() && (el.description || '').trim())
      if (k40ImgValidElements.length) {
        body.elements = k40ImgValidElements.map(el => ({
          name: (el.name || '').trim(),
          description: (el.description || '').trim(),
          elementInputUrls: (el.element_input_urls || []).filter(Boolean)
        }))
      }
    }
    const data = await post(apiPath, body)
    const rid = data?.recordId ?? data?.data?.recordId ?? data?.data?.id ?? data?.id
    if (rid) {
      const target = (modeTabToPath[m] || '/home/kling/v2-5-turbo-image-to-video-pro') + '?record-id=' + encodeURIComponent(rid)
      detailData.value = null
      result.value = null
      await router.push(target)
      return
    }
    if (m === '4-0-image') {
      const urls = pickDetailImageUrls(data)
      result.value = urls.length ? { imageUrls: urls, imageUrl: urls[0] } : data
    } else {
      const url = data?.videoUrl ?? data?.outputUrl ?? (Array.isArray(data?.outputUrls) && data.outputUrls?.length ? data.outputUrls[0] : null)
      result.value = url ? { videoUrl: url } : data
    }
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
    a.download = `kling-video-${Date.now()}.mp4`
    a.click()
  }
}

function downloadImageAsset(url, idx) {
  if (!url) return
  const a = document.createElement('a')
  a.href = url
  a.download = `kling-image-${Date.now()}-${(idx || 0) + 1}.png`
  a.click()
}

watch(() => route.path, (path) => {
  const next = pathToMode[path]
  if (next && mode.value !== next) {
    mode.value = next
    if (next === 'v3-0-motion-control' && (formData.mode !== 'std' && formData.mode !== 'pro')) formData.mode = 'std'
    if (next === 'v2-6-motion-control' && (formData.mode !== '720p' && formData.mode !== '1080p')) formData.mode = '720p'
  }
}, { immediate: true })
watch(mode, (m) => {
  const path = modeTabToPath[m]
  if (path && route.path !== path) router.replace(path)
})
</script>

<style scoped>
.kling-tool {
  --shot-text-min-h: 80px;
  --shot-text-w: 100%;
  --duration-h: 24px;
  width: 100%; height: 100%; padding: 20px; background: #fff; border-radius: 16px; box-shadow: 0 4px 20px rgba(0,0,0,0.08); display: flex; flex-direction: column;
}
.tool-header { display: flex; align-items: center; gap: 16px; margin-bottom: 24px; padding-bottom: 16px; border-bottom: 1px solid #e2e8f0; }
.tool-avatar { width: 48px; height: 48px; border-radius: 12px; overflow: hidden; flex-shrink: 0; }
.tool-avatar img { width: 100%; height: 100%; object-fit: cover; }
.tool-details h3 { margin: 0 0 4px 0; font-size: 20px; font-weight: 600; color: var(--flux-foreground); }
.tool-details p { margin: 0; font-size: 13px; color: #6b7280; line-height: 1.5; }
.mode-tabs-wrap { padding-bottom: 20px; border-bottom: 1px solid #e2e8f0; margin-bottom: 20px; }
.mode-tabs { display: flex; flex-wrap: wrap; gap: 8px; }
.mode-tab { padding: 9px 14px; border: 1px solid #e2e8f0; background: #fff; color: #64748b; border-radius: 8px; cursor: pointer; font-size: 14px; display: flex; align-items: center; gap: 6px; transition: all 0.3s ease; }
.mode-tab:hover { border-color: #3b82f6; color: #3b82f6; }
.mode-tab.active { background: #3b82f6; color: #fff; border-color: #3b82f6; }
.main-content { display: flex; flex: 1; min-height: 0; gap: 20px; }
.config-panel { width: 35%; background: #f8fafc; border-radius: 12px; padding: 20px; border: 1px solid #e2e8f0; display: flex; flex-direction: column; min-height: 0; }
.config-header { margin-bottom: 20px; padding-bottom: 12px; border-bottom: 1px solid #e2e8f0; }
.config-header h4 { margin: 0; font-size: 18px; font-weight: 600; color: var(--flux-foreground); }
.config-fieldset { border: none; margin: 0; padding: 0; }
.config-form { display: flex; flex-direction: column; gap: 16px; flex: 1; overflow-y: auto; }
.form-group { display: flex; flex-direction: column; gap: 6px; margin-bottom: 24px; }
.form-label { font-size: 14px; font-weight: 500; color: var(--flux-muted); }
.required { color: #ef4444; }
.form-input { width: 100%; padding: 10px 12px; border: 1px solid #d1d5db; border-radius: 8px; font-size: 14px; box-sizing: border-box; }
.form-input:focus { outline: none; border-color: #3b82f6; }
.duration-range { width: 100%; accent-color: var(--flux-primary); cursor: pointer; }
.form-hint { font-size: 12px; color: #6b7280; }
.char-count { font-size: 12px; color: #6b7280; text-align: right; }
.tab-group { display: flex; gap: 8px; flex-wrap: wrap; }
.tab-option { flex: 1; min-width: 60px; padding: 10px 12px; border: 2px solid var(--flux-border); border-radius: 8px; background: var(--flux-input-bg); color: var(--flux-muted); cursor: pointer; font-size: 13px; font-weight: 500; display: flex; align-items: center; justify-content: center; }
.tab-option:hover { background: rgba(59, 130, 246, 0.05); border-color: #3b82f6; color: #3b82f6; }
.tab-option.active { border-color: #3b82f6; background: #3b82f6; color: #fff; }
.file-input-hidden { position: absolute; opacity: 0; width: 0; height: 0; }
.upload-area { padding: 12px; border: 1px dashed #d1d5db; border-radius: 8px; background: #f9fafb; cursor: pointer; font-size: 14px; color: #6b7280; }
.upload-area:hover { border-color: #3b82f6; color: #3b82f6; }
.form-actions { margin-top: 24px; padding-bottom: 20px; }
.btn-primary { width: 100%; padding: 16px; background: linear-gradient(135deg, #3b82f6, #1d4ed8); color: #fff; border: none; border-radius: 12px; font-size: 16px; font-weight: 600; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 8px; }
.btn-primary:hover:not(:disabled) { transform: translateY(-2px); box-shadow: 0 8px 25px rgba(59,130,246,0.3); }
.btn-primary:disabled { opacity: 0.6; cursor: not-allowed; transform: none; }
.price-tag { font-size: 15px; opacity: 0.8; margin-left: 4px; }
.motion-price-hint { font-size: 12px; color: #6b7280; margin-bottom: 8px; }
.kling-video-upload { margin-top: 4px; }
.kling-video-trigger { position: relative; border: 1px dashed #d1d5db; border-radius: 8px; padding: 12px; background: #f9fafb; cursor: pointer; }
.kling-video-file-input { position: absolute; opacity: 0; inset: 0; cursor: pointer; }
.kling-video-trigger-inner { display: flex; flex-direction: column; align-items: center; gap: 8px; color: #6b7280; }
.kling-video-trigger-inner i { font-size: 20px; color: #3b82f6; }
.kling-video-trigger-inner span { font-size: 14px; font-weight: 500; }
.kling-video-trigger-inner small { font-size: 12px; color: #9ca3af; }
.kling-video-uploading { margin-top: 8px; font-size: 14px; color: #4b5563; display: flex; align-items: center; gap: 6px; }
.kling-video-display { margin-top: 12px; }
.kling-video-preview-wrap { border-radius: 8px; overflow: hidden; border: 1px solid #e5e7eb; background: #000; }
.kling-video-preview { width: 100%; height: auto; display: block; }
.result-panel { width: 65%; background: #fff; border-radius: 12px; padding: 20px; border: 1px solid #e2e8f0; min-height: 400px; display: flex; flex-direction: column; }
.empty-state { display: flex; flex-direction: column; align-items: center; justify-content: center; flex: 1; text-align: center; color: #6b7280; gap: 16px; }
.empty-state h4 { margin: 0; font-size: 18px; color: var(--flux-foreground); }
.video-result { display: flex; flex-direction: column; gap: 16px; }
.video-player { background: #000; border-radius: 8px; overflow: hidden; }
.video-element { width: 100%; height: auto; display: block; }
.video-actions { display: flex; gap: 8px; }
.image-result { display: flex; flex-direction: column; gap: 16px; }
.image-grid { width: 100%; display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap: 12px; }
.image-grid-item { border: 1px solid #e2e8f0; border-radius: 10px; padding: 8px; background: #fff; }
.image-element { width: 100%; height: auto; border-radius: 8px; display: block; }
.image-item-actions { margin-top: 8px; }
.tab-option.disabled { opacity: 0.4; cursor: not-allowed; }
.action-btn { background: var(--flux-card); color: var(--flux-muted); border: 1px solid var(--flux-border); padding: 8px 12px; border-radius: 6px; font-size: 12px; cursor: pointer; display: flex; align-items: center; gap: 4px; }
.action-btn:hover { background: #e5e7eb; }
.v3-shot-element { margin-top: 12px; padding-top: 12px; border-top: 1px dashed #e5e7eb; display: flex; flex-direction: column; gap: 8px; }
.shot-element-label { font-size: 13px; font-weight: 600; color: var(--flux-foreground); margin-bottom: 4px; }
.shot-text-desc { min-height: 56px; resize: vertical; }
.add-element-btn { align-self: flex-start; }
/* shots list (Sora pro-storyboard style) */
.shots-list { display: flex; flex-direction: column; gap: 16px; }
.shot-card { background: #f8fafc; border: 1px solid #e5e7eb; border-radius: 8px; padding: 12px; }
.shot-title { font-size: 13px; font-weight: 600; color: var(--flux-foreground); margin-bottom: 8px; }
.shot-text { width: var(--shot-text-w); padding: 10px 12px; border: 1px solid #d1d5db; border-radius: 8px; font-size: 14px; resize: vertical; min-height: var(--shot-text-min-h); box-sizing: border-box; }
.shot-text:focus { outline: none; border-color: #3b82f6; box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1); }
.shot-footer { display: flex; justify-content: space-between; align-items: center; margin-top: 10px; }
.duration-input { display: inline-flex; align-items: center; gap: 6px; }
.duration-field { min-width: 60px; height: var(--duration-h); padding: 4px 8px; border: 1px solid #d1d5db; border-radius: 6px; font-size: 12px; box-sizing: border-box; }
.duration-field.duration-select { cursor: pointer; }
.duration-s { display: inline-block; padding: 3px 4px; background: #eef2ff; color: #475569; border-radius: 6px; font-size: 9px; }
.shot-delete { border: 1px solid #ef4444; background: #fff1f2; color: #ef4444; border-radius: 6px; font-size: 12px; padding: 6px 10px; cursor: pointer; }
.shot-delete:hover { background: #ffe4e6; }
.add-shot { margin-top: 8px; border: 1px dashed #3b82f6; background: #f0f7ff; color: #1d4ed8; border-radius: 8px; padding: 8px 12px; font-size: 13px; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 6px; }
.add-shot:hover { background: #e0efff; }
.k40-voice-btn { display: inline-flex; align-items: center; gap: 6px; position: relative; overflow: hidden; }
.k40-voice-btn i { color: #3b82f6; }
.btn-secondary { padding: 8px 12px; border: 1px solid #e2e8f0; border-radius: 6px; background: #fff; color: #64748b; font-size: 13px; cursor: pointer; }
.btn-secondary:hover { border-color: #3b82f6; color: #3b82f6; }
.detail-failure-state, .detail-loading-state { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 16px; padding: 40px; text-align: center; }
.detail-ref-urls {
  margin-bottom: 12px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  width: 100%;
}
.detail-ref-urls-links { display: flex; flex-wrap: wrap; gap: 10px; }
.detail-ref-link { font-size: 13px; color: #3b82f6; text-decoration: none; }
.detail-ref-link:hover { text-decoration: underline; }
.detail-ref-video { width: 100%; max-height: 240px; border-radius: 8px; background: #000; }
.detail-ref-audio { width: 100%; margin-top: 4px; }
.detail-spinner { font-size: 48px; color: #3b82f6; }
.detail-failure-state .failure-icon { font-size: 56px; color: #ef4444; }
@media (max-width: 1024px) { .main-content { flex-direction: column; } .config-panel, .result-panel { width: 100%; } }
</style>
