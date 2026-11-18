/**
 * 工具多 tab 组件的「单一 tab 定义源」工厂。
 *
 * 背景：Kling / Wan / Seedance / Sora 等 15 个巨型工具组件各自维护两套以相同 mode id 为键的
 * 平行结构——`modeList`（id/label/icon，渲染 tab 条）与 `modeTabToPath`（id→路由），再手写一段
 * `Object.keys(...).forEach` / `Object.fromEntries` 反查出 `pathToMode`（路由 watch 激活 tab）。
 * 加一个 tab 必须同改多处，历史上反复出现「加了 label 忘了登记 path」的漂移
 * （详见 ARCHITECTURE.md「三套路径映射」第 3 源、scripts/check-route-registry.mjs 的 toolTabs 校验）。
 *
 * 本工厂把 tab 定义收敛为一个数组，一次声明即可派生三件套，从根上消除漂移：
 *   - 每个 tab 只写一次 `{ id, label, icon, path? }`；
 *   - `path` 缺省时按 `${pathPrefix}/${id}` 生成（全站路由约定：路由末段 === mode id）；
 *     个别不符合约定的 tab 可显式传 `path` 覆盖。
 *
 * 用法（组件里用别名解构，下游 modeList/modeTabToPath/pathToMode 引用无需改动）：
 *   const { modeList, tabToPath: modeTabToPath, pathToTab: pathToMode } =
 *     createToolTabs(TABS, '/home/kling')
 *
 * @param {Array<{id:string,label:string,icon?:string,path?:string}>} defs tab 定义数组（顺序即渲染顺序）
 * @param {string} [pathPrefix] 路由前缀，如 '/home/kling'；缺省则每个 tab 必须显式提供 path
 * @returns {{ modeList: Array<{id:string,label:string,icon:string}>, tabToPath: Record<string,string>, pathToTab: Record<string,string> }}
 */
export function createToolTabs(defs, pathPrefix) {
  const modeList = []
  const tabToPath = {}
  const pathToTab = {}

  for (const def of defs) {
    const path = def.path || (pathPrefix ? `${pathPrefix}/${def.id}` : null)
    // modeList 仅含渲染所需字段，保持与历史 { id, label, icon } 结构完全一致
    modeList.push({ id: def.id, label: def.label, icon: def.icon })
    if (path) {
      tabToPath[def.id] = path
      pathToTab[path] = def.id
    }
  }

  return { modeList, tabToPath, pathToTab }
}
