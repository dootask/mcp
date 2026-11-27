/**
 * 胶囊、安全区跟随 DooTask：写成根元素上的 CSS 变量，样式按变量对齐（没有胶囊时不写，走 styles.css 的默认值）。
 * - --capsule-top / --capsule-height：标题行和胶囊同一条中线
 * - --capsule-right：窄屏内容左右边距
 * - --capsule-inset：标题行右侧让出胶囊再留 12
 * - --safe-area-top / --safe-area-bottom：上下安全区
 */
import type * as DooTaskTools from '@dootask/tools';

type Tools = typeof DooTaskTools;
type Rect = Awaited<ReturnType<Tools['getCapsuleRect']>>;
type SafeArea = Awaited<ReturnType<Tools['getSafeArea']>>;

/** 标题和胶囊之间留的距离 */
const GAP = 12;
const CAPSULE_VARS = ['--capsule-top', '--capsule-height', '--capsule-right', '--capsule-inset'];

const rootStyle = () => document.documentElement.style;

function applyCapsule(rect: Rect): void {
  const style = rootStyle();
  if (!rect.width) {
    CAPSULE_VARS.forEach((name) => style.removeProperty(name));
    return;
  }
  style.setProperty('--capsule-top', `${rect.top}px`);
  style.setProperty('--capsule-height', `${rect.height}px`);
  style.setProperty('--capsule-right', `${rect.right}px`);
  style.setProperty('--capsule-inset', `${rect.right + rect.width + GAP}px`);
}

function applySafeArea(area: SafeArea): void {
  const style = rootStyle();
  style.setProperty('--safe-area-top', `${Math.max(0, area.top || 0)}px`);
  style.setProperty('--safe-area-bottom', `${Math.max(0, area.bottom || 0)}px`);
}

/** 连上 DooTask 后调用：取一次胶囊、安全区并跟随变化，返回取消监听的函数 */
export async function connectHostLayout(tools: Tools): Promise<Array<() => void>> {
  const offs = [tools.onSafeAreaChange(applySafeArea), tools.onCapsuleChange(applyCapsule)];
  const [area, rect] = await Promise.all([tools.getSafeArea(), tools.getCapsuleRect()]);
  applySafeArea(area);
  applyCapsule(rect);
  return offs;
}
