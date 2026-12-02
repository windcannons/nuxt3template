export type ThemeMode = 'light' | 'dark'

/**
 * 主题切换：基于 html.dark，与 Ant Design Vue 暗色主题联动
 */
export function useTheme() {
  const cookie = useCookie<ThemeMode>('theme', {
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 365,
    default: () => 'light'
  })
  const mode = useState<ThemeMode>('theme-mode', () => cookie.value || 'light')
  const isDark = computed(() => mode.value === 'dark')

  function apply() {
    if (import.meta.server) return
    const html = document.documentElement
    html.classList.toggle('dark', mode.value === 'dark')
    html.style.colorScheme = mode.value
  }

  function setMode(value: ThemeMode) {
    mode.value = value
    cookie.value = value
    apply()
  }

  function toggle() {
    setMode(isDark.value ? 'light' : 'dark')
  }

  function initTheme() {
    apply()
  }

  return { mode, isDark, setMode, toggle, initTheme }
}
