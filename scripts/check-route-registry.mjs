/**
 * 路由登记自检：对比 pages/home 下的实际路由与三张 SEO 登记表 + 首页入口 + 三套路径映射
 * 用法：node scripts/check-route-registry.mjs
 *
 * 三张登记表（详见 docs/NEW_MODEL_CHECKLIST.md 第 6.7 节）：
 *   - server/routes/sitemap.xml.js  → staticPages 的 loc 列表
 *   - nuxt.config.js                → nitro.prerender.routes
 *   - utils/toolBreadcrumbs.js      → CHILD_LABEL_OVERRIDES_BY_ROUTE
 *
 * 三套路径映射（与 pages/home 双向交叉比对，检测改名/删页后的脏登记）：
 *   - constants/routeToToolMap.js（路径→工具名，侧边栏高亮）
 *   - composables/useHomeLayout.js 的 modelToPath（模型 key→路径，历史点击跳转）
 *   - components/tools/*.vue 内各 Tool 组件的 *TabToPath / pathToMode（tab↔路由）
 *
 * 外加首页「100+ AI Models」画廊（components/ImageGallery.vue）的入口卡片：它是硬编码的四行
 * 分类列表，历史上多次出现「工具页与三张表都齐了、画廊漏加」——用户从首页点不进新工具，
 * 而只看登记表的闸门完全发现不了（Grok Chat / Kimi 上线时就是这样漏掉的）。
 */
import fs from 'node:fs'
import path from 'node:path'

const ROOT = process.cwd()
const PAGES_HOME = path.join(ROOT, 'pages', 'home')

/** 收集 pages/home 下的全部路由（index.vue -> 目录本身；支持嵌套目录） */
function collectRoutes(dir, prefix = '/home') {
  const out = []
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      out.push(...collectRoutes(full, `${prefix}/${entry.name}`))
    } else if (entry.name.endsWith('.vue')) {
      const seg = entry.name.replace(/\.vue$/, '')
      out.push(seg === 'index' ? prefix : `${prefix}/${seg}`)
    }
  }
  return out
}

const REGISTERS = [
  { key: 'sitemap', file: 'server/routes/sitemap.xml.js', minSegments: 3 },
  { key: 'prerender', file: 'nuxt.config.js', minSegments: 3 },
  // 面包屑只需三级工具页（/home/{tool}/{child}）
  { key: 'breadcrumb', file: 'utils/toolBreadcrumbs.js', minSegments: 3 }
]

/**
 * 重定向别名页豁免（仅 sitemap）：页面文件是 navigateTo(..., redirectCode: 301) 占位页，
 * 只服务旧链接与站内存量引用。重定向 URL 写进 sitemap 会让 Google 反复抓取并归入
 * 「自动重定向的网页」不收录，故故意不提交（见 docs/NEW_MODEL_CHECKLIST.md「孤儿旧别名页」）。
 * 新增 301 别名页时在此登记，其他两张表（prerender / breadcrumb）仍须正常登记。
 */
const SITEMAP_EXCLUDE = new Set([
  '/home/gpt-image/generate',
  '/home/ideogram/generate'
])

const routes = [...new Set(collectRoutes(PAGES_HOME))].sort()
let missingTotal = 0

/** 工具父页 slug（pages/home/{slug}.vue，即画廊与 footer 链接的落地页） */
const overviewSlugs = fs
  .readdirSync(PAGES_HOME)
  .filter((f) => f.endsWith('.vue') && f !== 'index.vue')
  .map((f) => f.replace(/\.vue$/, ''))

for (const { key, file, minSegments } of REGISTERS) {
  const text = fs.readFileSync(path.join(ROOT, file), 'utf8')
  const exclude = key === 'sitemap' ? SITEMAP_EXCLUDE : null
  const missing = routes
    .filter((r) => r.split('/').filter(Boolean).length >= minSegments)
    .filter((r) => !(exclude && exclude.has(r)))
    .filter((r) => !text.includes(`'${r}'`) && !text.includes(`"${r}"`))
  missingTotal += missing.length
  console.log(`\n[${key}] ${file} — 缺 ${missing.length} 条`)
  missing.forEach((r) => console.log(`  - ${r}`))
}

const GALLERY_FILE = 'components/ImageGallery.vue'
const galleryText = fs.readFileSync(path.join(ROOT, GALLERY_FILE), 'utf8')
const gallerySlugs = new Set([...galleryText.matchAll(/route:\s*'\/home\/([a-z0-9-]+)'/g)].map((m) => m[1]))
const notInGallery = overviewSlugs.filter((s) => !gallerySlugs.has(s))
const galleryWithoutPage = [...gallerySlugs].filter((s) => !overviewSlugs.includes(s))

console.log(`\n[gallery] ${GALLERY_FILE} — 缺 ${notInGallery.length} 条、悬空 ${galleryWithoutPage.length} 条`)
notInGallery.forEach((s) => console.log(`  - /home/${s} 有工具父页，但首页画廊没有入口卡片`))
galleryWithoutPage.forEach((s) => console.log(`  - 首页画廊链到 /home/${s}，但没有 pages/home/${s}.vue`))
missingTotal += notInGallery.length + galleryWithoutPage.length

// ---------------------------------------------------------------------------
// 三套路径映射 ↔ pages/home 交叉比对（漂移检测）
//   1) constants/routeToToolMap.js      → 路径为「键」（侧边栏高亮 / 历史回填单一数据源）
//   2) composables/useHomeLayout.js     → modelToPath（模型 key → 路径，值为历史点击跳转目标）
//   3) components/tools/*.vue           → 各 Tool 组件内的 *TabToPath / pathToMode 等 tab↔路由映射
// 判定：
//   - 孤立（映射里有路径但 pages/home 无对应页面）：
//       · 值位（跳转目标，如 modeTabToPath 的值、modelToPath 的值）：无页即硬失败，应指真实页；
//       · 键位（pathToMode 的键、routeToToolMap 的键，用于 URL→mode 回填）：若该 URL 在
//         nuxt.config.js routeRules 里有 301 规则则属合法的旧 URL 兼容条目，豁免；否则硬失败。
//   - 漏登（pages/home 有页面但映射里没有）：
//       · routeToToolMap 是侧边栏识别当前工具的唯一依据，缺一条即回退 /home/gpt/generate，硬失败；
//       · 组件 tab 映射存在动态拼接（如 Pixverse `${key}`）与 301 别名页（无 tab），只做 WARN 不阻断。
// ---------------------------------------------------------------------------
const pageSet = new Set(routes)

/** routeRules 里带 301 redirect 的源路径集合（无页但合法的旧 URL） */
const nuxtText = fs.readFileSync(path.join(ROOT, 'nuxt.config.js'), 'utf8')
const redirectSources = new Set(
  [...nuxtText.matchAll(/['"](\/home[^'"]*)['"]\s*:\s*\{\s*redirect:/g)].map((m) => m[1])
)

/** 从声明位置取出配平的 `{ ... }` 对象字面量主体 */
function extractObjectBody(text, declIdx) {
  const open = text.indexOf('{', declIdx)
  if (open < 0) return ''
  let depth = 0
  for (let j = open; j < text.length; j++) {
    if (text[j] === '{') depth++
    else if (text[j] === '}') { depth--; if (depth === 0) return text.slice(open + 1, j) }
  }
  return text.slice(open + 1)
}
/** 分键位/值位收集块内 /home 路径字面量（逐行匹配 `key:` / `: value`，兼容行尾注释） */
const PATH_SRC = String.raw`/home/[A-Za-z0-9_/.-]*`
const KEY_LINE = new RegExp(String.raw`^\s*['"](${PATH_SRC})['"]\s*:`)
const VALUE_LINE = new RegExp(String.raw`:\s*['"](${PATH_SRC})['"]\s*,?\s*(?://.*)?$`)
function pathsByKeyValue(body) {
  const keys = new Set()
  const values = new Set()
  for (const line of body.split('\n')) {
    const km = line.match(KEY_LINE)
    if (km) keys.add(km[1])
    const vm = line.match(VALUE_LINE)
    if (vm) values.add(vm[1])
  }
  return { keys, values }
}

/** 按变量名取出 `const NAME = [ ... ]` 数组字面量主体（配平方括号） */
function extractArrayBody(text, varName) {
  const declRe = new RegExp(String.raw`\b(?:const|let|var)\s+${varName}\s*=\s*\[`)
  const m = text.match(declRe)
  if (!m) return ''
  const open = m.index + m[0].length - 1
  let depth = 0
  for (let j = open; j < text.length; j++) {
    if (text[j] === '[') depth++
    else if (text[j] === ']') { depth--; if (depth === 0) return text.slice(open + 1, j) }
  }
  return text.slice(open + 1)
}
/** 解析 createToolTabs(DEFS, prefix) 派生的路由路径（P2 单一 tab 源） */
const CREATE_TABS_CALL = /createToolTabs\(\s*([A-Za-z0-9_$]+)\s*,\s*['"]([^'"]+)['"]/g
function createToolTabsPaths(text) {
  const out = new Set()
  let cm
  CREATE_TABS_CALL.lastIndex = 0
  while ((cm = CREATE_TABS_CALL.exec(text))) {
    const body = extractArrayBody(text, cm[1])
    const prefix = cm[2]
    for (const dm of body.matchAll(/\{[^}]*id:\s*'([^']+)'[^}]*\}/g)) {
      const id = dm[1]
      const item = dm[0]
      const pm = item.match(/path:\s*'([^']+)'/)
      out.add(pm ? pm[1] : `${prefix}/${id}`)
    }
  }
  return out
}

// --- 1) routeToToolMap（路径为键）---
const RTM_FILE = 'constants/routeToToolMap.js'
const rtmText = fs.readFileSync(path.join(ROOT, RTM_FILE), 'utf8')
const rtmKeys = new Set([...rtmText.matchAll(/['"](\/home[^'"]*)['"]\s*:/g)].map((m) => m[1]))
const rtmOrphans = [...rtmKeys].filter((p) => !pageSet.has(p) && !redirectSources.has(p)).sort()
const rtmUncovered = routes.filter((p) => p !== '/home' && !rtmKeys.has(p)).sort()
console.log(`\n[routeMap] ${RTM_FILE} — 孤立 ${rtmOrphans.length} 条、漏登 ${rtmUncovered.length} 条`)
rtmOrphans.forEach((p) => console.log(`  - 映射登记了 ${p}，但没有对应页面且无 301 规则（删页/改名后遗留）`))
rtmUncovered.forEach((p) => console.log(`  - 存在页面 ${p}，但 routeToToolMap 未登记（侧边栏无法识别，会回退 /home/gpt/generate）`))
missingTotal += rtmOrphans.length + rtmUncovered.length

// --- 2) useHomeLayout modelToPath（路径为值）---
const HL_FILE = 'composables/useHomeLayout.js'
const hlText = fs.readFileSync(path.join(ROOT, HL_FILE), 'utf8')
const modelToPathDecl = hlText.indexOf('const modelToPath = {')
const modelToPaths = modelToPathDecl >= 0 ? pathsByKeyValue(extractObjectBody(hlText, modelToPathDecl)).values : new Set()
const modelOrphans = [...modelToPaths].filter((p) => !pageSet.has(p)).sort()
console.log(`\n[modelToPath] ${HL_FILE} — 收录 ${modelToPaths.size} 条路径，孤立 ${modelOrphans.length} 条`)
modelOrphans.forEach((p) => console.log(`  - modelToPath 指向 ${p}，但没有对应页面（历史点击将跳到 404）`))
missingTotal += modelOrphans.length

// --- 3) Tool 组件内 tab↔路由映射（键位/值位分开判）---
const TOOLS_DIR = path.join(ROOT, 'components', 'tools')
// 声明名归一：*TabToPath / *PathToMode / *ToPath / *ToMode 之类的对象字面量
const TAB_MAP_DECL = /\b(?:const|let|var)\s+([A-Za-z0-9_$]*(?:TabToPath|PathToMode|ModeToPath|ToPath|ToMode)[A-Za-z0-9_$]*)\s*=\s*\{/g
const compOrphanLines = []
const compUncovered = []
for (const entry of fs.readdirSync(TOOLS_DIR, { withFileTypes: true })) {
  if (!entry.isFile() || !entry.name.endsWith('.vue')) continue
  const text = fs.readFileSync(path.join(TOOLS_DIR, entry.name), 'utf8')
  const keys = new Set()
  const values = new Set()
  let dm
  TAB_MAP_DECL.lastIndex = 0
  while ((dm = TAB_MAP_DECL.exec(text))) {
    const kv = pathsByKeyValue(extractObjectBody(text, dm.index))
    for (const p of kv.keys) keys.add(p)
    for (const p of kv.values) values.add(p)
  }
  // P2 单一 tab 源：createToolTabs 派生的路由为目标页（值位）
  for (const p of createToolTabsPaths(text)) values.add(p)
  const mapped = new Set([...keys, ...values])
  if (!mapped.size) continue
  // 值位是 router.push 目标：必须指真实页；键位是 URL→mode 回填：有 301 规则即合法兼容
  for (const p of [...values].filter((v) => !pageSet.has(v)).sort()) {
    compOrphanLines.push(`  - ${entry.name} 的 tab 映射跳转目标 ${p} 没有对应页面（值位应指向真实页）`)
  }
  for (const p of [...keys].filter((k) => !pageSet.has(k) && !redirectSources.has(k)).sort()) {
    compOrphanLines.push(`  - ${entry.name} 的映射回填键 ${p} 既无页面也无 301 规则（删页/改名后遗留）`)
  }
  // 覆盖方向（页面有、组件映射无）：mapped 仅收录静态字面量，动态拼接（如 `${key}`）天然不在此集；
  // 301 别名页无 tab 也予以豁免，故只做非阻断 WARN。
  const dirs = new Set([...mapped].map((p) => '/' + p.split('/').filter(Boolean).slice(0, 2).join('/')))
  for (const dir of dirs) {
    for (const r of routes) {
      if (r.startsWith(`${dir}/`) && !mapped.has(r) && !SITEMAP_EXCLUDE.has(r)) {
        compUncovered.push(`${r} 未被 ${entry.name} 的 tab 映射收录`)
      }
    }
  }
}
console.log(`\n[toolTabs] components/tools/*.vue — 组件映射孤立 ${compOrphanLines.length} 条、覆盖提示 ${compUncovered.length} 条`)
compOrphanLines.forEach((m) => console.log(m))
compUncovered.forEach((m) => console.log(`  ~ ${m}（若为动态映射/别名页可忽略，不阻断）`))
missingTotal += compOrphanLines.length

// --- 4) SEO 数据层 *ByPath（intro/definition/faq）↔ 页面挂载关系双向交叉比对 ---
// 背景：data/seo/*.js 用按路由键控的 introByPath/definitionByPath/faqByPath 提供差异化内容，
// ToolSeoContent 按当前路由取值、取不到即静默降级。新建文件时从模板复制常忘换键
// （历史 bug：新页 faqByPath 挂兄弟路由 → FAQ 与 FAQPage JSON-LD 落空），故强制：键集合 === 挂载页集合。
const SEO_DATA_DIR = path.join(ROOT, 'data', 'seo')
const BYPATH_FAMILIES = ['introByPath', 'definitionByPath', 'faqByPath']

/** pages/home 下每个 .vue → 路由（与 collectRoutes 同口径：index.vue 映射为目录本身） */
function collectPageFiles(dir, prefix = '/home') {
  const out = []
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) out.push(...collectPageFiles(full, `${prefix}/${entry.name}`))
    else if (entry.name.endsWith('.vue')) {
      const seg = entry.name.slice(0, -4)
      out.push({ route: seg === 'index' ? prefix : `${prefix}/${seg}`, file: full })
    }
  }
  return out
}

// 组件名 → 数据文件；再扫描页面 import 得到 数据文件 → 挂载路由集
const compToDataFile = new Map()
for (const name of fs.readdirSync(TOOLS_DIR)) {
  if (!name.endsWith('SeoContent.vue') || name === 'ToolSeoContent.vue') continue
  const m = fs.readFileSync(path.join(TOOLS_DIR, name), 'utf8').match(/data\/seo\/([A-Za-z0-9._-]+)\.js/)
  if (m) compToDataFile.set(name.slice(0, -4), `data/seo/${m[1]}.js`)
}
const seoMountsByFile = new Map()
for (const { route, file } of collectPageFiles(PAGES_HOME)) {
  const text = fs.readFileSync(file, 'utf8')
  for (const cm of text.matchAll(/\b([A-Z][A-Za-z0-9]*SeoContent)\b/g)) {
    const dataFile = compToDataFile.get(cm[1])
    if (!dataFile) continue
    if (!seoMountsByFile.has(dataFile)) seoMountsByFile.set(dataFile, new Set())
    seoMountsByFile.get(dataFile).add(route)
  }
}

/** 取 *ByPath 对象字面量的顶层 '/home/...' 键集 */
function byPathKeys(text, fam) {
  const decl = text.indexOf(`${fam}: {`)
  if (decl < 0) return null
  const keys = []
  for (const line of extractObjectBody(text, decl).split('\n')) {
    const m = line.match(KEY_LINE)
    if (m) keys.push(m[1])
  }
  return keys
}

const seoByPathErrors = []
for (const name of fs.readdirSync(SEO_DATA_DIR)) {
  if (!name.endsWith('.js')) continue
  const rel = `data/seo/${name}`
  const mounts = seoMountsByFile.get(rel)
  if (!mounts || !mounts.size) continue // 未被任何页面挂载的数据文件不在本节约束内
  const text = fs.readFileSync(path.join(SEO_DATA_DIR, name), 'utf8')
  for (const fam of BYPATH_FAMILIES) {
    const keys = byPathKeys(text, fam)
    if (!keys) continue // 该族不存在则跳过（纯静态 sections 属合法形态）
    const keySet = new Set(keys)
    for (const p of keys.filter((k) => !pageSet.has(k)).sort()) {
      seoByPathErrors.push(`  - ${name} 的 ${fam} 键 ${p} 没有对应页面（死键，永远命中不了）`)
    }
    for (const p of keys.filter((k) => pageSet.has(k) && !mounts.has(k)).sort()) {
      seoByPathErrors.push(`  - ${name} 的 ${fam} 键 ${p} 挂载的是其它 SEO 组件（模板复制遗留死键，应换成本文件自有路由）`)
    }
    for (const r of [...mounts].filter((m) => !keySet.has(m)).sort()) {
      seoByPathErrors.push(`  - ${r} 挂载了 ${name} 但该路由未登记进其 ${fam}（页面将静默降级到公共内容）`)
    }
  }
}
console.log(`\n[seoByPath] data/seo/*.js — *ByPath 键↔挂载页不一致 ${seoByPathErrors.length} 条`)
seoByPathErrors.forEach((m) => console.log(m))
missingTotal += seoByPathErrors.length

console.log(`\n共 ${routes.length} 条 pages/home 路由（其中 ${overviewSlugs.length} 个工具父页），未登记合计 ${missingTotal} 条。`)
if (missingTotal > 0) {
  console.error('\n路由登记不完整：新增/删除工具页时，请同步 sitemap、prerender、面包屑三张登记表与首页画廊入口，')
  console.error('并同步三套路径映射：constants/routeToToolMap.js、useHomeLayout.js 的 modelToPath、组件内 *TabToPath / pathToMode，')
  console.error('以及 SEO 数据层 data/seo/*.js 的 introByPath / definitionByPath / faqByPath 路由键。')
  process.exit(1)
}
console.log('路由登记表校验通过。\n')
