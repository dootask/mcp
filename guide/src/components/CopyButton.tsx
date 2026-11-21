import type * as DooTaskTools from '@dootask/tools';

interface CopyButtonProps {
  value: string;
  label?: string;
}

/** 在 DooTask 里用它的提示，直接用浏览器打开时用 alert */
async function notify(type: 'success' | 'error', text: string): Promise<void> {
  const tools: typeof DooTaskTools | null = await import('@dootask/tools').catch(() => null);
  if (tools && (await tools.isHosted())) {
    await tools.toast[type](text);
  } else if (type === 'error') {
    window.alert(text);
  }
}

export function CopyButton({ value, label = '复制' }: CopyButtonProps) {
  const isZh = /^zh/i.test(document.documentElement.lang);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      await notify('success', isZh ? '已复制' : 'Copied');
    } catch (error) {
      console.error('Copy failed', error);
      await notify('error', isZh ? '复制失败，请手动复制' : 'Copy failed, please copy manually');
    }
  };

  return (
    <span className="copy-button">
      <button type="button" onClick={handleCopy}>
        {label}
      </button>
    </span>
  );
}
