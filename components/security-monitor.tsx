"use client"

import { useEffect } from "react"

export function SecurityMonitor() {
  useEffect(() => {
    // Detect developer tools
    let devtools = false
    const threshold = 160

    const detectDevTools = () => {
      if (window.outerHeight - window.innerHeight > threshold || window.outerWidth - window.innerWidth > threshold) {
        if (!devtools) {
          devtools = true
          console.log("[SECURITY] Developer tools detected")
          // Could implement additional security measures here
        }
      } else {
        devtools = false
      }
    }

    // Monitor for suspicious activity
    const monitorActivity = () => {
      // Detect rapid clicking (potential bot behavior)
      let clickCount = 0
      const clickThreshold = 10
      const timeWindow = 5000 // 5 seconds

      document.addEventListener("click", () => {
        clickCount++
        setTimeout(() => clickCount--, timeWindow)

        if (clickCount > clickThreshold) {
          console.log("[SECURITY] Suspicious clicking behavior detected")
        }
      })

      // Detect copy attempts on sensitive content
      document.addEventListener("copy", (e) => {
        const selection = window.getSelection()?.toString()
        if (selection && selection.length > 100) {
          console.log("[SECURITY] Large content copy detected")
        }
      })

      // Detect right-click attempts
      document.addEventListener("contextmenu", (e) => {
        // Allow right-click but log it
        console.log("[SECURITY] Right-click detected")
      })
    }

    // Prevent common attack vectors
    const preventAttacks = () => {
      // Prevent iframe embedding (additional layer)
      if (window.top !== window.self) {
        window.top!.location = window.self.location
      }

      // Clear sensitive data on page unload
      window.addEventListener("beforeunload", () => {
        // Clear any sensitive form data
        const forms = document.querySelectorAll("form")
        forms.forEach((form) => {
          const inputs = form.querySelectorAll('input[type="password"], input[type="email"]')
          inputs.forEach((input) => {
            ;(input as HTMLInputElement).value = ""
          })
        })
      })
    }

    // Initialize monitoring
    const interval = setInterval(detectDevTools, 500)
    monitorActivity()
    preventAttacks()

    return () => {
      clearInterval(interval)
    }
  }, [])

  return null // This component doesn't render anything
}
