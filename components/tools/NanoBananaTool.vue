<template>
  <div class="nano-banana-tool">
    <!-- Tool Header -->
    <div class="tool-header">
      <div class="header-left">
        <div class="tool-icon">
          <img src="/tools-logo/NanoBanana.png?v=20260319b" alt="Nano Banana" />
        </div>
        <div class="tool-info">
          <h3>Nano Banana</h3>
          <p class="tool-description">Nano Banana on FuseAITools is Google's Gemini Flash Image suite—v1 (Text to Image, Image to Image, Pro Generate), v2 (Nano Banana 2 with 20k prompts and optional 0–14 images), and <strong>v3</strong> (unified generation up to 8K plus layer decomposition, object segmentation, and upscale). Pair with Seedream for ByteDance image workflows.</p>
        </div>
      </div>
    </div>

    <!-- Function Selection Section：样式与 Ideogram mode-tabs 一致 -->
    <div class="mode-tabs-wrap">
      <div class="mode-tabs">
        <div
          v-for="func in functionOptions"
          :key="func.id"
          class="mode-tab"
          :class="{ active: activeTab === func.id }"
          @click="goToNanoBananaTab(func.id)"
        >
          <i :class="func.icon"></i>
          <span>{{ func.description }}</span>
        </div>
      </div>
    </div>

    <!-- Main Content Area: Left (1/3) and Right (2/3) -->
    <div class="main-content">
      <!-- Left: Parameter Configuration Panel -->
      <div class="config-panel">
        <div class="config-header">
          <h4 class="panel-title">{{ configHeaderTitle }}</h4>
        </div>

        <!-- Nano Banana Form（仅 Text to Image） -->
        <form v-if="activeTab === 'nano-banana'" class="config-form" @submit.prevent="generateImage">
          <fieldset class="config-fieldset" :disabled="isGenerating || isDetailView">
          <!-- 提示词输入 -->
          <div class="form-group">
            <label>Prompt *</label>
            <textarea
              v-model="formData.prompt"
              :placeholder="getPromptPlaceholder()"
              rows="4"
              maxlength="5000"
              class="form-input"
              required
            ></textarea>
            <div class="char-count">{{ formData.prompt.length }}/5000</div>
            <div class="input-hint">{{ getPromptHint() }}</div>
          </div>

          <!-- 输出格式选择 -->
          <div class="form-group">
            <label>Output Format</label>
            <div class="tab-group">
              <div 
                class="tab-option"
                :class="{ active: formData.output_format === 'png' }"
                @click="formData.output_format = 'png'"
              >
                  <i class="fas fa-file-image"></i>
                <span>PNG</span>
              </div>
              <div 
                class="tab-option"
                :class="{ active: formData.output_format === 'jpeg' }"
                @click="formData.output_format = 'jpeg'"
              >
                  <i class="fas fa-file-image"></i>
                <span>JPEG</span>
              </div>
            </div>
          </div>

          <!-- 图像尺寸选择 -->
          <div class="form-group">
            <label>Image Size</label>
            <div class="tab-group">
              <div 
                class="tab-option"
                :class="{ active: formData.image_size === '1:1' }"
                @click="formData.image_size = '1:1'"
              >
                  <i class="fas fa-square"></i>
                <span>1:1</span>
              </div>
              <div 
                class="tab-option"
                :class="{ active: formData.image_size === '9:16' }"
                @click="formData.image_size = '9:16'"
              >
                  <i class="fas fa-mobile-alt"></i>
                <span>9:16</span>
              </div>
              <div 
                class="tab-option"
                :class="{ active: formData.image_size === '16:9' }"
                @click="formData.image_size = '16:9'"
              >
                  <i class="fas fa-desktop"></i>
                <span>16:9</span>
              </div>
              <div 
                class="tab-option"
                :class="{ active: formData.image_size === '3:4' }"
                @click="formData.image_size = '3:4'"
              >
                  <i class="fas fa-mobile-alt"></i>
                <span>3:4</span>
              </div>
              <div 
                class="tab-option"
                :class="{ active: formData.image_size === '4:3' }"
                @click="formData.image_size = '4:3'"
              >
                  <i class="fas fa-square"></i>
                <span>4:3</span>
              </div>
              <div 
                class="tab-option"
                :class="{ active: formData.image_size === '3:2' }"
                @click="formData.image_size = '3:2'"
              >
                  <i class="fas fa-rectangle-wide"></i>
                <span>3:2</span>
              </div>
              <div 
                class="tab-option"
                :class="{ active: formData.image_size === '2:3' }"
                @click="formData.image_size = '2:3'"
              >
                  <i class="fas fa-mobile-alt"></i>
                <span>2:3</span>
              </div>
              <div 
                class="tab-option"
                :class="{ active: formData.image_size === '5:4' }"
                @click="formData.image_size = '5:4'"
              >
                  <i class="fas fa-rectangle-wide"></i>
                <span>5:4</span>
              </div>
              <div 
                class="tab-option"
                :class="{ active: formData.image_size === '4:5' }"
                @click="formData.image_size = '4:5'"
              >
                  <i class="fas fa-mobile-alt"></i>
                <span>4:5</span>
              </div>
              <div 
                class="tab-option"
                :class="{ active: formData.image_size === '21:9' }"
                @click="formData.image_size = '21:9'"
              >
                  <i class="fas fa-tv"></i>
                <span>21:9</span>
              </div>
              <div 
                class="tab-option"
                :class="{ active: formData.image_size === 'auto' }"
                @click="formData.image_size = 'auto'"
              >
                  <i class="fas fa-magic"></i>
                <span>auto</span>
              </div>
            </div>
          </div>

          <!-- 生成按钮 -->
          <button type="submit" :disabled="isGenerating || !canGenerate" class="generate-btn">
            <i v-if="isGenerating" class="fas fa-spinner fa-spin"></i>
            <i v-else class="fas fa-magic"></i>
            {{ isGenerating ? 'Generating...' : 'Generate Image' }}
            <span v-if="nanoBananaPriceText" class="price-tag">{{ nanoBananaPriceText }}</span>
          </button>
          </fieldset>
        </form>

        <!-- Nano Banana Edit Form（Image to Image） -->
        <form v-if="activeTab === 'nano-banana-edit'" class="config-form" @submit.prevent="generateImageEdit">
          <fieldset class="config-fieldset" :disabled="isGenerating || isDetailView">
          <div class="form-group">
            <label>Upload Image * (1-10)</label>
            <UploadImage :readonly="isDetailView"
              ref="editImageUploadRef"
              input-id="nano-banana-edit-image-upload"
              label=""
              upload-icon="fas fa-cloud-upload-alt"
              upload-text="Click to upload image"
              upload-hint="Supports JPG, PNG, WEBP formats, maximum 10MB"
              additional-hint="Upload images to edit, up to 10 images"
              theme-color="#667eea"
              :max-files="10"
              :max-file-size="10 * 1024 * 1024"
              accept="image/jpeg,image/png,image/webp"
              :multiple="true"
              @update:files="handleEditImageUpdate"
            />
            <div v-if="isUploadingEdit" class="uploading-hint">
              <i class="fas fa-spinner fa-spin"></i> Uploading images...
            </div>
            <div v-if="isDetailView && editFormData.image_urls.length" class="detail-ref-urls">
              <span class="form-label">Input images (this task)</span>
              <div class="detail-ref-urls-links">
                <a
                  v-for="(u, idx) in editFormData.image_urls"
                  :key="'nb-edit-' + idx"
                  :href="u"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="detail-ref-link"
                >Image {{ idx + 1 }}</a>
              </div>
            </div>
          </div>
          <div class="form-group">
            <label>Prompt *</label>
            <textarea
              v-model="editFormData.prompt"
              placeholder="Describe the edits you want to make to the image..."
              rows="4"
              maxlength="5000"
              class="form-input"
              required
            ></textarea>
            <div class="char-count">{{ editFormData.prompt.length }}/5000</div>
          </div>
          <div class="form-group">
            <label>Output Format</label>
            <div class="tab-group">
              <div class="tab-option" :class="{ active: editFormData.output_format === 'png' }" @click="editFormData.output_format = 'png'">
                <i class="fas fa-file-image"></i><span>PNG</span>
              </div>
              <div class="tab-option" :class="{ active: editFormData.output_format === 'jpeg' }" @click="editFormData.output_format = 'jpeg'">
                <i class="fas fa-file-image"></i><span>JPEG</span>
              </div>
            </div>
          </div>
          <div class="form-group">
            <label>Image Size</label>
            <div class="tab-group">
              <div class="tab-option" :class="{ active: editFormData.image_size === '1:1' }" @click="editFormData.image_size = '1:1'"><i class="fas fa-square"></i><span>1:1</span></div>
              <div class="tab-option" :class="{ active: editFormData.image_size === '9:16' }" @click="editFormData.image_size = '9:16'"><i class="fas fa-mobile-alt"></i><span>9:16</span></div>
              <div class="tab-option" :class="{ active: editFormData.image_size === '16:9' }" @click="editFormData.image_size = '16:9'"><i class="fas fa-desktop"></i><span>16:9</span></div>
              <div class="tab-option" :class="{ active: editFormData.image_size === '3:4' }" @click="editFormData.image_size = '3:4'"><i class="fas fa-mobile-alt"></i><span>3:4</span></div>
              <div class="tab-option" :class="{ active: editFormData.image_size === '4:3' }" @click="editFormData.image_size = '4:3'"><i class="fas fa-square"></i><span>4:3</span></div>
              <div class="tab-option" :class="{ active: editFormData.image_size === '3:2' }" @click="editFormData.image_size = '3:2'"><i class="fas fa-rectangle-wide"></i><span>3:2</span></div>
              <div class="tab-option" :class="{ active: editFormData.image_size === '2:3' }" @click="editFormData.image_size = '2:3'"><i class="fas fa-mobile-alt"></i><span>2:3</span></div>
              <div class="tab-option" :class="{ active: editFormData.image_size === '5:4' }" @click="editFormData.image_size = '5:4'"><i class="fas fa-rectangle-wide"></i><span>5:4</span></div>
              <div class="tab-option" :class="{ active: editFormData.image_size === '4:5' }" @click="editFormData.image_size = '4:5'"><i class="fas fa-mobile-alt"></i><span>4:5</span></div>
              <div class="tab-option" :class="{ active: editFormData.image_size === '21:9' }" @click="editFormData.image_size = '21:9'"><i class="fas fa-tv"></i><span>21:9</span></div>
              <div class="tab-option" :class="{ active: editFormData.image_size === 'auto' }" @click="editFormData.image_size = 'auto'"><i class="fas fa-magic"></i><span>auto</span></div>
            </div>
          </div>
          <button type="submit" :disabled="isGenerating || !canGenerateEdit" class="generate-btn">
            <i v-if="isGenerating" class="fas fa-spinner fa-spin"></i>
            <i v-else class="fas fa-images"></i>
            {{ isGenerating ? 'Generating...' : 'Generate from Image' }}
            <span v-if="nanoBananaEditPriceText" class="price-tag">{{ nanoBananaEditPriceText }}</span>
          </button>
          </fieldset>
        </form>

        <!-- Nano Banana Pro Form -->
        <form v-if="activeTab === 'nano-banana-pro'" class="config-form" @submit.prevent="generateImagePro">
          <fieldset class="config-fieldset" :disabled="isGenerating || isDetailView">
          <!-- 提示词输入 -->
          <div class="form-group">
            <label>Prompt *</label>
            <textarea
              v-model="proFormData.prompt"
              placeholder="A text description of the image you want to generate"
              rows="6"
              maxlength="5000"
              class="form-input"
              required
            ></textarea>
            <div class="char-count">{{ proFormData.prompt.length }}/5000</div>
            <div class="input-hint">Provide detailed image description, supports up to 5000 characters</div>
          </div>

          <!-- 图片上传（必填 1-10 张） -->
          <div class="form-group">
            <label>Input Images * (1-10)</label>
            <UploadImage :readonly="isDetailView"
              ref="proImageUploadRef"
              input-id="nano-banana-pro-image-upload"
              label=""
              upload-icon="fas fa-cloud-upload-alt"
              upload-text="Click to upload images"
              upload-hint="Supports JPG, PNG, WEBP formats, maximum 30MB per image"
              additional-hint="Upload up to 8 images as reference or for transformation"
              theme-color="#667eea"
              :max-files="8"
              :max-file-size="30 * 1024 * 1024"
              accept="image/jpeg,image/png,image/webp"
              :multiple="true"
              @update:files="handleProImageUpdate"
            />
            <div v-if="isUploadingPro" class="uploading-hint">
              <i class="fas fa-spinner fa-spin"></i> Uploading images...
            </div>
            <div v-if="isDetailView && proFormData.image_input.length" class="detail-ref-urls">
              <span class="form-label">Input images (this task)</span>
              <div class="detail-ref-urls-links">
                <a
                  v-for="(u, idx) in proFormData.image_input"
                  :key="'nb-pro-' + idx"
                  :href="u"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="detail-ref-link"
                >Image {{ idx + 1 }}</a>
              </div>
            </div>
          </div>

          <!-- 宽高比选择 -->
          <div class="form-group">
            <label>Aspect Ratio</label>
            <div class="tab-group">
              <div 
                v-for="ratio in aspectRatios"
                :key="ratio"
                class="tab-option"
                :class="{ active: proFormData.aspect_ratio === ratio }"
                @click="proFormData.aspect_ratio = ratio"
              >
                <span>{{ ratio }}</span>
              </div>
            </div>
          </div>

          <!-- 分辨率选择 -->
          <div class="form-group">
            <label>Resolution</label>
            <div class="tab-group">
              <div 
                v-for="res in resolutions"
                :key="res"
                class="tab-option"
                :class="{ active: proFormData.resolution === res }"
                @click="proFormData.resolution = res"
              >
                <span>{{ res }}</span>
              </div>
            </div>
          </div>

          <!-- 输出格式选择 -->
          <div class="form-group">
            <label>Output Format</label>
            <div class="tab-group">
              <div 
                class="tab-option"
                :class="{ active: proFormData.output_format === 'png' }"
                @click="proFormData.output_format = 'png'"
              >
                  <i class="fas fa-file-image"></i>
                <span>PNG</span>
              </div>
              <div 
                class="tab-option"
                :class="{ active: proFormData.output_format === 'jpeg' }"
                @click="proFormData.output_format = 'jpeg'"
              >
                  <i class="fas fa-file-image"></i>
                <span>JPEG</span>
              </div>
            </div>
          </div>

          <!-- 生成按钮 -->
          <button type="submit" :disabled="isGenerating || !canGeneratePro" class="generate-btn">
            <i v-if="isGenerating" class="fas fa-spinner fa-spin"></i>
            <i v-else class="fas fa-magic"></i>
            {{ isGenerating ? 'Generating...' : 'Generate Image' }}
            <span v-if="nanoBananaProPriceText" class="price-tag">{{ nanoBananaProPriceText }}</span>
          </button>
          </fieldset>
        </form>

        <!-- Nano Banana 2 Form -->
        <form v-if="activeTab === 'nano-banana-2'" class="config-form" @submit.prevent="generateImageV2">
          <fieldset class="config-fieldset" :disabled="isGenerating || isDetailView">
          <div class="form-group">
            <label>Prompt *</label>
            <textarea
              v-model="nano2FormData.prompt"
              placeholder="Prompt for Nano Banana 2"
              rows="6"
              maxlength="20000"
              class="form-input"
              required
            ></textarea>
            <div class="char-count">{{ nano2FormData.prompt.length }}/20000</div>
          </div>
          <div class="form-group">
            <label>Input Images (optional, 0-14)</label>
            <UploadImage :readonly="isDetailView"
              ref="nano2ImageUploadRef"
              input-id="nano-banana-2-image-upload"
              label=""
              upload-icon="fas fa-cloud-upload-alt"
              upload-text="Click to upload images"
              upload-hint="JPEG, PNG, WEBP, max 30MB each"
              additional-hint="Optional image input, up to 14 images"
              theme-color="#667eea"
              :max-files="14"
              :max-file-size="30 * 1024 * 1024"
              accept="image/jpeg,image/png,image/webp"
              :multiple="true"
              @update:files="handleNano2ImageUpdate"
            />
            <div v-if="isUploadingNano2" class="uploading-hint">
              <i class="fas fa-spinner fa-spin"></i> Uploading images...
            </div>
            <div v-if="isDetailView && nano2FormData.image_input.length" class="detail-ref-urls">
              <span class="form-label">Input images (this task)</span>
              <div class="detail-ref-urls-links">
                <a
                  v-for="(u, idx) in nano2FormData.image_input"
                  :key="'nb2-' + idx"
                  :href="u"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="detail-ref-link"
                >Image {{ idx + 1 }}</a>
              </div>
            </div>
          </div>
          <div class="form-group">
            <label>Aspect Ratio</label>
            <div class="tab-group">
              <div
                v-for="ratio in nano2AspectRatios"
                :key="ratio"
                class="tab-option"
                :class="{ active: nano2FormData.aspect_ratio === ratio }"
                @click="nano2FormData.aspect_ratio = ratio"
              >
                <span>{{ ratio }}</span>
              </div>
            </div>
          </div>
          <div class="form-group">
            <label>Resolution</label>
            <div class="tab-group">
              <div class="tab-option" :class="{ active: nano2FormData.resolution === '1K' }" @click="nano2FormData.resolution = '1K'"><span>1K</span></div>
              <div class="tab-option" :class="{ active: nano2FormData.resolution === '2K' }" @click="nano2FormData.resolution = '2K'"><span>2K</span></div>
              <div class="tab-option" :class="{ active: nano2FormData.resolution === '4K' }" @click="nano2FormData.resolution = '4K'"><span>4K</span></div>
            </div>
          </div>
          <div class="form-group">
            <label>Output Format</label>
            <div class="tab-group">
              <div class="tab-option" :class="{ active: nano2FormData.output_format === 'jpg' }" @click="nano2FormData.output_format = 'jpg'">
                <i class="fas fa-file-image"></i><span>JPG</span>
              </div>
              <div class="tab-option" :class="{ active: nano2FormData.output_format === 'png' }" @click="nano2FormData.output_format = 'png'">
                <i class="fas fa-file-image"></i><span>PNG</span>
              </div>
            </div>
          </div>
          <button type="submit" :disabled="isGenerating || !canGenerateNano2" class="generate-btn">
            <i v-if="isGenerating" class="fas fa-spinner fa-spin"></i>
            <i v-else class="fas fa-wand-magic-sparkles"></i>
            {{ isGenerating ? 'Generating...' : 'Generate Image' }}
            <span v-if="nanoBanana2PriceText" class="price-tag">{{ nanoBanana2PriceText }}</span>
          </button>
          </fieldset>
        </form>

        <!-- Nano Banana 2 Lite Form（文生图/图生图合一，单档固定价） -->
        <form v-if="activeTab === 'nano-banana-2-lite'" class="config-form" @submit.prevent="generateImageNano2Lite">
          <fieldset class="config-fieldset" :disabled="isGenerating || isDetailView">
          <div class="form-group">
            <label>Prompt *</label>
            <textarea
              v-model="nano2LiteFormData.prompt"
              placeholder="Prompt for Nano Banana 2 Lite"
              rows="6"
              maxlength="20000"
              class="form-input"
              required
            ></textarea>
            <div class="char-count">{{ nano2LiteFormData.prompt.length }}/20000</div>
          </div>
          <div class="form-group">
            <label>Input Images (optional, 0-10)</label>
            <UploadImage :readonly="isDetailView"
              ref="nano2LiteImageUploadRef"
              input-id="nano-banana-2-lite-image-upload"
              label=""
              upload-icon="fas fa-cloud-upload-alt"
              upload-text="Click to upload images"
              upload-hint="JPEG, PNG, WEBP, max 30MB each"
              additional-hint="Optional reference images, up to 10 images"
              theme-color="#667eea"
              :max-files="10"
              :max-file-size="30 * 1024 * 1024"
              accept="image/jpeg,image/png,image/webp"
              :multiple="true"
              @update:files="handleNano2LiteImageUpdate"
            />
            <div v-if="isUploadingNano2Lite" class="uploading-hint">
              <i class="fas fa-spinner fa-spin"></i> Uploading images...
            </div>
            <div v-if="isDetailView && nano2LiteFormData.image_urls.length" class="detail-ref-urls">
              <span class="form-label">Input images (this task)</span>
              <div class="detail-ref-urls-links">
                <a
                  v-for="(u, idx) in nano2LiteFormData.image_urls"
                  :key="'nb2l-' + idx"
                  :href="u"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="detail-ref-link"
                >Image {{ idx + 1 }}</a>
              </div>
            </div>
          </div>
          <div class="form-group">
            <label>Aspect Ratio *</label>
            <div class="tab-group">
              <div
                v-for="ratio in nano2AspectRatios"
                :key="ratio"
                class="tab-option"
                :class="{ active: nano2LiteFormData.aspect_ratio === ratio }"
                @click="nano2LiteFormData.aspect_ratio = ratio"
              >
                <span>{{ ratio }}</span>
              </div>
            </div>
          </div>
          <button type="submit" :disabled="isGenerating || !canGenerateNano2Lite" class="generate-btn">
            <i v-if="isGenerating" class="fas fa-spinner fa-spin"></i>
            <i v-else class="fas fa-wand-magic-sparkles"></i>
            {{ isGenerating ? 'Generating...' : 'Generate Image' }}
            <span v-if="nanoBanana2LitePriceText" class="price-tag">{{ nanoBanana2LitePriceText }}</span>
          </button>
          </fieldset>
        </form>

        <!-- Nano Banana 2.1 Form（QUALITY 绝对价，分辨率计费） -->
        <form v-if="activeTab === 'nano-banana-2-1'" class="config-form" @submit.prevent="generateImageNano21">
          <fieldset class="config-fieldset" :disabled="isGenerating || isDetailView">
          <div class="form-group">
            <label>Prompt *</label>
            <textarea
              v-model="nano21FormData.prompt"
              placeholder="Prompt for Nano Banana 2.1"
              rows="6"
              maxlength="20000"
              class="form-input"
              required
            ></textarea>
            <div class="char-count">{{ nano21FormData.prompt.length }}/20000</div>
          </div>
          <div class="form-group">
            <label>Input Images (optional, 0-10)</label>
            <UploadImage :readonly="isDetailView"
              ref="nano21ImageUploadRef"
              input-id="nano-banana-2-1-image-upload"
              label=""
              upload-icon="fas fa-cloud-upload-alt"
              upload-text="Click to upload images"
              upload-hint="JPEG, PNG, WEBP, max 30MB each"
              additional-hint="Optional reference images, up to 10 images"
              theme-color="#667eea"
              :max-files="10"
              :max-file-size="30 * 1024 * 1024"
              accept="image/jpeg,image/png,image/webp"
              :multiple="true"
              @update:files="handleNano21ImageUpdate"
            />
            <div v-if="isUploadingNano21" class="uploading-hint">
              <i class="fas fa-spinner fa-spin"></i> Uploading images...
            </div>
            <div v-if="isDetailView && nano21FormData.image_input.length" class="detail-ref-urls">
              <span class="form-label">Input images (this task)</span>
              <div class="detail-ref-urls-links">
                <a
                  v-for="(u, idx) in nano21FormData.image_input"
                  :key="'nb21-' + idx"
                  :href="u"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="detail-ref-link"
                >Image {{ idx + 1 }}</a>
              </div>
            </div>
          </div>
          <div class="form-group">
            <label>Aspect Ratio</label>
            <div class="tab-group">
              <div
                v-for="ratio in nano2AspectRatios"
                :key="ratio"
                class="tab-option"
                :class="{ active: nano21FormData.aspect_ratio === ratio }"
                @click="nano21FormData.aspect_ratio = ratio"
              >
                <span>{{ ratio }}</span>
              </div>
            </div>
          </div>
          <div class="form-group">
            <label>Resolution *</label>
            <div class="tab-group">
              <div class="tab-option" :class="{ active: nano21FormData.resolution === '1K' }" @click="nano21FormData.resolution = '1K'"><span>1K</span></div>
              <div class="tab-option" :class="{ active: nano21FormData.resolution === '2K' }" @click="nano21FormData.resolution = '2K'"><span>2K</span></div>
              <div class="tab-option" :class="{ active: nano21FormData.resolution === '4K' }" @click="nano21FormData.resolution = '4K'"><span>4K</span></div>
            </div>
          </div>
          <div class="form-group">
            <label>Output Format</label>
            <div class="tab-group">
              <div class="tab-option" :class="{ active: nano21FormData.output_format === 'jpg' }" @click="nano21FormData.output_format = 'jpg'">
                <i class="fas fa-file-image"></i><span>JPG</span>
              </div>
              <div class="tab-option" :class="{ active: nano21FormData.output_format === 'png' }" @click="nano21FormData.output_format = 'png'">
                <i class="fas fa-file-image"></i><span>PNG</span>
              </div>
            </div>
          </div>
          <button type="submit" :disabled="isGenerating || !canGenerateNano21" class="generate-btn">
            <i v-if="isGenerating" class="fas fa-spinner fa-spin"></i>
            <i v-else class="fas fa-wand-magic-sparkles"></i>
            {{ isGenerating ? 'Generating...' : 'Generate Image' }}
            <span v-if="nanoBanana21PriceText" class="price-tag">{{ nanoBanana21PriceText }}</span>
          </button>
          </fieldset>
        </form>

        <!-- Nano Banana 3 Form（统一入口：文生图/图生图/视频参考/蒙版编辑，QUALITY 绝对价 1K/2K/4K/8K） -->
        <form v-if="activeTab === 'nano-banana-3'" class="config-form" @submit.prevent="generateImageNano3">
          <fieldset class="config-fieldset" :disabled="isGenerating || isDetailView">
          <div class="form-group">
            <label>Prompt *</label>
            <textarea
              v-model="nano3FormData.prompt"
              placeholder="Describe the image to generate, or the edit to apply to your references. Reference images are addressed in order (Image1, Image2...)."
              rows="6"
              maxlength="20000"
              class="form-input"
              required
            ></textarea>
            <div class="char-count">{{ nano3FormData.prompt.length }}/20000</div>
          </div>
          <div class="form-group">
            <label>Input Images (optional, 0-14)</label>
            <UploadImage :readonly="isDetailView"
              ref="nano3ImageUploadRef"
              input-id="nano-banana-3-image-upload"
              label=""
              upload-icon="fas fa-cloud-upload-alt"
              upload-text="Click to upload images"
              upload-hint="JPEG, PNG, WEBP, max 30MB each"
              additional-hint="Leave empty for pure text-to-image; up to 14 references for editing"
              theme-color="#667eea"
              :max-files="14"
              :max-file-size="30 * 1024 * 1024"
              accept="image/jpeg,image/png,image/webp"
              :multiple="true"
              @update:files="handleNano3ImageUpdate"
            />
            <div v-if="isUploadingNano3" class="uploading-hint">
              <i class="fas fa-spinner fa-spin"></i> Uploading images...
            </div>
            <div v-if="isDetailView && nano3FormData.image_input.length" class="detail-ref-urls">
              <span class="form-label">Input images (this task)</span>
              <div class="detail-ref-urls-links">
                <a
                  v-for="(u, idx) in nano3FormData.image_input"
                  :key="'nb3-' + idx"
                  :href="u"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="detail-ref-link"
                >Image {{ idx + 1 }}</a>
              </div>
            </div>
          </div>
          <div class="form-group">
            <label>Reference Video (optional)</label>
            <div class="tab-group">
              <div class="tab-option" :class="{ active: !!nano3FormData.video_url }" @click="triggerNano3VideoPick">
                <i class="fas fa-film"></i><span>{{ nano3FormData.video_url ? 'Video set — replace' : 'Upload video' }}</span>
              </div>
              <div v-if="nano3FormData.video_url && !isDetailView" class="tab-option" @click="nano3FormData.video_url = ''">
                <i class="fas fa-times"></i><span>Clear</span>
              </div>
            </div>
            <input ref="nano3VideoInputRef" type="file" accept="video/*" class="hidden-file-input" @change="handleNano3VideoChange" />
            <div v-if="isUploadingNano3Video" class="uploading-hint">
              <i class="fas fa-spinner fa-spin"></i> Uploading video...
            </div>
            <div class="form-hint">Optional video reference; mutually exclusive with the mask below.</div>
            <div v-if="isDetailView && nano3FormData.video_url" class="detail-ref-urls">
              <a :href="nano3FormData.video_url" target="_blank" rel="noopener noreferrer" class="detail-ref-link">Reference video</a>
            </div>
          </div>
          <div class="form-group">
            <label>Mask Image (optional)</label>
            <UploadImage :readonly="isDetailView"
              ref="nano3MaskUploadRef"
              input-id="nano-banana-3-mask-upload"
              label=""
              upload-icon="fas fa-mask"
              upload-text="Click to upload mask image"
              upload-hint="Masked region editing"
              additional-hint="Requires input images; forces aspect ratio auto and background auto"
              theme-color="#667eea"
              :max-files="1"
              :max-file-size="30 * 1024 * 1024"
              accept="image/jpeg,image/png,image/webp"
              :multiple="false"
              @update:files="handleNano3MaskUpdate"
            />
          </div>
          <div class="form-group">
            <label>Aspect Ratio</label>
            <div class="tab-group">
              <div
                v-for="ratio in nano2AspectRatios"
                :key="ratio"
                class="tab-option"
                :class="{ active: nano3FormData.aspect_ratio === ratio, disabled: nano3FormData.mask_url && ratio !== 'auto' }"
                @click="setNano3Aspect(ratio)"
              >
                <span>{{ ratio }}</span>
              </div>
            </div>
            <div v-if="nano3FormData.mask_url" class="form-hint">Mask is set — aspect ratio is locked to auto.</div>
          </div>
          <div class="form-group">
            <label>Resolution * (billing)</label>
            <div class="tab-group">
              <div v-for="r in nano3Resolutions" :key="r" class="tab-option" :class="{ active: nano3FormData.resolution === r }" @click="nano3FormData.resolution = r">
                <span>{{ r }}</span>
              </div>
            </div>
          </div>
          <div class="form-group">
            <label>Background</label>
            <div class="tab-group">
              <div v-for="b in nano3Backgrounds" :key="b" class="tab-option" :class="{ active: nano3FormData.background === b, disabled: nano3FormData.mask_url && b !== 'auto' }" @click="setNano3Background(b)">
                <span>{{ b }}</span>
              </div>
            </div>
            <div v-if="nano3FormData.mask_url" class="form-hint">Mask is set — background must stay auto.</div>
          </div>
          <div class="form-group">
            <label>Output Format</label>
            <div class="tab-group">
              <div v-for="f in nano3OutputFormats" :key="f" class="tab-option" :class="{ active: nano3FormData.output_format === f }" @click="nano3FormData.output_format = f">
                <i class="fas fa-file-image"></i><span>{{ f.toUpperCase() }}</span>
              </div>
            </div>
          </div>
          <button type="submit" :disabled="isGenerating || !canGenerateNano3" class="generate-btn">
            <i v-if="isGenerating" class="fas fa-spinner fa-spin"></i>
            <i v-else class="fas fa-wand-magic-sparkles"></i>
            {{ isGenerating ? 'Generating...' : 'Generate Image' }}
            <span v-if="nanoBanana3PriceText" class="price-tag">{{ nanoBanana3PriceText }}</span>
          </button>
          </fieldset>
        </form>

        <!-- Nano Banana 3 Layer Decomposition（单图拆图层，整单绝对价） -->
        <form v-if="activeTab === 'nano-banana-3-layer-decomposition'" class="config-form" @submit.prevent="generateImageNano3Layer">
          <fieldset class="config-fieldset" :disabled="isGenerating || isDetailView">
          <div class="form-group">
            <label>Source Image *</label>
            <UploadImage :readonly="isDetailView"
              ref="nano3LayerImageUploadRef"
              input-id="nano-banana-3-layer-image-upload"
              label=""
              upload-icon="fas fa-cloud-upload-alt"
              upload-text="Click to upload image"
              upload-hint="JPEG, PNG, WEBP, max 30MB"
              additional-hint="Exactly one image to decompose into base + element layers"
              theme-color="#667eea"
              :max-files="1"
              :max-file-size="30 * 1024 * 1024"
              accept="image/jpeg,image/png,image/webp"
              :multiple="false"
              @update:files="handleNano3LayerImageUpdate"
            />
            <div v-if="isUploadingNano3Layer" class="uploading-hint">
              <i class="fas fa-spinner fa-spin"></i> Uploading image...
            </div>
            <div v-if="isDetailView && nano3LayerFormData.image_url" class="detail-ref-urls">
              <a :href="nano3LayerFormData.image_url" target="_blank" rel="noopener noreferrer" class="detail-ref-link">Source image</a>
            </div>
          </div>
          <div class="form-group">
            <label>Element Separation Hint (optional)</label>
            <textarea
              v-model="nano3LayerFormData.prompt"
              placeholder="Describe which elements to extract; leave empty for automatic layer detection"
              rows="4"
              maxlength="2000"
              class="form-input"
            ></textarea>
            <div class="char-count">{{ nano3LayerFormData.prompt.length }}/2000</div>
          </div>
          <div class="form-group">
            <label>Num Layers</label>
            <div class="tab-group">
              <div v-for="n in nano3LayerNumOptions" :key="n" class="tab-option" :class="{ active: nano3LayerFormData.num_layers === n }" @click="nano3LayerFormData.num_layers = n">
                <span>{{ n }}</span>
              </div>
            </div>
            <div class="form-hint">Total output layers including the base image (auto detects automatically).</div>
          </div>
          <div class="form-group">
            <label>Per-Layer Prompts (optional, 3-6 lines)</label>
            <textarea
              v-model="nano3LayerFormData.layer_prompts_text"
              placeholder="One layer description per line; first line describes the base image. 3 to 6 lines, or leave empty."
              rows="5"
              class="form-input"
            ></textarea>
            <div class="char-count">{{ nano3LayerPromptLines.length }} layer{{ nano3LayerPromptLines.length === 1 ? '' : 's' }}</div>
          </div>
          <div class="form-group">
            <label>Resolution * (billing)</label>
            <div class="tab-group">
              <div v-for="r in nano3Resolutions" :key="r" class="tab-option" :class="{ active: nano3LayerFormData.resolution === r }" @click="nano3LayerFormData.resolution = r">
                <span>{{ r }}</span>
              </div>
            </div>
          </div>
          <div class="form-group">
            <label>Aspect Ratio</label>
            <div class="tab-group">
              <div
                v-for="ratio in nano2AspectRatios"
                :key="ratio"
                class="tab-option"
                :class="{ active: nano3LayerFormData.aspect_ratio === ratio }"
                @click="nano3LayerFormData.aspect_ratio = ratio"
              >
                <span>{{ ratio }}</span>
              </div>
            </div>
          </div>
          <button type="submit" :disabled="isGenerating || !canGenerateNano3Layer" class="generate-btn">
            <i v-if="isGenerating" class="fas fa-spinner fa-spin"></i>
            <i v-else class="fas fa-layer-group"></i>
            {{ isGenerating ? 'Decomposing...' : 'Decompose Layers' }}
            <span v-if="nanoBanana3LayerPriceText" class="price-tag">{{ nanoBanana3LayerPriceText }}</span>
          </button>
          </fieldset>
        </form>

        <!-- Nano Banana 3 Segment（物体抠图，objects 与标注图至少其一） -->
        <form v-if="activeTab === 'nano-banana-3-segment'" class="config-form" @submit.prevent="generateImageNano3Segment">
          <fieldset class="config-fieldset" :disabled="isGenerating || isDetailView">
          <div class="form-group">
            <label>Source Image *</label>
            <UploadImage :readonly="isDetailView"
              ref="nano3SegmentImageUploadRef"
              input-id="nano-banana-3-segment-image-upload"
              label=""
              upload-icon="fas fa-cloud-upload-alt"
              upload-text="Click to upload image"
              upload-hint="JPEG, PNG, WEBP, max 30MB"
              additional-hint="Exactly one image to cut objects from (transparent PNG output)"
              theme-color="#667eea"
              :max-files="1"
              :max-file-size="30 * 1024 * 1024"
              accept="image/jpeg,image/png,image/webp"
              :multiple="false"
              @update:files="handleNano3SegmentImageUpdate"
            />
            <div v-if="isUploadingNano3Segment" class="uploading-hint">
              <i class="fas fa-spinner fa-spin"></i> Uploading image...
            </div>
            <div v-if="isDetailView && nano3SegmentFormData.image_url" class="detail-ref-urls">
              <a :href="nano3SegmentFormData.image_url" target="_blank" rel="noopener noreferrer" class="detail-ref-link">Source image</a>
            </div>
          </div>
          <div class="form-group">
            <label>Objects To Extract (1-6 lines)</label>
            <textarea
              v-model="nano3SegmentFormData.objects_text"
              placeholder="One object per line, e.g.&#10;the red car&#10;the woman with sunglasses"
              rows="4"
              class="form-input"
            ></textarea>
            <div class="char-count">{{ nano3ObjectLines.length }} object{{ nano3ObjectLines.length === 1 ? '' : 's' }} · each up to 200 chars</div>
            <div class="form-hint">Provide objects and/or a marked image—both may not be empty.</div>
          </div>
          <div class="form-group">
            <label>Marked Image (optional)</label>
            <UploadImage :readonly="isDetailView"
              ref="nano3MarkedImageUploadRef"
              input-id="nano-banana-3-marked-image-upload"
              label=""
              upload-icon="fas fa-crosshairs"
              upload-text="Click to upload annotated image"
              upload-hint="Red boxes/circles marking the targets"
              additional-hint="Alternative to the objects list above"
              theme-color="#667eea"
              :max-files="1"
              :max-file-size="30 * 1024 * 1024"
              accept="image/jpeg,image/png,image/webp"
              :multiple="false"
              @update:files="handleNano3MarkedUpdate"
            />
          </div>
          <div class="form-group">
            <label>Extra Cut Instructions (optional)</label>
            <textarea
              v-model="nano3SegmentFormData.prompt"
              placeholder="Optional additional instructions for the segmentation"
              rows="3"
              maxlength="500"
              class="form-input"
            ></textarea>
            <div class="char-count">{{ nano3SegmentFormData.prompt.length }}/500</div>
          </div>
          <div class="form-group">
            <label>Placement</label>
            <div class="tab-group">
              <div v-for="p in nano3Placements" :key="p" class="tab-option" :class="{ active: nano3SegmentFormData.placement === p }" @click="nano3SegmentFormData.placement = p">
                <span>{{ p }}</span>
              </div>
            </div>
            <div class="form-hint">original keeps each object in its source position; centered re-centers cut-outs.</div>
          </div>
          <div class="form-group">
            <label>Resolution * (billing)</label>
            <div class="tab-group">
              <div v-for="r in nano3Resolutions" :key="r" class="tab-option" :class="{ active: nano3SegmentFormData.resolution === r }" @click="nano3SegmentFormData.resolution = r">
                <span>{{ r }}</span>
              </div>
            </div>
          </div>
          <button type="submit" :disabled="isGenerating || !canGenerateNano3Segment" class="generate-btn">
            <i v-if="isGenerating" class="fas fa-spinner fa-spin"></i>
            <i v-else class="fas fa-object-ungroup"></i>
            {{ isGenerating ? 'Segmenting...' : 'Segment Objects' }}
            <span v-if="nanoBanana3SegmentPriceText" class="price-tag">{{ nanoBanana3SegmentPriceText }}</span>
          </button>
          </fieldset>
        </form>

        <!-- Nano Banana 3 Upscale（单图放大，目标分辨率 2K/4K/8K） -->
        <form v-if="activeTab === 'nano-banana-3-upscale'" class="config-form" @submit.prevent="generateImageNano3Upscale">
          <fieldset class="config-fieldset" :disabled="isGenerating || isDetailView">
          <div class="form-group">
            <label>Source Image *</label>
            <UploadImage :readonly="isDetailView"
              ref="nano3UpscaleImageUploadRef"
              input-id="nano-banana-3-upscale-image-upload"
              label=""
              upload-icon="fas fa-cloud-upload-alt"
              upload-text="Click to upload image"
              upload-hint="JPEG, PNG, WEBP, max 30MB"
              additional-hint="Exactly one image to upscale"
              theme-color="#667eea"
              :max-files="1"
              :max-file-size="30 * 1024 * 1024"
              accept="image/jpeg,image/png,image/webp"
              :multiple="false"
              @update:files="handleNano3UpscaleImageUpdate"
            />
            <div v-if="isUploadingNano3Upscale" class="uploading-hint">
              <i class="fas fa-spinner fa-spin"></i> Uploading image...
            </div>
            <div v-if="isDetailView && nano3UpscaleFormData.image_url" class="detail-ref-urls">
              <a :href="nano3UpscaleFormData.image_url" target="_blank" rel="noopener noreferrer" class="detail-ref-link">Source image</a>
            </div>
          </div>
          <div class="form-group">
            <label>Target Resolution * (billing)</label>
            <div class="tab-group">
              <div v-for="r in nano3UpscaleResolutions" :key="r" class="tab-option" :class="{ active: nano3UpscaleFormData.resolution === r }" @click="nano3UpscaleFormData.resolution = r">
                <span>{{ r }}</span>
              </div>
            </div>
            <div class="form-hint">No 1K tier for upscale—pick 2K, 4K, or 8K.</div>
          </div>
          <div class="form-group">
            <label>Output Format</label>
            <div class="tab-group">
              <div v-for="f in nano3UpscaleFormats" :key="f" class="tab-option" :class="{ active: nano3UpscaleFormData.output_format === f }" @click="nano3UpscaleFormData.output_format = f">
                <i class="fas fa-file-image"></i><span>{{ f.toUpperCase() }}</span>
              </div>
            </div>
          </div>
          <button type="submit" :disabled="isGenerating || !canGenerateNano3Upscale" class="generate-btn">
            <i v-if="isGenerating" class="fas fa-spinner fa-spin"></i>
            <i v-else class="fas fa-search-plus"></i>
            {{ isGenerating ? 'Upscaling...' : 'Upscale Image' }}
            <span v-if="nanoBanana3UpscalePriceText" class="price-tag">{{ nanoBanana3UpscalePriceText }}</span>
          </button>
          </fieldset>
        </form>
      </div>

      <!-- Right: Image Display Area -->
      <div class="image-display-panel">
        <div class="image-header">
          <h4 class="panel-title">Image Preview</h4>
          <div class="image-actions" v-if="!isDetailView && generatedImages.length > 0">
            <button @click="clearResults" class="btn-secondary">
              <i class="fas fa-trash"></i> Clear
            </button>
          </div>
        </div>
        
        <div class="image-container">
          <!-- 实战教程（仅 Text to Image /generate，非详情页；与 Suno generate 一致） -->
          <div v-if="!isDetailView && route.path === '/home/nano-banana/generate'" class="tutorial-showcase">
            <p class="tutorial-showcase-title">🎨 Tutorial Showcase</p>
            <div class="tutorial-showcase-links">
              <a href="/news/nano-banana-cozy-social-media-illustration-tutorial" target="_blank" rel="noopener noreferrer" class="tutorial-link">Create healing social media illustrations: cozy flat style (16:9)</a>
              <a href="/news/nano-banana-cinematic-short-video-cover-tutorial" target="_blank" rel="noopener noreferrer" class="tutorial-link">Create cinematic short-video covers: vertical 9:16 thumbnails</a>
            </div>
          </div>
          <div class="image-container-main">
          <!-- 详情页：status 2 展示 outputUrls -->
          <div v-if="isDetailView && detailData && detailData.status === 2 && detailOutputImages.length > 0" class="image-showcase">
            <div v-for="(image, index) in detailOutputImages" :key="index" class="image-item">
              <div class="image-wrapper">
                <img :src="image.url" :alt="`Generated image ${index + 1}`" loading="lazy" decoding="async" />
                <div class="image-overlay">
                  <button @click="downloadImage(image)" class="action-btn">
                    <i class="fas fa-download"></i>
                  </button>
                  <button @click="copyImageUrl(image)" class="action-btn">
                    <i class="fas fa-copy"></i>
                  </button>
                </div>
              </div>
              <div class="image-info">
                <div class="image-meta">
                  <span class="image-size">{{ image.image_size }}</span>
                  <span class="image-format">{{ (image.output_format || 'png').toUpperCase() }}</span>
                </div>
                <div class="image-time">{{ image.timestamp }}</div>
              </div>
            </div>
          </div>
          <!-- 详情页：status 3 失败 -->
          <div v-else-if="isDetailView && detailData && detailData.status === 3" class="detail-failure-state">
            <div class="failure-icon"><i class="fas fa-exclamation-circle"></i></div>
            <p class="failure-message">Generation failed. You can debug the parameters and try generating again. Generation failure will not consume credits.</p>
          </div>
          <!-- 详情页：status 1 或加载中 -->
          <div v-else-if="isDetailView && (!detailData || detailData.status === 1)" class="detail-loading-state">
            <i class="fas fa-spinner fa-spin detail-spinner"></i>
            <p>Generating...</p>
          </div>
          <!-- 详情页：其他 -->
          <div v-else-if="isDetailView" class="detail-loading-state">
            <p>No output images</p>
          </div>
          <!-- 非详情页：本地生成结果 -->
          <div v-else-if="generatedImages.length > 0" class="image-showcase">
            <div v-for="(image, index) in generatedImages" :key="index" class="image-item">
              <div class="image-wrapper">
                <img :src="image.url" :alt="`Generated image ${index + 1}`" loading="lazy" decoding="async" />
                <div class="image-overlay">
                  <button @click="downloadImage(image)" class="action-btn">
                    <i class="fas fa-download"></i>
                  </button>
                  <button @click="copyImageUrl(image)" class="action-btn">
                    <i class="fas fa-copy"></i>
                  </button>
                </div>
              </div>
              <div class="image-info">
                <div class="image-meta">
                  <span class="image-size">{{ image.image_size }}</span>
                  <span class="image-format">{{ image.output_format.toUpperCase() }}</span>
                </div>
                <div class="image-time">{{ image.timestamp }}</div>
              </div>
            </div>
          </div>
          
          <!-- Empty State -->
          <div v-else class="empty-state">
            <div class="empty-icon">
              <i class="fas fa-banana"></i>
            </div>
            <h3>Waiting for Image Generation</h3>
            <p>Enter a prompt and select parameters, click "Generate Image" to start creating your AI image</p>
            <div class="empty-features">
              <div class="feature-item">
                <i class="fas fa-magic"></i>
                <span>Fast Generation</span>
              </div>
              <div class="feature-item">
                <i class="fas fa-palette"></i>
                <span>Multiple Sizes</span>
              </div>
              <div class="feature-item">
                <i class="fas fa-file-image"></i>
                <span>Format Options</span>
              </div>
              <div class="feature-item">
                <i class="fas fa-bolt"></i>
                <span>Lightweight</span>
              </div>
            </div>
          </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Usage Tips -->
    <div class="usage-tips" v-if="activeTab === 'nano-banana'">
      <div class="tip-item">
        <span class="tip-icon">✍️</span>
        <span><strong>Text to Image:</strong> Describe the image content you want to generate</span>
      </div>
      <div class="tip-item">
        <span class="tip-icon">📝</span>
        <span><strong>Character Limit:</strong> Prompt supports up to 5000 characters</span>
      </div>
      <div class="tip-item">
        <span class="tip-icon">🖼️</span>
        <span><strong>Format Selection:</strong> PNG supports transparent background, JPEG files are smaller</span>
      </div>
      <div class="tip-item">
        <span class="tip-icon">📐</span>
        <span><strong>Size Selection:</strong> Choose the appropriate aspect ratio or select auto for AI to decide</span>
      </div>
      <div class="tip-item">
        <span class="tip-icon">⚡</span>
        <span><strong>Lightweight:</strong> Nano Banana is optimized for fast generation</span>
      </div>
    </div>
    <div class="usage-tips" v-if="activeTab === 'nano-banana-edit'">
      <div class="tip-item">
        <span class="tip-icon">📤</span>
        <span><strong>Image to Image:</strong> Upload 1–10 images in JPG/PNG/WEBP format to edit</span>
      </div>
      <div class="tip-item">
        <span class="tip-icon">✍️</span>
        <span><strong>Edit Prompt:</strong> Describe the edits you want to make to the uploaded images</span>
      </div>
      <div class="tip-item">
        <span class="tip-icon">📝</span>
        <span><strong>Character Limit:</strong> Prompt supports up to 5000 characters</span>
      </div>
      <div class="tip-item">
        <span class="tip-icon">🖼️</span>
        <span><strong>Format & Size:</strong> Choose output format and aspect ratio for the result</span>
      </div>
    </div>
    <div class="usage-tips" v-if="activeTab === 'nano-banana-pro'">
      <div class="tip-item">
        <span class="tip-icon">✍️</span>
        <span><strong>Prompt:</strong> Provide detailed image descriptions, supports up to 20000 characters for complex scenes</span>
      </div>
      <div class="tip-item">
        <span class="tip-icon">🖼️</span>
        <span><strong>Input Images:</strong> Upload up to 8 images as reference or for transformation, max 30MB per image</span>
      </div>
      <div class="tip-item">
        <span class="tip-icon">📐</span>
        <span><strong>Aspect Ratio:</strong> Choose the appropriate aspect ratio for your use case, or select "auto" for automatic selection</span>
      </div>
      <div class="tip-item">
        <span class="tip-icon">🎯</span>
        <span><strong>Resolution:</strong> Select 1K, 2K, or 4K resolution based on your quality requirements</span>
      </div>
      <div class="tip-item">
        <span class="tip-icon">💾</span>
        <span><strong>Output Format:</strong> PNG supports transparent background, JPG files are smaller in size</span>
      </div>
      <div class="tip-item">
        <span class="tip-icon">⭐</span>
        <span><strong>Pro Features:</strong> Nano Banana Pro offers enhanced image generation capabilities with higher quality output</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import UploadImage from './common/UploadImage.vue'
import { useAuth } from '~/composables/useAuth'
import { useToast } from '~/composables/useToast'
import { useApi } from '~/composables/useApi'
import { useModelPrice } from '~/composables/useModelPrice'
import { useUserDetail } from '~/composables/useUserDetail'
import { useRecordPolling } from '~/composables/useRecordPolling'

const router = useRouter()
const route = useRoute()
const { token } = useAuth()
const { showError, showSuccess } = useToast()
const { post } = useApi()
const { fetchRecordDetailOnce, pollRecordByStatus } = useRecordPolling()

// Tab state，与三级路由同步：/home/nano-banana/generate、/edit、/pro-generate
const activeTab = ref('nano-banana')

const nanoBananaTabToPath = {
  'nano-banana': '/home/nano-banana/generate',
  'nano-banana-edit': '/home/nano-banana/edit',
  'nano-banana-pro': '/home/nano-banana/pro-generate',
  'nano-banana-2': '/home/nano-banana/nano-banana-2',
  'nano-banana-2-lite': '/home/nano-banana/nano-banana-2-lite',
  'nano-banana-2-1': '/home/nano-banana/nano-banana-2-1',
  'nano-banana-3': '/home/nano-banana/nano-banana-3',
  'nano-banana-3-layer-decomposition': '/home/nano-banana/nano-banana-3-layer-decomposition',
  'nano-banana-3-segment': '/home/nano-banana/nano-banana-3-segment',
  'nano-banana-3-upscale': '/home/nano-banana/nano-banana-3-upscale'
}

const nanoBananaPathToTab = {
  '/home/nano-banana/generate': 'nano-banana',
  '/home/nano-banana/edit': 'nano-banana-edit',
  '/home/nano-banana/pro-generate': 'nano-banana-pro',
  '/home/nano-banana/nano-banana-2': 'nano-banana-2',
  '/home/nano-banana/nano-banana-2-lite': 'nano-banana-2-lite',
  '/home/nano-banana/nano-banana-2-1': 'nano-banana-2-1',
  '/home/nano-banana/nano-banana-3': 'nano-banana-3',
  '/home/nano-banana/nano-banana-3-layer-decomposition': 'nano-banana-3-layer-decomposition',
  '/home/nano-banana/nano-banana-3-segment': 'nano-banana-3-segment',
  '/home/nano-banana/nano-banana-3-upscale': 'nano-banana-3-upscale'
}

function goToNanoBananaTab(tabId) {
  const path = nanoBananaTabToPath[tabId] || '/home/nano-banana/generate'
  router.push(path)
}

watch(() => route.path, (path) => {
  const tab = nanoBananaPathToTab[path]
  if (tab) activeTab.value = tab
  else if (path.startsWith('/home/nano-banana')) activeTab.value = 'nano-banana'
}, { immediate: true })

// Function options configuration
const functionOptions = ref([
  { id: 'nano-banana', name: 'Nano Banana', description: 'Text to Image', icon: 'fas fa-image' },
  { id: 'nano-banana-edit', name: 'Nano Banana Edit', description: 'Image to Image', icon: 'fas fa-edit' },
  { id: 'nano-banana-pro', name: 'Nano Banana Pro', description: 'Advanced Image Generation', icon: 'fas fa-star' },
  { id: 'nano-banana-2', name: 'Nano Banana 2', description: 'V2 Generation', icon: 'fas fa-cubes' },
  { id: 'nano-banana-2-lite', name: 'Nano Banana 2 Lite', description: '2 Lite · Unified', icon: 'fas fa-feather' },
  { id: 'nano-banana-2-1', name: 'Nano Banana 2.1', description: '2.1 · High-Res', icon: 'fas fa-gem' },
  { id: 'nano-banana-3', name: 'Nano Banana 3', description: '3 · Generate', icon: 'fas fa-rocket' },
  { id: 'nano-banana-3-layer-decomposition', name: 'Nano Banana 3 Layer Decomposition', description: '3 · Layers', icon: 'fas fa-layer-group' },
  { id: 'nano-banana-3-segment', name: 'Nano Banana 3 Segment', description: '3 · Segment', icon: 'fas fa-object-ungroup' },
  { id: 'nano-banana-3-upscale', name: 'Nano Banana 3 Upscale', description: '3 · Upscale', icon: 'fas fa-search-plus' }
])

const configHeaderTitle = computed(() => {
  if (activeTab.value === 'nano-banana') return 'Nano Banana Configuration'
  if (activeTab.value === 'nano-banana-edit') return 'Nano Banana Edit Configuration'
  if (activeTab.value === 'nano-banana-pro') return 'Nano Banana Pro Configuration'
  if (activeTab.value === 'nano-banana-2-lite') return 'Nano Banana 2 Lite Configuration'
  if (activeTab.value === 'nano-banana-2-1') return 'Nano Banana 2.1 Configuration'
  if (activeTab.value === 'nano-banana-3') return 'Nano Banana 3 Configuration'
  if (activeTab.value === 'nano-banana-3-layer-decomposition') return 'Nano Banana 3 Layer Decomposition'
  if (activeTab.value === 'nano-banana-3-segment') return 'Nano Banana 3 Object Segmentation'
  if (activeTab.value === 'nano-banana-3-upscale') return 'Nano Banana 3 Upscale'
  return 'Nano Banana 2 Configuration'
})

// Nano Banana form data（仅 Text to Image）
const INIT_NANO_BANANA_FORM = {
  prompt: '',
  output_format: 'png',
  image_size: '1:1'
}
const formData = reactive({ ...INIT_NANO_BANANA_FORM })

// Nano Banana Edit form data（Image to Image）
const INIT_NANO_BANANA_EDIT_FORM = {
  prompt: '',
  image_urls: [],
  output_format: 'png',
  image_size: '1:1'
}
const editFormData = reactive({ ...INIT_NANO_BANANA_EDIT_FORM })

// Nano Banana Pro form data 初始值
const INIT_NANO_BANANA_PRO_FORM = {
  prompt: '',
  image_input: [],
  aspect_ratio: '1:1',
  resolution: '1K',
  output_format: 'png'
}
const proFormData = reactive({ ...INIT_NANO_BANANA_PRO_FORM })
const INIT_NANO_BANANA_2_FORM = {
  prompt: '',
  aspect_ratio: 'auto',
  image_input: [],
  output_format: 'jpg',
  resolution: '1K'
}
const nano2FormData = reactive({ ...INIT_NANO_BANANA_2_FORM })
const nano2AspectRatios = ['auto', '1:1', '1:4', '16:9', '1:8', '21:9', '2:3', '3:2', '3:4', '4:1', '4:3', '4:5', '5:4', '8:1', '9:16']

// Nano Banana 2 Lite：文生图/图生图合一，单档固定价（ONCE）；无 resolution / outputFormat
const INIT_NANO_BANANA_2_LITE_FORM = {
  prompt: '',
  aspect_ratio: 'auto',
  image_urls: []
}
const nano2LiteFormData = reactive({ ...INIT_NANO_BANANA_2_LITE_FORM })

// Nano Banana 2.1：QUALITY 绝对价（RULE），分辨率 1K/2K/4K 为计费维度
const INIT_NANO_BANANA_2_1_FORM = {
  prompt: '',
  aspect_ratio: 'auto',
  image_input: [],
  resolution: '1K',
  output_format: 'jpg'
}
const nano21FormData = reactive({ ...INIT_NANO_BANANA_2_1_FORM })

// Nano Banana 3：统一入口（文生图/图生图/视频参考/蒙版），QUALITY 绝对价 1K/2K/4K/8K（大写 K）
const INIT_NANO_BANANA_3_FORM = {
  prompt: '',
  image_input: [],
  video_url: '',
  mask_url: '',
  aspect_ratio: 'auto',
  resolution: '1K',
  background: 'auto',
  output_format: 'auto'
}
const nano3FormData = reactive({ ...INIT_NANO_BANANA_3_FORM })
const nano3Resolutions = ['1K', '2K', '4K', '8K']
const nano3Backgrounds = ['auto', 'transparent', 'opaque']
const nano3OutputFormats = ['auto', 'png', 'jpeg', 'jpg', 'webp']

// Nano Banana 3 图层拆解：单图输入，整单绝对价；numLayers/layerPrompts 不参与计价
const INIT_NANO_BANANA_3_LAYER_FORM = {
  image_url: '',
  prompt: '',
  resolution: '1K',
  aspect_ratio: 'auto',
  num_layers: 'auto',
  layer_prompts_text: ''
}
const nano3LayerFormData = reactive({ ...INIT_NANO_BANANA_3_LAYER_FORM })
const nano3LayerNumOptions = ['auto', '3', '4', '5', '6']

// Nano Banana 3 物体抠图：objects 与 markedImageUrl 至少其一；透明 PNG 输出
const INIT_NANO_BANANA_3_SEGMENT_FORM = {
  image_url: '',
  objects_text: '',
  marked_image_url: '',
  prompt: '',
  placement: 'original',
  resolution: '1K'
}
const nano3SegmentFormData = reactive({ ...INIT_NANO_BANANA_3_SEGMENT_FORM })
const nano3Placements = ['original', 'centered']

// Nano Banana 3 超分：目标分辨率三档 2K/4K/8K（无 1K）
const INIT_NANO_BANANA_3_UPSCALE_FORM = {
  image_url: '',
  resolution: '2K',
  output_format: 'auto'
}
const nano3UpscaleFormData = reactive({ ...INIT_NANO_BANANA_3_UPSCALE_FORM })
const nano3UpscaleResolutions = ['2K', '4K', '8K']
const nano3UpscaleFormats = ['auto', 'jpeg', 'png', 'webp']

// 切换 Tab 时当前表单恢复为初始状态
watch(activeTab, (tab) => {
  if (tab === 'nano-banana') Object.assign(formData, INIT_NANO_BANANA_FORM)
  else if (tab === 'nano-banana-edit') Object.assign(editFormData, INIT_NANO_BANANA_EDIT_FORM)
  else if (tab === 'nano-banana-pro') Object.assign(proFormData, INIT_NANO_BANANA_PRO_FORM)
  else if (tab === 'nano-banana-2') Object.assign(nano2FormData, INIT_NANO_BANANA_2_FORM)
  else if (tab === 'nano-banana-2-lite') Object.assign(nano2LiteFormData, INIT_NANO_BANANA_2_LITE_FORM)
  else if (tab === 'nano-banana-2-1') Object.assign(nano21FormData, INIT_NANO_BANANA_2_1_FORM)
  else if (tab === 'nano-banana-3') Object.assign(nano3FormData, INIT_NANO_BANANA_3_FORM)
  else if (tab === 'nano-banana-3-layer-decomposition') Object.assign(nano3LayerFormData, INIT_NANO_BANANA_3_LAYER_FORM)
  else if (tab === 'nano-banana-3-segment') Object.assign(nano3SegmentFormData, INIT_NANO_BANANA_3_SEGMENT_FORM)
  else if (tab === 'nano-banana-3-upscale') Object.assign(nano3UpscaleFormData, INIT_NANO_BANANA_3_UPSCALE_FORM)
})

// Aspect ratios for Pro（与后端 imageSize 一致）
const aspectRatios = ['1:1', '2:3', '3:2', '3:4', '4:3', '4:5', '5:4', '9:16', '16:9', '21:9', 'auto']

// Resolutions for Pro
const resolutions = ['1K', '2K', '4K']

const isGenerating = ref(false)
const isUploadingEdit = ref(false)
const isUploadingPro = ref(false)
const isUploadingNano2 = ref(false)
const isUploadingNano2Lite = ref(false)
const isUploadingNano21 = ref(false)
const isUploadingNano3 = ref(false)
const isUploadingNano3Video = ref(false)
const isUploadingNano3Layer = ref(false)
const isUploadingNano3Segment = ref(false)
const isUploadingNano3Upscale = ref(false)
const generatedImages = ref([])
const editImageUploadRef = ref(null)
const proImageUploadRef = ref(null)
const nano2ImageUploadRef = ref(null)
const nano2LiteImageUploadRef = ref(null)
const nano21ImageUploadRef = ref(null)
const nano3ImageUploadRef = ref(null)
const nano3MaskUploadRef = ref(null)
const nano3VideoInputRef = ref(null)
const nano3LayerImageUploadRef = ref(null)
const nano3SegmentImageUploadRef = ref(null)
const nano3MarkedImageUploadRef = ref(null)
const nano3UpscaleImageUploadRef = ref(null)

// 详情页：仅从 URL 读取 record-id
const routeRecordId = computed(() => route.query['record-id'] || '')
const isDetailView = computed(() => !!routeRecordId.value)
const detailData = ref(null)
const loadingRecordId = ref(null)

const detailOutputImages = computed(() => {
  if (!detailData.value || !Array.isArray(detailData.value.outputUrls)) return []
  const urls = detailData.value.outputUrls
  const od = detailData.value.originalData || {}
  const size = od.imageSize || od.image_size || od.aspectRatio || od.aspect_ratio || od.resolution || '1:1'
  const fmt = od.outputFormat || od.output_format || 'png'
  return urls.map((url, i) => ({
    id: `detail-${i}`,
    url: typeof url === 'string' ? url : url?.url ?? url?.imageUrl ?? '',
    image_size: size,
    output_format: fmt,
    timestamp: new Date().toLocaleTimeString()
  })).filter(img => img.url)
})

function fillFormFromOriginalData(originalData) {
  if (!originalData || typeof originalData !== 'object') return
  const o = originalData
  if (o.model === 'nano-banana-3') {
    activeTab.value = 'nano-banana-3'
    if (o.prompt != null) nano3FormData.prompt = o.prompt
    if (Array.isArray(o.imageInput)) nano3FormData.image_input = [...o.imageInput]
    else if (Array.isArray(o.image_input)) nano3FormData.image_input = [...o.image_input]
    if (o.videoUrl) nano3FormData.video_url = o.videoUrl
    else if (o.video_url) nano3FormData.video_url = o.video_url
    if (o.maskUrl) nano3FormData.mask_url = o.maskUrl
    else if (o.mask_url) nano3FormData.mask_url = o.mask_url
    if (o.aspectRatio) nano3FormData.aspect_ratio = o.aspectRatio
    else if (o.aspect_ratio) nano3FormData.aspect_ratio = o.aspect_ratio
    if (o.resolution) nano3FormData.resolution = o.resolution
    if (o.background) nano3FormData.background = o.background
    if (o.outputFormat) nano3FormData.output_format = o.outputFormat
    else if (o.output_format) nano3FormData.output_format = o.output_format
    return
  }
  if (o.model === 'nano-banana-3-layer-decomposition') {
    activeTab.value = 'nano-banana-3-layer-decomposition'
    if (o.imageUrl) nano3LayerFormData.image_url = o.imageUrl
    else if (o.image_url) nano3LayerFormData.image_url = o.image_url
    if (o.prompt != null) nano3LayerFormData.prompt = o.prompt
    if (o.resolution) nano3LayerFormData.resolution = o.resolution
    if (o.aspectRatio) nano3LayerFormData.aspect_ratio = o.aspectRatio
    else if (o.aspect_ratio) nano3LayerFormData.aspect_ratio = o.aspect_ratio
    if (o.numLayers) nano3LayerFormData.num_layers = String(o.numLayers)
    else if (o.num_layers) nano3LayerFormData.num_layers = String(o.num_layers)
    if (Array.isArray(o.layerPrompts)) nano3LayerFormData.layer_prompts_text = o.layerPrompts.join('\n')
    else if (Array.isArray(o.layer_prompts)) nano3LayerFormData.layer_prompts_text = o.layer_prompts.join('\n')
    return
  }
  if (o.model === 'nano-banana-3-segment') {
    activeTab.value = 'nano-banana-3-segment'
    if (o.imageUrl) nano3SegmentFormData.image_url = o.imageUrl
    else if (o.image_url) nano3SegmentFormData.image_url = o.image_url
    if (Array.isArray(o.objects)) nano3SegmentFormData.objects_text = o.objects.join('\n')
    if (o.markedImageUrl) nano3SegmentFormData.marked_image_url = o.markedImageUrl
    else if (o.marked_image_url) nano3SegmentFormData.marked_image_url = o.marked_image_url
    if (o.placement) nano3SegmentFormData.placement = o.placement
    if (o.resolution) nano3SegmentFormData.resolution = o.resolution
    if (o.prompt != null) nano3SegmentFormData.prompt = o.prompt
    return
  }
  if (o.model === 'nano-banana-3-upscale') {
    activeTab.value = 'nano-banana-3-upscale'
    if (o.imageUrl) nano3UpscaleFormData.image_url = o.imageUrl
    else if (o.image_url) nano3UpscaleFormData.image_url = o.image_url
    if (o.resolution) nano3UpscaleFormData.resolution = o.resolution
    if (o.outputFormat) nano3UpscaleFormData.output_format = o.outputFormat
    else if (o.output_format) nano3UpscaleFormData.output_format = o.output_format
    return
  }
  if (o.model === 'nano-banana-2-lite') {
    activeTab.value = 'nano-banana-2-lite'
    if (o.prompt != null) nano2LiteFormData.prompt = o.prompt
    if (Array.isArray(o.imageUrls)) nano2LiteFormData.image_urls = [...o.imageUrls]
    else if (Array.isArray(o.image_urls)) nano2LiteFormData.image_urls = [...o.image_urls]
    if (o.aspectRatio) nano2LiteFormData.aspect_ratio = o.aspectRatio
    else if (o.aspect_ratio) nano2LiteFormData.aspect_ratio = o.aspect_ratio
    else if (o.imageSize) nano2LiteFormData.aspect_ratio = o.imageSize
    return
  }
  if (o.model === 'nano-banana-2-1') {
    activeTab.value = 'nano-banana-2-1'
    if (o.prompt != null) nano21FormData.prompt = o.prompt
    if (Array.isArray(o.imageInput)) nano21FormData.image_input = [...o.imageInput]
    else if (Array.isArray(o.image_input)) nano21FormData.image_input = [...o.image_input]
    if (o.aspectRatio) nano21FormData.aspect_ratio = o.aspectRatio
    else if (o.aspect_ratio) nano21FormData.aspect_ratio = o.aspect_ratio
    else if (o.imageSize) nano21FormData.aspect_ratio = o.imageSize
    if (o.resolution) nano21FormData.resolution = o.resolution
    if (o.outputFormat) nano21FormData.output_format = o.outputFormat === 'jpeg' ? 'jpg' : (o.outputFormat || 'jpg')
    if (o.output_format) nano21FormData.output_format = o.output_format === 'jpeg' ? 'jpg' : (o.output_format || 'jpg')
    return
  }
  if (o.model === 'nano-banana-pro' || o.imageInput || o.image_input != null || o.resolution) {
    if (o.model === 'nano-banana-2') {
      activeTab.value = 'nano-banana-2'
      if (o.prompt != null) nano2FormData.prompt = o.prompt
      if (Array.isArray(o.imageInput)) nano2FormData.image_input = [...o.imageInput]
      else if (Array.isArray(o.image_input)) nano2FormData.image_input = [...o.image_input]
      if (o.aspect_ratio) nano2FormData.aspect_ratio = o.aspect_ratio
      if (o.imageSize) nano2FormData.aspect_ratio = o.imageSize
      if (o.resolution) nano2FormData.resolution = o.resolution
      if (o.outputFormat) nano2FormData.output_format = o.outputFormat === 'jpeg' ? 'jpg' : (o.outputFormat || 'jpg')
      if (o.output_format) nano2FormData.output_format = o.output_format === 'jpeg' ? 'jpg' : (o.output_format || 'jpg')
      return
    }
    activeTab.value = 'nano-banana-pro'
    if (o.prompt != null) proFormData.prompt = o.prompt
    if (Array.isArray(o.imageInput)) proFormData.image_input = [...o.imageInput]
    else if (Array.isArray(o.image_input)) proFormData.image_input = [...o.image_input]
    if (o.aspect_ratio) proFormData.aspect_ratio = o.aspect_ratio
    if (o.imageSize) proFormData.aspect_ratio = o.imageSize
    if (o.resolution) proFormData.resolution = o.resolution
    if (o.outputFormat) proFormData.output_format = o.outputFormat === 'jpeg' ? 'jpg' : (o.outputFormat || 'png')
    if (o.output_format) proFormData.output_format = o.output_format === 'jpeg' ? 'jpg' : (o.output_format || 'png')
  } else if (o.model === 'nano-banana-edit' || (Array.isArray(o.imageUrls) && o.imageUrls.length) || (Array.isArray(o.image_urls) && o.image_urls.length)) {
    activeTab.value = 'nano-banana-edit'
    if (o.prompt != null) editFormData.prompt = o.prompt
    if (Array.isArray(o.imageUrls)) editFormData.image_urls = [...o.imageUrls]
    if (Array.isArray(o.image_urls)) editFormData.image_urls = [...o.image_urls]
    if (o.outputFormat) editFormData.output_format = o.outputFormat === 'jpg' ? 'jpeg' : (o.outputFormat || 'png')
    if (o.output_format) editFormData.output_format = o.output_format === 'jpg' ? 'jpeg' : (o.output_format || 'png')
    if (o.imageSize) editFormData.image_size = o.imageSize
    if (o.image_size) editFormData.image_size = o.image_size
  } else {
    activeTab.value = 'nano-banana'
    if (o.prompt != null) formData.prompt = o.prompt
    if (o.outputFormat) formData.output_format = o.outputFormat === 'jpg' ? 'jpeg' : (o.outputFormat || 'png')
    if (o.output_format) formData.output_format = o.output_format === 'jpg' ? 'jpeg' : (o.output_format || 'png')
    if (o.imageSize) formData.image_size = o.imageSize
    if (o.image_size) formData.image_size = o.image_size
  }
}

function getRouteRecordId() { return route.query['record-id'] || '' }
async function loadDetailByRecordId(recordId) {
  if (!recordId) return
  if (getRouteRecordId() !== recordId) return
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
      pollRecordByStatus(recordId, { getIsCancelled: () => getRouteRecordId() !== recordId }).then((result) => {
        if (getRouteRecordId() !== recordId) return
        detailData.value = result
        if (result?.originalData) fillFormFromOriginalData(result.originalData)
      }).catch(() => {})
    }
  } catch (e) {
    console.error('Load record detail failed:', e)
  } finally {
    if (loadingRecordId.value === recordId) loadingRecordId.value = null
  }
}

watch(() => route.query['record-id'], (recordId) => {
  if (recordId) loadDetailByRecordId(recordId)
  else { loadingRecordId.value = null; detailData.value = null }
}, { immediate: true })

const { fetchPrices, getPrice, formatCredits, discount } = useModelPrice()
onMounted(() => { fetchPrices() })
const batchUploadUrl = useBatchUploadUrl()
const { getUrlsForFiles } = useFileUploadUrlCache()

const discountText = computed(() => {
  const rate = Number(discount?.value ?? 1)
  if (Number.isNaN(rate) || rate <= 0 || rate === 1) return ''
  const percent = (rate * 100).toFixed(0)
  return ` · ${percent}%`
})

const nanoBananaPriceText = computed(() => {
  const credits = getPrice('nano-banana')
  const str = formatCredits(credits)
  if (!str) return ''
  return `· ${str} credits${discountText.value}`
})
const nanoBananaEditPriceText = computed(() => {
  const credits = getPrice('nano-banana-edit')
  const str = formatCredits(credits)
  if (!str) return ''
  return `· ${str} credits${discountText.value}`
})
const nanoBananaProPriceText = computed(() => {
  const credits = getPrice('nano-banana-pro', {
    quality: proFormData.resolution,
    duration: 0,
    size: '',
    batchSize: 1,
    speed: 'none',
    scene: 'generate'
  })
  const str = formatCredits(credits)
  if (!str) return ''
  return `· ${str} credits${discountText.value}`
})
const nanoBanana2PriceText = computed(() => {
  const credits = getPrice('nano-banana-2', {
    quality: nano2FormData.resolution,
    duration: 0,
    size: '',
    batchSize: 1,
    speed: 'none',
    scene: 'generate'
  })
  const str = formatCredits(credits)
  if (!str) return ''
  return `· ${str} credits${discountText.value}`
})
// 2 Lite：ONCE 直接匹配（单档固定价），无需 formFields
const nanoBanana2LitePriceText = computed(() => {
  const credits = getPrice('nano-banana-2-lite')
  const str = formatCredits(credits)
  if (!str) return ''
  return `· ${str} credits${discountText.value}`
})
// 2.1：RULE 按 resolution 命中（与 nano-banana-pro / nano-banana-2 同款 quality 口径）
const nanoBanana21PriceText = computed(() => {
  const credits = getPrice('nano-banana-2-1', {
    quality: nano21FormData.resolution,
    duration: 0,
    size: '',
    batchSize: 1,
    speed: 'none',
    scene: 'generate'
  })
  const str = formatCredits(credits)
  if (!str) return ''
  return `· ${str} credits${discountText.value}`
})

// Nano Banana 3 家族：QUALITY 整单绝对价，仅传 quality（同 seedream layer 先例，避免多余 key 导致 no-match）
const nanoBanana3PriceText = computed(() => {
  const credits = getPrice('nano-banana-3', { quality: nano3FormData.resolution })
  const str = formatCredits(credits)
  if (!str) return ''
  return `· ${str} credits${discountText.value}`
})
const nanoBanana3LayerPriceText = computed(() => {
  const credits = getPrice('nano-banana-3-layer-decomposition', { quality: nano3LayerFormData.resolution })
  const str = formatCredits(credits)
  if (!str) return ''
  return `· ${str} credits${discountText.value}`
})
const nanoBanana3SegmentPriceText = computed(() => {
  const credits = getPrice('nano-banana-3-segment', { quality: nano3SegmentFormData.resolution })
  const str = formatCredits(credits)
  if (!str) return ''
  return `· ${str} credits${discountText.value}`
})
const nanoBanana3UpscalePriceText = computed(() => {
  const credits = getPrice('nano-banana-3-upscale', { quality: nano3UpscaleFormData.resolution })
  const str = formatCredits(credits)
  if (!str) return ''
  return `· ${str} credits${discountText.value}`
})

const getAuthToken = () => {
  if (!import.meta.client) return null
  try {
    if (token?.value) return token.value
    return localStorage.getItem('auth_token')
  } catch {
    return localStorage.getItem('auth_token')
  }
}

const uploadFilesToUrls = async (files, onProgress) => {
  if (!files || files.length === 0) return []
  const formDataUpload = new FormData()
  const fileList = Array.isArray(files) ? files : [files]
  fileList.forEach(f => formDataUpload.append('file', f))
  const headers = { Accept: 'application/json' }
  const authToken = getAuthToken()
  if (authToken) headers['Authorization'] = `Bearer ${authToken}`
  const response = await fetch(batchUploadUrl, {
    method: 'POST',
    headers,
    body: formDataUpload,
    credentials: 'include'
  })
  const data = await parseBatchUploadFetchResponse(response)
  const urls = data?.data?.urls || data?.fileUrls || (Array.isArray(data?.data) ? data.data : [])
  if (!Array.isArray(urls) || urls.length === 0) throw new Error('Invalid response: file URLs not found')
  return urls
}

// 计算属性
const canGenerate = computed(() => !!formData.prompt.trim())
const canGenerateEdit = computed(() => {
  if (!editFormData.prompt.trim()) return false
  return editFormData.image_urls.length >= 1 && editFormData.image_urls.length <= 10
})

const canGeneratePro = computed(() => {
  const promptOk = proFormData.prompt.trim().length > 0
  const imagesOk = proFormData.image_input.length >= 1 && proFormData.image_input.length <= 10
  return promptOk && imagesOk
})
const canGenerateNano2 = computed(() => {
  const promptOk = nano2FormData.prompt.trim().length > 0 && nano2FormData.prompt.trim().length <= 20000
  const imagesOk = nano2FormData.image_input.length >= 0 && nano2FormData.image_input.length <= 14
  return promptOk && imagesOk
})
const canGenerateNano2Lite = computed(() => {
  const p = nano2LiteFormData.prompt.trim()
  const promptOk = p.length > 0 && p.length <= 20000
  const imagesOk = nano2LiteFormData.image_urls.length >= 0 && nano2LiteFormData.image_urls.length <= 10
  return promptOk && imagesOk
})
const canGenerateNano21 = computed(() => {
  const p = nano21FormData.prompt.trim()
  const promptOk = p.length > 0 && p.length <= 20000
  const imagesOk = nano21FormData.image_input.length >= 0 && nano21FormData.image_input.length <= 10
  return promptOk && imagesOk
})

// Nano Banana 3 家族校验（对齐 DTO validateMediaWithException）
const nano3LayerPromptLines = computed(() => nano3LayerFormData.layer_prompts_text.split('\n').map(s => s.trim()).filter(Boolean))
const nano3ObjectLines = computed(() => nano3SegmentFormData.objects_text.split('\n').map(s => s.trim()).filter(Boolean))
const canGenerateNano3 = computed(() => {
  const p = nano3FormData.prompt.trim()
  if (!p.length || p.length > 20000) return false
  if (nano3FormData.image_input.length > 14) return false
  if (nano3FormData.mask_url) {
    if (nano3FormData.aspect_ratio !== 'auto') return false
    if (nano3FormData.background === 'transparent' || nano3FormData.background === 'opaque') return false
    if (nano3FormData.video_url) return false
    if (!nano3FormData.image_input.length) return false
  }
  return true
})
const canGenerateNano3Layer = computed(() => {
  if (!nano3LayerFormData.image_url) return false
  if (nano3LayerFormData.prompt.trim().length > 2000) return false
  const lines = nano3LayerPromptLines.value
  if (lines.length && (lines.length < 3 || lines.length > 6)) return false
  return true
})
const canGenerateNano3Segment = computed(() => {
  if (!nano3SegmentFormData.image_url) return false
  if (nano3SegmentFormData.prompt.trim().length > 500) return false
  const objs = nano3ObjectLines.value
  if (objs.length > 6 || objs.some(l => l.length > 200)) return false
  // objects 与 marked_image_url 至少其一
  return objs.length > 0 || !!nano3SegmentFormData.marked_image_url
})
const canGenerateNano3Upscale = computed(() => !!nano3UpscaleFormData.image_url)

// 方法
const getPromptPlaceholder = () => 'Describe the image content you want to generate...'
const getPromptHint = () => 'Provide detailed image content description, supports up to 5000 characters'

// Nano Banana Edit：上传图片得到 image_urls（1-10）
const handleEditImageUpdate = async (files) => {
  if (!files || (Array.isArray(files) && files.length === 0)) {
    editFormData.image_urls = []
    editImageUploadRef.value?.clearFiles?.()
    return
  }
  const fileList = Array.isArray(files) ? files : [files]
  if (fileList.length > 10) {
    showError('Image files must contain 1 to 10 images')
    return
  }
  isUploadingEdit.value = true
  try {
    editFormData.image_urls = await getUrlsForFiles(fileList, uploadFilesToUrls)
  } catch (error) {
    console.error('Edit images upload error:', error)
    showError(error.message || 'Failed to upload images')
    editFormData.image_urls = []
    editImageUploadRef.value?.clearFiles?.()
  } finally {
    isUploadingEdit.value = false
  }
}

// Pro：上传图片得到 imageInput（1-10）
const handleProImageUpdate = async (files) => {
  if (!files || (Array.isArray(files) && files.length === 0)) {
    proFormData.image_input = []
    proImageUploadRef.value?.clearFiles?.()
    return
  }
  const fileList = Array.isArray(files) ? files : [files]
  if (fileList.length > 10) {
    showError('Image files must contain 1 to 10 images')
    return
  }
  isUploadingPro.value = true
  try {
    proFormData.image_input = await getUrlsForFiles(fileList, uploadFilesToUrls)
  } catch (error) {
    console.error('Pro images upload error:', error)
    showError(error.message || 'Failed to upload images')
    proFormData.image_input = []
    proImageUploadRef.value?.clearFiles?.()
  } finally {
    isUploadingPro.value = false
  }
}
const handleNano2ImageUpdate = async (files) => {
  if (!files || (Array.isArray(files) && files.length === 0)) {
    nano2FormData.image_input = []
    nano2ImageUploadRef.value?.clearFiles?.()
    return
  }
  const fileList = Array.isArray(files) ? files : [files]
  if (fileList.length > 14) {
    showError('Image files must contain up to 14 images')
    return
  }
  isUploadingNano2.value = true
  try {
    nano2FormData.image_input = await getUrlsForFiles(fileList, uploadFilesToUrls)
  } catch (error) {
    console.error('Nano Banana 2 images upload error:', error)
    showError(error.message || 'Failed to upload images')
    nano2FormData.image_input = []
    nano2ImageUploadRef.value?.clearFiles?.()
  } finally {
    isUploadingNano2.value = false
  }
}

// 2 Lite：上传 0-10 张参考图 → image_urls
const handleNano2LiteImageUpdate = async (files) => {
  if (!files || (Array.isArray(files) && files.length === 0)) {
    nano2LiteFormData.image_urls = []
    nano2LiteImageUploadRef.value?.clearFiles?.()
    return
  }
  const fileList = Array.isArray(files) ? files : [files]
  if (fileList.length > 10) {
    showError('Image files must contain up to 10 images')
    return
  }
  isUploadingNano2Lite.value = true
  try {
    nano2LiteFormData.image_urls = await getUrlsForFiles(fileList, uploadFilesToUrls)
  } catch (error) {
    console.error('Nano Banana 2 Lite images upload error:', error)
    showError(error.message || 'Failed to upload images')
    nano2LiteFormData.image_urls = []
    nano2LiteImageUploadRef.value?.clearFiles?.()
  } finally {
    isUploadingNano2Lite.value = false
  }
}

// 2.1：上传 0-10 张参考图 → image_input
const handleNano21ImageUpdate = async (files) => {
  if (!files || (Array.isArray(files) && files.length === 0)) {
    nano21FormData.image_input = []
    nano21ImageUploadRef.value?.clearFiles?.()
    return
  }
  const fileList = Array.isArray(files) ? files : [files]
  if (fileList.length > 10) {
    showError('Image files must contain up to 10 images')
    return
  }
  isUploadingNano21.value = true
  try {
    nano21FormData.image_input = await getUrlsForFiles(fileList, uploadFilesToUrls)
  } catch (error) {
    console.error('Nano Banana 2.1 images upload error:', error)
    showError(error.message || 'Failed to upload images')
    nano21FormData.image_input = []
    nano21ImageUploadRef.value?.clearFiles?.()
  } finally {
    isUploadingNano21.value = false
  }
}

// Nano Banana 3：参考图 0-14 → image_input
const handleNano3ImageUpdate = async (files) => {
  if (!files || (Array.isArray(files) && files.length === 0)) {
    nano3FormData.image_input = []
    nano3ImageUploadRef.value?.clearFiles?.()
    return
  }
  const fileList = Array.isArray(files) ? files : [files]
  if (fileList.length > 14) {
    showError('Image files must contain up to 14 images')
    return
  }
  isUploadingNano3.value = true
  try {
    nano3FormData.image_input = await getUrlsForFiles(fileList, uploadFilesToUrls)
  } catch (error) {
    console.error('Nano Banana 3 images upload error:', error)
    showError(error.message || 'Failed to upload images')
    nano3FormData.image_input = []
    nano3ImageUploadRef.value?.clearFiles?.()
  } finally {
    isUploadingNano3.value = false
  }
}

// Nano Banana 3：蒙版图（单张）→ mask_url；设定后锁定 aspect auto / background auto，与 video 互斥
const handleNano3MaskUpdate = async (files) => {
  if (!files || (Array.isArray(files) && files.length === 0)) {
    nano3FormData.mask_url = ''
    nano3MaskUploadRef.value?.clearFiles?.()
    return
  }
  const fileList = Array.isArray(files) ? files : [files]
  isUploadingNano3.value = true
  try {
    const urls = await getUrlsForFiles(fileList.slice(0, 1), uploadFilesToUrls)
    nano3FormData.mask_url = urls[0] || ''
    if (nano3FormData.mask_url) {
      nano3FormData.aspect_ratio = 'auto'
      nano3FormData.background = 'auto'
      nano3FormData.video_url = ''
    }
  } catch (error) {
    console.error('Nano Banana 3 mask upload error:', error)
    showError(error.message || 'Failed to upload mask image')
    nano3FormData.mask_url = ''
    nano3MaskUploadRef.value?.clearFiles?.()
  } finally {
    isUploadingNano3.value = false
  }
}

function triggerNano3VideoPick() {
  if (isDetailView.value) return
  nano3VideoInputRef.value?.click()
}

// Nano Banana 3：参考视频（单个）→ video_url；与 mask 互斥
async function handleNano3VideoChange(e) {
  const file = e.target?.files?.[0]
  e.target.value = ''
  if (!file) return
  if (nano3FormData.mask_url) {
    showError('Reference video cannot be used together with mask image')
    return
  }
  isUploadingNano3Video.value = true
  try {
    const urls = await getUrlsForFiles([file], uploadFilesToUrls)
    nano3FormData.video_url = urls[0] || ''
  } catch (error) {
    console.error('Nano Banana 3 video upload error:', error)
    showError(error.message || 'Failed to upload video')
  } finally {
    isUploadingNano3Video.value = false
  }
}

function setNano3Aspect(ratio) {
  if (nano3FormData.mask_url && ratio !== 'auto') {
    showError('Aspect ratio must stay auto when a mask image is set')
    return
  }
  nano3FormData.aspect_ratio = ratio
}

function setNano3Background(bg) {
  if (nano3FormData.mask_url && bg !== 'auto') {
    showError('Background must stay auto when a mask image is set')
    return
  }
  nano3FormData.background = bg
}

// 单图上传通用：layer / segment 源图 / upscale
const handleSingleImageField = (target, uploading) => async (files) => {
  if (!files || (Array.isArray(files) && files.length === 0)) {
    target.image_url = ''
    return
  }
  const fileList = Array.isArray(files) ? files : [files]
  uploading.value = true
  try {
    const urls = await getUrlsForFiles(fileList.slice(0, 1), uploadFilesToUrls)
    target.image_url = urls[0] || ''
  } catch (error) {
    console.error('Nano Banana 3 image upload error:', error)
    showError(error.message || 'Failed to upload image')
    target.image_url = ''
  } finally {
    uploading.value = false
  }
}
const handleNano3LayerImageUpdate = handleSingleImageField(nano3LayerFormData, isUploadingNano3Layer)
const handleNano3SegmentImageUpdate = handleSingleImageField(nano3SegmentFormData, isUploadingNano3Segment)
const handleNano3UpscaleImageUpdate = handleSingleImageField(nano3UpscaleFormData, isUploadingNano3Upscale)

// Nano Banana 3 Segment：标注图（单张）→ marked_image_url
const handleNano3MarkedUpdate = async (files) => {
  if (!files || (Array.isArray(files) && files.length === 0)) {
    nano3SegmentFormData.marked_image_url = ''
    nano3MarkedImageUploadRef.value?.clearFiles?.()
    return
  }
  const fileList = Array.isArray(files) ? files : [files]
  isUploadingNano3Segment.value = true
  try {
    const urls = await getUrlsForFiles(fileList.slice(0, 1), uploadFilesToUrls)
    nano3SegmentFormData.marked_image_url = urls[0] || ''
  } catch (error) {
    console.error('Nano Banana 3 marked image upload error:', error)
    showError(error.message || 'Failed to upload marked image')
    nano3SegmentFormData.marked_image_url = ''
    nano3MarkedImageUploadRef.value?.clearFiles?.()
  } finally {
    isUploadingNano3Segment.value = false
  }
}

const generateImage = async () => {
  if (!canGenerate.value) return
  const promptTrim = formData.prompt.trim()
  if (promptTrim.length > 5000) {
    showError('Prompt cannot exceed 5000 characters')
    return
  }
  isGenerating.value = true
  try {
    const body = {
      model: 'nano-banana',
      prompt: promptTrim,
      outputFormat: formData.output_format,
      imageSize: formData.image_size
    }
    const data = await post('/api/image/nano-banana/generate', body)
    const recordId = data?.recordId ?? data?.data?.recordId
    if (recordId) {
      router.push(`${nanoBananaTabToPath[activeTab.value] || '/home/nano-banana/generate'}?record-id=${encodeURIComponent(recordId)}`)
      return
    }
    const url = data?.outputUrls?.[0] ?? data?.url ?? data?.imageUrl ?? data?.data?.url ?? data?.data?.imageUrl
    if (url && typeof url === 'string') {
      generatedImages.value.unshift({
        id: Date.now(),
        url,
        prompt: formData.prompt,
        output_format: formData.output_format,
        image_size: formData.image_size,
        timestamp: new Date().toLocaleTimeString()
      })
    } else {
      showError('No image URL in response')
    }
  } catch (error) {
    console.error('Failed to generate image:', error)
    if (!error?.__fromApi) showError(error.message || 'Failed to generate image, please try again')
  } finally {
    isGenerating.value = false
  }
}

const generateImageEdit = async () => {
  if (!canGenerateEdit.value) return
  const promptTrim = editFormData.prompt.trim()
  if (promptTrim.length > 5000) {
    showError('Prompt cannot exceed 5000 characters')
    return
  }
  if (editFormData.image_urls.length < 1 || editFormData.image_urls.length > 10) {
    showError('Please upload 1 to 10 images')
    return
  }
  isGenerating.value = true
  try {
    const body = {
      model: 'nano-banana-edit',
      prompt: promptTrim,
      imageUrls: editFormData.image_urls,
      outputFormat: editFormData.output_format,
      imageSize: editFormData.image_size
    }
    const data = await post('/api/image/nano-banana/edit', body)
    const recordId = data?.recordId ?? data?.data?.recordId
    if (recordId) {
      router.push(`${nanoBananaTabToPath[activeTab.value] || '/home/nano-banana/edit'}?record-id=${encodeURIComponent(recordId)}`)
      return
    }
    const url = data?.outputUrls?.[0] ?? data?.url ?? data?.imageUrl ?? data?.data?.url ?? data?.data?.imageUrl
    if (url && typeof url === 'string') {
      generatedImages.value.unshift({
        id: Date.now(),
        url,
        prompt: editFormData.prompt,
        output_format: editFormData.output_format,
        image_size: editFormData.image_size,
        timestamp: new Date().toLocaleTimeString()
      })
    } else {
      showError('No image URL in response')
    }
  } catch (error) {
    console.error('Failed to generate image:', error)
    if (!error?.__fromApi) showError(error.message || 'Failed to generate image, please try again')
  } finally {
    isGenerating.value = false
  }
}

const downloadImage = (image) => {
  const link = document.createElement('a')
  link.href = image.url
  link.download = `nano-banana-${Date.now()}.${image.output_format}`
  link.click()
}

const copyImageUrl = async (image) => {
  try {
    await navigator.clipboard.writeText(image.url)
    showSuccess('Image URL copied to clipboard')
  } catch (error) {
    console.error('Failed to copy:', error)
  }
}

const generateImagePro = async () => {
  if (!canGeneratePro.value) return
  const promptTrim = proFormData.prompt.trim()
  if (promptTrim.length > 5000) {
    showError('Prompt cannot exceed 5000 characters')
    return
  }
  if (proFormData.image_input.length < 1 || proFormData.image_input.length > 10) {
    showError('Image files must contain 1 to 10 images')
    return
  }
  isGenerating.value = true
  try {
    const outputFormat = proFormData.output_format === 'jpg' ? 'jpeg' : proFormData.output_format
    const body = {
      model: 'nano-banana-pro',
      prompt: promptTrim,
      imageInput: proFormData.image_input,
      resolution: proFormData.resolution,
      outputFormat,
      imageSize: proFormData.aspect_ratio
    }
    const data = await post('/api/image/nano-banana-pro/generate', body)
    const recordId = data?.recordId ?? data?.data?.recordId
    if (recordId) {
      router.push(`${nanoBananaTabToPath[activeTab.value] || '/home/nano-banana/pro-generate'}?record-id=${encodeURIComponent(recordId)}`)
      return
    }
    const url = data?.outputUrls?.[0] ?? data?.url ?? data?.imageUrl ?? data?.data?.url ?? data?.data?.imageUrl
    if (url && typeof url === 'string') {
      generatedImages.value.unshift({
        id: Date.now(),
        url,
        prompt: proFormData.prompt,
        aspect_ratio: proFormData.aspect_ratio,
        resolution: proFormData.resolution,
        output_format: proFormData.output_format,
        timestamp: new Date().toLocaleTimeString()
      })
    } else {
      showError('No image URL in response')
    }
  } catch (error) {
    console.error('Failed to generate image:', error)
    if (!error?.__fromApi) showError(error.message || 'Failed to generate image, please try again')
  } finally {
    isGenerating.value = false
  }
}
const generateImageV2 = async () => {
  if (!canGenerateNano2.value) return
  const promptTrim = nano2FormData.prompt.trim()
  if (promptTrim.length > 20000) {
    showError('Prompt cannot exceed 20000 characters')
    return
  }
  isGenerating.value = true
  try {
    const body = {
      model: 'nano-banana-2',
      prompt: promptTrim,
      aspectRatio: nano2FormData.aspect_ratio,
      outputFormat: nano2FormData.output_format,
      resolution: nano2FormData.resolution
    }
    if (nano2FormData.image_input.length > 0) body.imageInput = nano2FormData.image_input
    const data = await post('/api/image/nano-banana-2/generate', body)
    const recordId = data?.recordId ?? data?.data?.recordId ?? data?.data?.id ?? data?.id
    if (recordId) {
      const target = `${nanoBananaTabToPath[activeTab.value] || '/home/nano-banana/nano-banana-2'}?record-id=${encodeURIComponent(recordId)}`
      detailData.value = null
      generatedImages.value = []
      await router.push(target)
      return
    }
    const url = data?.outputUrls?.[0] ?? data?.url ?? data?.imageUrl ?? data?.data?.url ?? data?.data?.imageUrl
    if (url && typeof url === 'string') {
      generatedImages.value.unshift({
        id: Date.now(),
        url,
        prompt: nano2FormData.prompt,
        aspect_ratio: nano2FormData.aspect_ratio,
        resolution: nano2FormData.resolution,
        output_format: nano2FormData.output_format,
        timestamp: new Date().toLocaleTimeString()
      })
    } else {
      showError('No image URL in response')
    }
  } catch (error) {
    console.error('Failed to generate image:', error)
    if (!error?.__fromApi) showError(error.message || 'Failed to generate image, please try again')
  } finally {
    isGenerating.value = false
  }
}

// Nano Banana 2 Lite：文生图/图生图合一，字段 imageUrls（0-10），无 resolution / outputFormat
const generateImageNano2Lite = async () => {
  if (!canGenerateNano2Lite.value) return
  const promptTrim = nano2LiteFormData.prompt.trim()
  if (promptTrim.length > 20000) {
    showError('Prompt cannot exceed 20000 characters')
    return
  }
  isGenerating.value = true
  try {
    const body = {
      model: 'nano-banana-2-lite',
      prompt: promptTrim,
      aspectRatio: nano2LiteFormData.aspect_ratio
    }
    if (nano2LiteFormData.image_urls.length > 0) body.imageUrls = nano2LiteFormData.image_urls
    const data = await post('/api/image/nano-banana-2-lite/generate', body)
    const recordId = data?.recordId ?? data?.data?.recordId ?? data?.data?.id ?? data?.id
    if (recordId) {
      const target = `${nanoBananaTabToPath[activeTab.value] || '/home/nano-banana/nano-banana-2-lite'}?record-id=${encodeURIComponent(recordId)}`
      detailData.value = null
      generatedImages.value = []
      await router.push(target)
      return
    }
    const url = data?.outputUrls?.[0] ?? data?.url ?? data?.imageUrl ?? data?.data?.url ?? data?.data?.imageUrl
    if (url && typeof url === 'string') {
      generatedImages.value.unshift({
        id: Date.now(),
        url,
        prompt: nano2LiteFormData.prompt,
        aspect_ratio: nano2LiteFormData.aspect_ratio,
        output_format: 'png',
        timestamp: new Date().toLocaleTimeString()
      })
    } else {
      showError('No image URL in response')
    }
  } catch (error) {
    console.error('Failed to generate image:', error)
    if (!error?.__fromApi) showError(error.message || 'Failed to generate image, please try again')
  } finally {
    isGenerating.value = false
  }
}

// Nano Banana 2.1：QUALITY 绝对价，字段 imageInput（0-10），resolution 1K/2K/4K 计费维度
const generateImageNano21 = async () => {
  if (!canGenerateNano21.value) return
  const promptTrim = nano21FormData.prompt.trim()
  if (promptTrim.length > 20000) {
    showError('Prompt cannot exceed 20000 characters')
    return
  }
  isGenerating.value = true
  try {
    const body = {
      model: 'nano-banana-2-1',
      prompt: promptTrim,
      aspectRatio: nano21FormData.aspect_ratio,
      resolution: nano21FormData.resolution,
      outputFormat: nano21FormData.output_format
    }
    if (nano21FormData.image_input.length > 0) body.imageInput = nano21FormData.image_input
    const data = await post('/api/image/nano-banana-2-1/generate', body)
    const recordId = data?.recordId ?? data?.data?.recordId ?? data?.data?.id ?? data?.id
    if (recordId) {
      const target = `${nanoBananaTabToPath[activeTab.value] || '/home/nano-banana/nano-banana-2-1'}?record-id=${encodeURIComponent(recordId)}`
      detailData.value = null
      generatedImages.value = []
      await router.push(target)
      return
    }
    const url = data?.outputUrls?.[0] ?? data?.url ?? data?.imageUrl ?? data?.data?.url ?? data?.data?.imageUrl
    if (url && typeof url === 'string') {
      generatedImages.value.unshift({
        id: Date.now(),
        url,
        prompt: nano21FormData.prompt,
        aspect_ratio: nano21FormData.aspect_ratio,
        resolution: nano21FormData.resolution,
        output_format: nano21FormData.output_format,
        timestamp: new Date().toLocaleTimeString()
      })
    } else {
      showError('No image URL in response')
    }
  } catch (error) {
    console.error('Failed to generate image:', error)
    if (!error?.__fromApi) showError(error.message || 'Failed to generate image, please try again')
  } finally {
    isGenerating.value = false
  }
}

const clearResults = () => {
  generatedImages.value = []
}

// Nano Banana 3 家族：提取响应中全部输出图（layer/segment 可能多图）
const extractNano3Urls = (data) => {
  const raw = Array.isArray(data?.outputUrls) ? data.outputUrls : null
  if (raw) {
    const urls = raw.map(u => (typeof u === 'string' ? u : (u?.url ?? u?.imageUrl ?? ''))).filter(Boolean)
    if (urls.length) return urls
  }
  const single = data?.url ?? data?.imageUrl ?? data?.data?.url ?? data?.data?.imageUrl
  return single && typeof single === 'string' ? [single] : []
}

const pushNano3Results = (data, meta) => {
  const urls = extractNano3Urls(data)
  if (!urls.length) {
    showError('No image URL in response')
    return
  }
  urls.forEach((url, i) => {
    generatedImages.value.unshift({
      id: Date.now() + i,
      url,
      prompt: meta.prompt || '',
      image_size: meta.image_size,
      output_format: meta.output_format,
      timestamp: new Date().toLocaleTimeString()
    })
  })
}

const nano3AfterSubmit = async (data, fallbackPath) => {
  const recordId = data?.recordId ?? data?.data?.recordId ?? data?.data?.id ?? data?.id
  if (recordId) {
    const target = `${nanoBananaTabToPath[activeTab.value] || fallbackPath}?record-id=${encodeURIComponent(recordId)}`
    detailData.value = null
    generatedImages.value = []
    await router.push(target)
    return true
  }
  return false
}

// Nano Banana 3：统一入口，prompt 必填，imageInput 0-14，mask/video 互斥（canGenerate 已拦）
const generateImageNano3 = async () => {
  if (!canGenerateNano3.value) return
  const promptTrim = nano3FormData.prompt.trim()
  isGenerating.value = true
  try {
    const body = {
      model: 'nano-banana-3',
      prompt: promptTrim,
      aspectRatio: nano3FormData.aspect_ratio,
      resolution: nano3FormData.resolution,
      background: nano3FormData.background,
      outputFormat: nano3FormData.output_format
    }
    if (nano3FormData.image_input.length > 0) body.imageInput = nano3FormData.image_input
    if (nano3FormData.video_url) body.videoUrl = nano3FormData.video_url
    if (nano3FormData.mask_url) body.maskUrl = nano3FormData.mask_url
    const data = await post('/api/image/nano-banana-3/generate', body)
    if (await nano3AfterSubmit(data, '/home/nano-banana/nano-banana-3')) return
    pushNano3Results(data, {
      prompt: promptTrim,
      image_size: nano3FormData.aspect_ratio,
      output_format: nano3FormData.output_format === 'auto' ? 'png' : nano3FormData.output_format
    })
  } catch (error) {
    console.error('Failed to generate image:', error)
    if (!error?.__fromApi) showError(error.message || 'Failed to generate image, please try again')
  } finally {
    isGenerating.value = false
  }
}

// Nano Banana 3 图层拆解：整单绝对价，layers 为 PNG
const generateImageNano3Layer = async () => {
  if (!canGenerateNano3Layer.value) return
  const lines = nano3LayerPromptLines.value
  if (lines.length && (lines.length < 3 || lines.length > 6)) {
    showError('Per-layer prompts must contain 3 to 6 non-empty lines, or be left empty')
    return
  }
  isGenerating.value = true
  try {
    const body = {
      model: 'nano-banana-3-layer-decomposition',
      imageUrl: nano3LayerFormData.image_url,
      resolution: nano3LayerFormData.resolution,
      aspectRatio: nano3LayerFormData.aspect_ratio,
      numLayers: nano3LayerFormData.num_layers
    }
    if (nano3LayerFormData.prompt.trim()) body.prompt = nano3LayerFormData.prompt.trim()
    if (lines.length) body.layerPrompts = lines
    const data = await post('/api/image/nano-banana-3/layer-decomposition', body)
    if (await nano3AfterSubmit(data, '/home/nano-banana/nano-banana-3-layer-decomposition')) return
    pushNano3Results(data, {
      prompt: nano3LayerFormData.prompt.trim(),
      image_size: `${nano3LayerFormData.resolution} · ${nano3LayerFormData.num_layers} layers`,
      output_format: 'png'
    })
  } catch (error) {
    console.error('Failed to decompose layers:', error)
    if (!error?.__fromApi) showError(error.message || 'Failed to decompose layers, please try again')
  } finally {
    isGenerating.value = false
  }
}

// Nano Banana 3 物体抠图：objects 与 markedImageUrl 至少其一，透明 PNG
const generateImageNano3Segment = async () => {
  if (!canGenerateNano3Segment.value) return
  const objs = nano3ObjectLines.value
  isGenerating.value = true
  try {
    const body = {
      model: 'nano-banana-3-segment',
      imageUrl: nano3SegmentFormData.image_url,
      placement: nano3SegmentFormData.placement,
      resolution: nano3SegmentFormData.resolution
    }
    if (objs.length) body.objects = objs
    if (nano3SegmentFormData.marked_image_url) body.markedImageUrl = nano3SegmentFormData.marked_image_url
    if (nano3SegmentFormData.prompt.trim()) body.prompt = nano3SegmentFormData.prompt.trim()
    const data = await post('/api/image/nano-banana-3/segment', body)
    if (await nano3AfterSubmit(data, '/home/nano-banana/nano-banana-3-segment')) return
    pushNano3Results(data, {
      prompt: objs.join('; ') || nano3SegmentFormData.prompt.trim(),
      image_size: nano3SegmentFormData.resolution,
      output_format: 'png'
    })
  } catch (error) {
    console.error('Failed to segment objects:', error)
    if (!error?.__fromApi) showError(error.message || 'Failed to segment objects, please try again')
  } finally {
    isGenerating.value = false
  }
}

// Nano Banana 3 超分：目标分辨率 2K/4K/8K（无 1K）
const generateImageNano3Upscale = async () => {
  if (!canGenerateNano3Upscale.value) return
  isGenerating.value = true
  try {
    const body = {
      model: 'nano-banana-3-upscale',
      imageUrl: nano3UpscaleFormData.image_url,
      resolution: nano3UpscaleFormData.resolution,
      outputFormat: nano3UpscaleFormData.output_format
    }
    const data = await post('/api/image/nano-banana-3/upscale', body)
    if (await nano3AfterSubmit(data, '/home/nano-banana/nano-banana-3-upscale')) return
    pushNano3Results(data, {
      prompt: '',
      image_size: nano3UpscaleFormData.resolution,
      output_format: nano3UpscaleFormData.output_format === 'auto' ? 'jpeg' : nano3UpscaleFormData.output_format
    })
  } catch (error) {
    console.error('Failed to upscale image:', error)
    if (!error?.__fromApi) showError(error.message || 'Failed to upscale image, please try again')
  } finally {
    isGenerating.value = false
  }
}
</script>

<style scoped>
.nano-banana-tool {
  width: 100%;
  height: 100%;
  padding: 20px;
  background: #ffffff;
  border-radius: 16px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
}

.tool-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 20px;
  border-bottom: 1px solid #e2e8f0;
  margin-bottom: 20px;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 16px;
}

.tool-icon {
  width: 48px;
  height: 48px;
  border-radius: 8px;
  overflow: hidden;
  margin-right: 16px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.tool-icon img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  object-position: center;
}

.tool-info h3 {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
  color: var(--flux-foreground);
}

.tool-info p {
  margin: 0;
  font-size: 14px;
  color: #6b7280;
}

.tool-info p.tool-description {
  line-height: 1.55;
}

/* Function Selection：与 Ideogram mode-tabs 一致 */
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
  align-items: center;
  gap: 6px;
}

.mode-tab:hover {
  border-color: #667eea;
  color: #667eea;
}

.mode-tab.active {
  background: #667eea;
  color: #fff;
  border-color: #667eea;
}

/* Function Selection Section Responsive */
@media (max-width: 768px) {
  .mode-tabs {
    gap: 6px;
  }
  .mode-tab {
    padding: 8px 12px;
    font-size: 13px;
  }
}

.main-content {
  display: flex;
  flex: 1;
  min-height: 0;
  gap: 20px;
}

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

.config-header {
  padding: 0 0 20px 0;
  border-bottom: 1px solid #e2e8f0;
  margin-bottom: 20px;
}

.config-header h4 {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  color: var(--flux-foreground);
}

.config-form {
  flex: 1;
  overflow-y: auto;
}

.config-fieldset {
  border: none;
  margin: 0;
  padding: 0;
}

.form-group {
  margin-bottom: 24px;
}

.form-group label {
  display: block;
  font-size: 14px;
  font-weight: 600;
  color: var(--flux-muted);
  margin-bottom: 8px;
}

.form-input, textarea {
  width: 100%;
  padding: 12px 16px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  font-size: 14px;
  transition: border-color 0.2s ease;
  box-sizing: border-box;
}

.form-input:focus, textarea:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}

.char-count {
  text-align: right;
  font-size: 12px;
  color: #64748b;
  margin-top: 4px;
}

.input-hint {
  font-size: 12px;
  color: #6b7280;
  margin-top: 4px;
  line-height: 1.4;
}

.mode-switch {
  display: flex;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  overflow: hidden;
}

.mode-btn {
  flex: 1;
  padding: 12px 16px;
  border: none;
  background: #f8fafc;
  color: #64748b;
  cursor: pointer;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-size: 14px;
}

.mode-btn:hover {
  background: #f1f5f9;
}

.mode-btn.active {
  background: #667eea;
  color: white;
}

.form-hint {
  margin-top: 6px;
  font-size: 12px;
  color: #64748b;
  line-height: 1.4;
}

.uploading-hint {
  font-size: 12px;
  color: #667eea;
  margin-top: 6px;
  display: flex;
  align-items: center;
  gap: 6px;
}

.tab-group {
  display: flex;
  gap: 8px;
  background: transparent;
  border: none;
  border-radius: 0;
  padding: 0;
  flex-wrap: wrap;
}

.tab-option {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 10px 12px;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s ease;
  font-size: 14px;
  font-weight: 500;
  color: #64748b;
  background: white;
  min-width: 60px;
}

.tab-option:hover {
  background: #f8fafc;
  border-color: #667eea;
  color: #667eea;
}

.tab-option.active {
  background: #667eea;
  border-color: #667eea;
  color: white;
  box-shadow: 0 2px 4px rgba(102, 126, 234, 0.2);
}

.tab-option i {
  font-size: 12px;
}

.generate-btn {
  width: 100%;
  padding: 16px 24px;
  background: linear-gradient(135deg, #667eea, #764ba2);
  color: white;
  border: none;
  border-radius: 12px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.generate-btn:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(102, 126, 234, 0.3);
}

.generate-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  transform: none;
}

.price-tag {
  font-size: 15px;
  font-weight: 500;
  opacity: 0.8;
  margin-left: 4px;
}

/* Usage Tips - Horizontal layout like Suno */
.usage-tips {
  padding: 20px 30px;
  border-top: 1px solid #e2e8f0;
  background: #f8fafc;
}

.tip-item {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
  font-size: 14px;
  color: #64748b;
}

.tip-item:last-child {
  margin-bottom: 0;
}

.tip-icon {
  font-size: 16px;
  flex-shrink: 0;
}

.tip-item strong {
  color: var(--flux-muted);
}

.image-display-panel {
  width: 65%;
  background: #ffffff;
  border-radius: 12px;
  padding: 20px;
  border: 1px solid #e2e8f0;
  min-height: 400px;
  display: flex;
  flex-direction: column;
  min-height: 0;
}

.image-header {
  padding: 24px 24px 16px;
  border-bottom: 1px solid #e5e7eb;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.image-header h4 {
  font-size: 18px;
  font-weight: 600;
  color: var(--flux-foreground);
  margin: 0;
}

.btn-secondary {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 16px;
  background: #f3f4f6;
  color: var(--flux-muted);
  border: 1px solid #d1d5db;
  border-radius: 8px;
  cursor: pointer;
  font-size: 14px;
  transition: all 0.2s ease;
}

.btn-secondary:hover {
  background: #e5e7eb;
}

.image-container {
  flex: 1;
  padding: 30px;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  justify-content: flex-start;
  min-height: 80vh;
  min-height: 0;
  gap: 0;
}

.image-container-main {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 0;
  width: 100%;
}

.tutorial-showcase {
  margin-bottom: 20px;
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
}
.tutorial-showcase-links .tutorial-link:hover {
  text-decoration: underline;
}

.image-showcase {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 20px;
  width: 100%;
}

.image-item {
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s ease;
}

.image-item:hover {
  transform: translateY(-4px);
}

.image-wrapper {
  position: relative;
  aspect-ratio: 1;
  overflow: hidden;
}

.image-wrapper img {
  width: 100%;
  height: 100%;
  /* 按长边等比缩放，完整显示图片，不做裁剪 */
  object-fit: contain;
  object-position: center;
}

.image-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  opacity: 0;
  transition: opacity 0.2s ease;
}

.image-wrapper:hover .image-overlay {
  opacity: 1;
}

.action-btn {
  width: 40px;
  height: 40px;
  background: white;
  border: none;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;
}

.action-btn:hover {
  background: #f3f4f6;
  transform: scale(1.1);
}

.image-info {
  padding: 12px 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 12px;
  color: #6b7280;
}

.image-meta {
  display: flex;
  gap: 8px;
}

.image-size, .image-format {
  padding: 2px 6px;
  background: #f3f4f6;
  border-radius: 4px;
  font-weight: 500;
}

.detail-loading-state,
.detail-failure-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 16px;
  padding: 40px;
  text-align: center;
}
.detail-spinner { font-size: 48px; color: #667eea; }
.detail-loading-state p, .detail-failure-state p { margin: 0; font-size: 16px; color: #64748b; }
.detail-failure-state .failure-icon { font-size: 56px; color: #ef4444; }
.detail-failure-state .failure-message { max-width: 420px; line-height: 1.6; color: var(--flux-muted); }

.detail-ref-urls {
  margin-top: 10px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.detail-ref-urls-links { display: flex; flex-wrap: wrap; gap: 10px; }
.detail-ref-link { font-size: 13px; color: #667eea; text-decoration: none; }
.detail-ref-link:hover { text-decoration: underline; }

.empty-state {
  text-align: center;
  color: #64748b;
  max-width: 200px;
  min-height: 60vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}

.empty-icon {
  font-size: 72px;
  color: #cbd5e1;
  margin-bottom: 24px;
}

.empty-state h3 {
  font-size: 28px;
  font-weight: 600;
  color: var(--flux-foreground);
  margin: 0 0 12px 0;
}

.empty-state p {
  font-size: 16px;
  margin: 0 0 32px 0;
  line-height: 1.6;
}

.empty-features {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.feature-item {
  display: flex;
  align-items: center;
  gap: 12px;
  justify-content: center;
  font-size: 16px;
  color: #64748b;
  padding: 8px 16px;
  background: rgba(102, 126, 234, 0.1);
  border-radius: 8px;
  transition: all 0.3s ease;
}

.feature-item i {
  color: #667eea;
  width: 20px;
  font-size: 18px;
}

/* Responsive Design */
@media (max-width: 1024px) {
  .main-content {
    flex-direction: column;
  }
  
  .config-panel,
  .image-display-panel {
    width: 100%;
  }
}

@media (max-width: 768px) {
  .nano-banana-tool {
    padding: 16px;
  }
  
  .tool-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }
  
  .config-header {
    padding: 0 0 16px 0;
  }
  
  .main-content {
    flex-direction: column;
    padding: 20px;
  }
  
  .config-panel, .image-display-panel {
    min-height: auto;
  }
  
  .tab-group {
    flex-direction: column;
    gap: 8px;
  }
  
  .tab-option {
    padding: 12px 16px;
    font-size: 15px;
  }
  
  .image-showcase {
    grid-template-columns: 1fr;
  }
}

/* Nano Banana 3：隐藏 video 文件选择器与禁用态选项 */
.hidden-file-input {
  display: none;
}

.tab-option.disabled {
  opacity: 0.4;
  cursor: not-allowed;
}
</style>

