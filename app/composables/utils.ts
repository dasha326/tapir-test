/**
 * Форматирует число как цену с пробелами и суффиксом
 * @param val - число или строка для форматирования
 * @param suffix - суффикс (по умолчанию «₽»)
 * @returns отформатированная строка (например, «1 500 ₽»)
 */
export function formatMoney(val: number | string, suffix: string = '₽'): string {
  if (val === undefined || val === null) return `0 ${suffix}`
  if (typeof val === 'string') val = parseInt(val, 10)
  const num = Number(val)
  const isInt = Number.isInteger(num)
  const formatted = isInt ? num.toFixed(0) : num.toFixed(2)
  return formatted.replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + (suffix ? ' ' + suffix : '')
}

/**
 * Устанавливает CSS переменную с реальной высотой viewport
 * (1% высоты окна в px, для корректного расчёта vh на мобильных)
 */
export function setViewportHeight() {
  const vh = window.innerHeight * 0.01
  document.documentElement.style.setProperty('--vh', `${vh}px`)
}

/**
 * Устанавливает CSS переменную с высотой элемента и обновляет при resize
 * @param el - элемент, высоту которого записываем
 * @param variableName - имя CSS переменной (например, '--header-height')
 * @returns функция очистки (удаляет listener), вызови при onUnmounted
 */
export function makeHeightVariable(
  el: HTMLElement | null | undefined,
  variableName: string,
): () => void {
  function calcHeight() {
    if (!el) return
    const elHeight = el.offsetHeight
    document.documentElement.style.setProperty(variableName, `${elHeight}px`)
  }

  if (el) {
    calcHeight()
    window.addEventListener('resize', calcHeight)
  }

  return () => {
    window.removeEventListener('resize', calcHeight)
  }
}
