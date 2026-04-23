export function formatNumber(num: number): string {
  if (num >= 100000000) {
    return (num / 100000000).toFixed(1) + '亿'
  } else if (num >= 10000) {
    return (num / 10000).toFixed(1) + '万'
  }
  return num.toString()
}

export function formatMoney(amount: number, symbol: string = '¥'): string {
  return symbol + amount.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',')
}

export function formatTime(seconds: number): string {
  const h = Math.floor(seconds / 3600)
  const m = Math.floor((seconds % 3600) / 60)
  const s = Math.floor(seconds % 60)
  
  if (h > 0) {
    return `${h}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`
  }
  return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`
}

export function formatDate(date: Date | number | string, format: string = 'YYYY-MM-DD'): string {
  const d = new Date(date)
  
  const year = d.getFullYear()
  const month = d.getMonth() + 1
  const day = d.getDate()
  const hour = d.getHours()
  const minute = d.getMinutes()
  const second = d.getSeconds()
  
  return format
    .replace('YYYY', year.toString())
    .replace('YY', year.toString().slice(-2))
    .replace('MM', month.toString().padStart(2, '0'))
    .replace('M', month.toString())
    .replace('DD', day.toString().padStart(2, '0'))
    .replace('D', day.toString())
    .replace('HH', hour.toString().padStart(2, '0'))
    .replace('H', hour.toString())
    .replace('hh', (hour % 12 || 12).toString().padStart(2, '0'))
    .replace('h', (hour % 12 || 12).toString())
    .replace('mm', minute.toString().padStart(2, '0'))
    .replace('m', minute.toString())
    .replace('ss', second.toString().padStart(2, '0'))
    .replace('s', second.toString())
}

export function capitalize(str: string): string {
  if (!str) return ''
  return str.charAt(0).toUpperCase() + str.slice(1)
}

export function camelize(str: string): string {
  return str.replace(/-(\w)/g, (_, c) => c ? c.toUpperCase() : '')
}

export function kebabCase(str: string): string {
  return str
    .replace(/([A-Z])/g, '-$1')
    .toLowerCase()
    .replace(/^-/, '')
}

export function truncate(str: string, maxLength: number, suffix: string = '...'): string {
  if (!str || str.length <= maxLength) {
    return str
  }
  return str.slice(0, maxLength) + suffix
}

export function padStart(str: string, targetLength: number, padString: string = ' '): string {
  if (!str || str.length >= targetLength) {
    return str
  }
  const padLength = targetLength - str.length
  const padding = padString.repeat(Math.ceil(padLength / padString.length)).slice(0, padLength)
  return padding + str
}

export function padEnd(str: string, targetLength: number, padString: string = ' '): string {
  if (!str || str.length >= targetLength) {
    return str
  }
  const padLength = targetLength - str.length
  const padding = padString.repeat(Math.ceil(padLength / padString.length)).slice(0, padLength)
  return str + padding
}

export function escapeHTML(str: string): string {
  if (!str) return ''
  const escapeMap: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }
  return str.replace(/[&<>"']/g, char => escapeMap[char])
}

export function unescapeHTML(str: string): string {
  if (!str) return ''
  const unescapeMap: Record<string, string> = {
    '&amp;': '&',
    '&lt;': '<',
    '&gt;': '>',
    '&quot;': '"',
    '&#39;': "'"
  }
  return str.replace(/&(?:amp|lt|gt|quot|#39);/g, match => unescapeMap[match])
}
