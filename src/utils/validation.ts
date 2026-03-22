// 验证工具函数

export const validateThreeJSAvailable = (): boolean => {
  try {
    return typeof THREE !== 'undefined' || typeof window !== 'undefined' && 'WebGLRenderingContext' in window
  } catch {
    return false
  }
}

export const validateWebGLAvailable = (): boolean => {
  if (typeof window === 'undefined') return false
  
  try {
    const canvas = document.createElement('canvas')
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    )
  } catch {
    return false
  }
}

export const getSystemInfo = (): Record<string, string> => {
  const info: Record<string, string> = {}
  
  if (typeof navigator !== 'undefined') {
    info.userAgent = navigator.userAgent
    info.platform = navigator.platform
  }
  
  if (typeof window !== 'undefined') {
    info.screenResolution = `${window.screen.width}x${window.screen.height}`
    info.devicePixelRatio = `${window.devicePixelRatio}`
  }
  
  return info
}
