<template>
  <div
    :id="data.rootId"
    class="seo-content"
    :class="data.rootClass"
    ref="rootEl"
    itemscope
    itemtype="https://schema.org/SoftwareApplication"
    @click="onContentClick"
  >
    <meta itemprop="name" :content="data.meta.name" />
    <meta itemprop="applicationCategory" :content="data.meta.category || 'MultimediaApplication'" />
    <meta itemprop="operatingSystem" content="Web" />
    <meta itemprop="description" :content="data.meta.description" />

    <div v-if="data.badge" class="version-badge">{{ data.badge }}</div>

    <!-- TOC 锚点导航：≥3 段才显示；高亮由 IntersectionObserver 驱动（仅客户端），点击平滑滚动到对应区块 -->
    <nav v-if="showToc" class="seo-toc" aria-label="Page sections">
      <button
        v-for="item in tocItems"
        :key="item.id"
        type="button"
        class="seo-toc-link"
        :class="{ active: activeTocId === item.id }"
        :aria-current="activeTocId === item.id ? 'true' : undefined"
        @click="scrollToSection(item.id)"
      >
        {{ item.label }}
      </button>
    </nav>

    <template v-for="(section, i) in visibleSections" :key="`${section.type}-${i}`">
      <!-- 按当前路由变化的引导段：{ title, lead }；无数据时回落到段内的静态 html -->
      <section
        v-if="section.type === 'intro' && (intro || section.html)"
        class="info-section workflow-intro"
        aria-labelledby="workflow-intro-heading"
      >
        <h2 id="workflow-intro-heading" class="section-title">{{ intro ? intro.title : section.title }}</h2>
        <p class="tool-sub" v-html="intro ? intro.lead : section.html" />
      </section>

      <!-- 按当前路由变化的定义段：{ title, body }；无数据时回落到段内的静态 html -->
      <section
        v-else-if="section.type === 'definition' && (definition || section.html)"
        class="info-section"
        aria-labelledby="definition-heading"
      >
        <h2 id="definition-heading" class="section-title">{{ definition ? definition.title : section.title }}</h2>
        <p class="tool-sub" v-html="definition ? definition.body : section.html" />
      </section>

      <!-- 固定段落 -->
      <section
        v-else-if="section.type === 'prose'"
        class="info-section"
        :aria-labelledby="section.id"
      >
        <h2 :id="section.id" class="section-title">{{ section.title }}</h2>
        <p class="tool-sub" v-html="section.html" />
      </section>

      <!-- 特性卡片 -->
      <section
        v-else-if="section.type === 'features'"
        class="info-section"
        :aria-labelledby="section.id"
      >
        <h2 :id="section.id" class="section-title">{{ section.title }}</h2>
        <div class="feature-grid">
          <div v-for="(f, fi) in section.items" :key="fi" class="feature-card">
            <div class="feature-icon" aria-hidden="true">{{ f.icon }}</div>
            <div class="feature-title">{{ f.title }}</div>
            <p v-html="f.description" />
          </div>
        </div>
      </section>

      <!-- 场景徽章 -->
      <section
        v-else-if="section.type === 'badges'"
        class="info-section"
        :aria-labelledby="section.id"
      >
        <h2 :id="section.id" class="section-title">{{ section.title }}</h2>
        <div class="scenario-list">
          <span v-for="tag in section.items" :key="tag" class="scenario-badge">{{ tag }}</span>
        </div>
      </section>

      <!-- 表格：headers + rows（单元格支持 HTML） -->
      <section
        v-else-if="section.type === 'table'"
        class="info-section"
        :aria-labelledby="section.id"
      >
        <h2 :id="section.id" class="section-title">{{ section.title }}</h2>
        <p v-if="section.lead" class="section-lead" v-html="section.lead" />
        <div class="compare-table-wrap">
          <table class="compare-table" :aria-label="section.ariaLabel || section.title">
            <thead>
              <tr>
                <th v-for="(h, hi) in section.headers" :key="hi">{{ h }}</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(row, ri) in section.rows" :key="ri">
                <!-- 单元格可以是字符串，也可以是 { html, colspan }（与旧组件的 colspan 对齐） -->
                <td v-for="(cell, ci) in row" :key="ci" :colspan="cell && cell.colspan" v-html="cell && cell.html ? cell.html : cell" />
              </tr>
            </tbody>
          </table>
        </div>
        <p v-if="section.note" class="meta-note" v-html="section.note" />
      </section>

      <!-- FAQ：路由专属问题 + 公共问题；两者皆空时整段不渲染（防 faqByPath 漏登记留下空标题） -->
      <section
        v-else-if="section.type === 'faq' && faqItems.length"
        class="info-section"
        :aria-labelledby="section.id"
      >
        <h2 :id="section.id" class="section-title">{{ section.title }}</h2>
        <div class="faq-list">
          <div
            v-for="(faq, index) in faqItems"
            :key="index"
            class="faq-item"
            :class="{ open: openFaqIndex === index }"
          >
            <button
              type="button"
              class="faq-question"
              :aria-expanded="openFaqIndex === index"
              @click="toggleFaq(index)"
            >
              <span>{{ faq.question }}</span>
              <span class="faq-toggle" aria-hidden="true">{{ openFaqIndex === index ? '➖' : '➕' }}</span>
            </button>
            <div v-show="openFaqIndex === index" class="faq-answer"><div v-html="faq.answer" /></div>
          </div>
        </div>
      </section>

      <!-- 工作流跳转卡片 -->
      <section
        v-else-if="section.type === 'workflows'"
        class="info-section"
        :aria-labelledby="section.id"
      >
        <h2 :id="section.id" class="section-title">{{ section.title }}</h2>
        <p v-if="section.lead" class="section-lead">{{ section.lead }}</p>
        <div class="model-modes-grid">
          <NuxtLink
            v-for="item in section.items"
            :key="item.path"
            :to="item.path"
            class="model-mode-card"
            :class="{ 'model-mode-card--current': isCurrentMode(item.path) }"
            @click.prevent="handleModeClick(item.path)"
          >
            <div class="model-mode-icon" aria-hidden="true"><i :class="item.icon" /></div>
            <h3 class="model-mode-title">{{ item.title }}</h3>
            <p class="model-mode-name">{{ item.name }}</p>
            <p class="model-mode-desc">{{ item.description }}</p>
            <span class="model-mode-cta">{{ isCurrentMode(item.path) ? 'Current workflow' : 'Open this workflow →' }}</span>
          </NuxtLink>
        </div>
      </section>

      <!-- 兜底：个别工具的特有段落直接写 HTML -->
      <section
        v-else-if="section.type === 'html'"
        class="info-section"
        :aria-labelledby="section.id"
      >
        <h2 :id="section.id" class="section-title">{{ section.title }}</h2>
        <div v-html="section.html" />
      </section>
    </template>

    <div
      v-for="(tip, ti) in visibleTips"
      :key="`tip-${ti}`"
      class="upgrade-tip"
      :class="{ 'pricing-tip': tip.pricing }"
      v-html="tip.html"
    />
  </div>
</template>

<script setup>
/**
 * SEO 内容通用渲染器
 *
 * 每个工具只需在 data/seo/*.js 里描述元信息与 sections，模板结构由本组件统一维护，
 * 避免 47 份近乎相同的模板各写一遍（新增工具 = 新增一份数据）。
 */
const props = defineProps({
  data: { type: Object, required: true }
})

const route = useRoute()
const { navigateToToolTop, handleModeClick, watchRouteScroll } = useToolSeoPageScroll()

const currentPath = computed(() => route.path.replace(/\/$/, ''))

const intro = computed(() => props.data.introByPath?.[currentPath.value] || null)
const definition = computed(() => props.data.definitionByPath?.[currentPath.value] || null)
const faqItems = computed(() => [
  ...(props.data.faqByPath?.[currentPath.value] || []),
  ...(props.data.commonFaq || [])
])

/** sections / tips 都可以带 paths 数组，用于「仅在某几个路由显示」的段落 */
const onlyHere = (item) => !item.paths || item.paths.includes(currentPath.value)
const visibleSections = computed(() => (props.data.sections || []).filter(onlyHere))
const visibleTips = computed(() => (props.data.tips || []).filter(onlyHere))

useToolSeoFaqSchema(faqItems)

const openFaqIndex = ref(0)
function toggleFaq(index) {
  openFaqIndex.value = openFaqIndex.value === index ? -1 : index
}

function isCurrentMode(path) {
  return route.path === path || route.path === `${path}/`
}

/** v-html 里的工具内链没有 @click，用事件委托保持「页内切工具」的原有行为 */
function onContentClick(event) {
  const link = event.target?.closest?.('a.seo-inline-link[href^="/home/"]')
  if (!link) return
  event.preventDefault()
  navigateToToolTop(link.getAttribute('href'))
}

const scrollFilter = props.data.watchPathIncludes
if (scrollFilter) watchRouteScroll((path) => path.includes(scrollFilter))

/**
 * TOC 锚点导航 + scrollspy
 *
 * 锚点键直接复用各段 h2 已有的 id（intro/definition 是模板硬编码 id，其余取 section.id），
 * 不给 <section> 元素另加 id，避免同页重复 id 破坏 aria-labelledby 指向。
 * 推导条件与模板各段 v-if 严格镜像，保证 TOC 与实际渲染段落一致。
 */
const rootEl = ref(null)

const tocItems = computed(() => {
  if (props.data.toc === false) return [] // 预留位：数据层可显式关闭 TOC（目前无文件使用）
  const items = []
  for (const section of visibleSections.value) {
    let id = section.id
    let title = section.title
    if (section.type === 'intro') {
      if (!intro.value && !section.html) continue
      id = 'workflow-intro-heading' // 模板硬编码：h2 id 不受 section.id 影响
      title = intro.value?.title || section.title
    } else if (section.type === 'definition') {
      if (!definition.value && !section.html) continue
      id = 'definition-heading'
      title = definition.value?.title || section.title
    } else if (section.type === 'faq') {
      if (!faqItems.value.length) continue // 空 FAQ 段不进 TOC（与 v-if 同步）
    }
    if (!id || !title) continue
    items.push({ id, label: title.replace(/^[\p{Extended_Pictographic}\uFE0F\s]+/u, '') })
  }
  return items
})

const showToc = computed(() => tocItems.value.length >= 3)

const activeTocId = ref(null)

let scrollSpyObserver = null
let scrollSpyVisible = new Set()
let scrollSpyLockTimer = null

/**
 * sticky 页头 + sticky TOC 条的实际高度：
 * 页头含未登录横幅（登录后消失变矮），TOC 桌面可换行 / 移动端单行，两者都非常量。
 * 实测后写入 --seo-header-offset / --seo-toc-height，CSS 的 TOC top / scroll-margin-top
 * 与 IO rootMargin 共用，避免硬编码导致 TOC 被页头盖住、或锚点落点藏在 TOC 条后面。
 * 横幅由 ClientOnly 按登录态异步渲染、TOC 随段数增减出现/消失，mount 后高度还会变
 * → 用同一个 ResizeObserver 盯着页头与 TOC 本身。
 */
let headerOffsetPx = 0
let tocOffsetPx = 0
let offsetResizeObserver = null

function applyOffsets() {
  const header = document.querySelector('.app-header')
  const toc = rootEl.value?.querySelector('.seo-toc')
  const h = header ? header.offsetHeight : headerOffsetPx
  const t = toc ? toc.offsetHeight : 0
  const changed = h !== headerOffsetPx || t !== tocOffsetPx
  headerOffsetPx = h
  tocOffsetPx = t
  rootEl.value?.style.setProperty('--seo-header-offset', `${h}px`)
  rootEl.value?.style.setProperty('--seo-toc-height', `${t}px`)
  // 高度变化会影响 IO rootMargin，重建观察器
  if (changed) setupScrollSpy()
}

function syncOffsets() {
  applyOffsets()
  if (typeof ResizeObserver !== 'undefined') {
    offsetResizeObserver?.disconnect()
    offsetResizeObserver = new ResizeObserver(() => applyOffsets())
    const header = document.querySelector('.app-header')
    if (header) offsetResizeObserver.observe(header)
    const toc = rootEl.value?.querySelector('.seo-toc')
    if (toc) offsetResizeObserver.observe(toc)
  }
}

function sectionAnchorId(el) {
  return el.querySelector('h2[id]')?.id || null
}

/** 取 DOM 顺序最靠前的可见段为 active；全部不可见时保持上一次值（段间隙/页顶不闪跳） */
function refreshActiveToc() {
  if (scrollSpyLockTimer) return
  for (const item of tocItems.value) {
    if (scrollSpyVisible.has(item.id)) {
      activeTocId.value = item.id
      return
    }
  }
}

function teardownScrollSpy() {
  scrollSpyObserver?.disconnect()
  scrollSpyObserver = null
  scrollSpyVisible = new Set()
  if (scrollSpyLockTimer) {
    clearTimeout(scrollSpyLockTimer)
    scrollSpyLockTimer = null
  }
}

function setupScrollSpy() {
  teardownScrollSpy()
  if (!showToc.value || typeof IntersectionObserver === 'undefined') return
  // root=null（视口）：页面滚动发生在 window；顶部扣掉 sticky 页头 + sticky TOC 条实测高度 + 20px 余量，
  // 只把 TOC 下沿到 viewport 40% 视为「当前区」（被 TOC 遮住的段不算可见）
  scrollSpyObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const id = sectionAnchorId(entry.target)
        if (!id) continue
        if (entry.isIntersecting) scrollSpyVisible.add(id)
        else scrollSpyVisible.delete(id)
      }
      refreshActiveToc()
    },
    { root: null, rootMargin: `-${headerOffsetPx + tocOffsetPx + 20}px 0px -60% 0px`, threshold: 0 }
  )
  rootEl.value?.querySelectorAll('.info-section').forEach((el) => {
    if (tocItems.value.some((item) => item.id === sectionAnchorId(el))) {
      scrollSpyObserver.observe(el)
    }
  })
}

function scrollToSection(id) {
  const heading = rootEl.value?.querySelector(`#${CSS.escape(id)}`)
  const section = heading?.closest('.info-section')
  if (!section) return
  activeTocId.value = id
  // 短暂加锁：平滑滚动途中经过中间段时不让 IO 改写高亮，锁释放后按实际可见段刷新
  clearTimeout(scrollSpyLockTimer)
  scrollSpyLockTimer = setTimeout(() => {
    scrollSpyLockTimer = null
    refreshActiveToc()
  }, 600)
  section.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

onMounted(() => {
  syncOffsets()
  setupScrollSpy()
})
onBeforeUnmount(() => {
  offsetResizeObserver?.disconnect()
  offsetResizeObserver = null
  teardownScrollSpy()
})
// 路由切换（同组件实例换 props）或段落增减时重建观察（顺带重测页头/TOC，登录态变化横幅会消失）
watch([currentPath, () => tocItems.value.length], () => {
  // 跨路由重置高亮：section id 在各数据文件间共享（features-heading/faq-heading 等），
  // 不重置会让新页面回顶后错误沿用旧页面遗留的同名 chip 高亮
  activeTocId.value = null
  nextTick(() => {
    if (!rootEl.value) return // 卸载守卫：回调入队后组件被卸载则放弃重建，避免 RO/IO 泄漏
    syncOffsets()
    setupScrollSpy()
  })
})
</script>
