export const isH5 = typeof uni !== 'undefined' && uni.getSystemInfoSync().uniPlatform === 'h5'

export const isApp = typeof uni !== 'undefined' && uni.getSystemInfoSync().uniPlatform === 'app'

export const isWeapp = typeof uni !== 'undefined' && uni.getSystemInfoSync().uniPlatform === 'mp-weixin'

export const isAlipay = typeof uni !== 'undefined' && uni.getSystemInfoSync().uniPlatform === 'mp-alipay'

export const isDingTalk = typeof uni !== 'undefined' && uni.getSystemInfoSync().uniPlatform === 'mp-dingtalk'

export const isMp = typeof uni !== 'undefined' && !isH5 && !isApp

export function getPlatform(): 'h5' | 'app' | 'mp-weixin' | 'mp-alipay' | 'mp-dingtalk' {
  if (typeof uni === 'undefined') {
    return 'h5'
  }
  const platform = uni.getSystemInfoSync().uniPlatform
  return platform as 'h5' | 'app' | 'mp-weixin' | 'mp-alipay' | 'mp-dingtalk'
}

export function getPlatformName(): string {
  const platform = getPlatform()
  const nameMap: Record<string, string> = {
    'h5': 'H5',
    'app': 'APP',
    'mp-weixin': '微信小程序',
    'mp-alipay': '支付宝小程序',
    'mp-dingtalk': '钉钉小程序'
  }
  return nameMap[platform] || '未知平台'
}
