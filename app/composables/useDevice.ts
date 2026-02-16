const MOBILE_UA_REGEX = /mobile|android|iphone|ipad|ipod|phone|blackberry|opera mini|iemobile/i

function isMobileDeviceFromUA(ua: string): boolean {
  return MOBILE_UA_REGEX.test(ua.toLowerCase())
}

export function useDevice() {
  const isMobileDevice = ref(false)

  if (import.meta.server) {
    const ua = useRequestHeaders()['user-agent'] ?? ''
    isMobileDevice.value = isMobileDeviceFromUA(ua)
  }
  if (import.meta.client) {
    isMobileDevice.value = isMobileDeviceFromUA(navigator.userAgent)
  }

  return { isMobileDevice }
}
