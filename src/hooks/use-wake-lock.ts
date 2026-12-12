import { useEffect } from "react"

// Keeps the device screen awake while `active` is true, using the Screen Wake
// Lock API where supported. The browser drops the lock automatically when the
// page is hidden, so we re-request it when the tab becomes visible again.
export function useWakeLock(active: boolean): void {
  useEffect(() => {
    if (
      !active ||
      typeof navigator === "undefined" ||
      !("wakeLock" in navigator)
    ) {
      return
    }

    let lock: WakeLockSentinel | null = null
    let disposed = false

    const request = async () => {
      try {
        lock = await navigator.wakeLock.request("screen")
        if (disposed) {
          void lock.release()
          return
        }
        lock.addEventListener("release", () => {
          lock = null
        })
      } catch {
        // Wake Lock not available or permission denied — ignore silently.
      }
    }

    void request()

    const onVisibilityChange = () => {
      if (document.visibilityState === "visible" && lock === null) {
        void request()
      }
    }
    document.addEventListener("visibilitychange", onVisibilityChange)

    return () => {
      disposed = true
      document.removeEventListener("visibilitychange", onVisibilityChange)
      void lock?.release()
    }
  }, [active])
}
