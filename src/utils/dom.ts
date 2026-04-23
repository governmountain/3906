import { isH5 } from './platform'

export function getElementById(id: string): HTMLElement | null {
  if (!isH5) {
    return null
  }
  return document.getElementById(id)
}

export function querySelector(selector: string): HTMLElement | null {
  if (!isH5) {
    return null
  }
  return document.querySelector(selector) as HTMLElement | null
}

export function querySelectorAll(selector: string): HTMLElement[] {
  if (!isH5) {
    return []
  }
  return Array.from(document.querySelectorAll(selector)) as HTMLElement[]
}

export function addClass(el: HTMLElement, className: string): void {
  if (!el || !className) return
  const classes = className.split(' ')
  classes.forEach(cls => {
    if (cls) {
      el.classList.add(cls)
    }
  })
}

export function removeClass(el: HTMLElement, className: string): void {
  if (!el || !className) return
  const classes = className.split(' ')
  classes.forEach(cls => {
    if (cls) {
      el.classList.remove(cls)
    }
  })
}

export function hasClass(el: HTMLElement, className: string): boolean {
  if (!el || !className) return false
  return el.classList.contains(className)
}

export function toggleClass(el: HTMLElement, className: string): void {
  if (!el || !className) return
  el.classList.toggle(className)
}

export function getStyle(el: HTMLElement, styleName: string): string {
  if (!el || !styleName) return ''
  return window.getComputedStyle(el).getPropertyValue(styleName)
}

export function setStyle(el: HTMLElement, styleName: string, value: string): void {
  if (!el || !styleName) return
  el.style.setProperty(styleName, value)
}

export function getRect(el: HTMLElement): DOMRect {
  return el.getBoundingClientRect()
}

export function rpxToPx(rpx: number): number {
  const systemInfo = uni.getSystemInfoSync()
  return (rpx / 750) * systemInfo.windowWidth
}

export function pxToRpx(px: number): number {
  const systemInfo = uni.getSystemInfoSync()
  return (px / systemInfo.windowWidth) * 750
}
