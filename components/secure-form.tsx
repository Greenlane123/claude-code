"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { SecurityUtils, HoneypotField } from "@/lib/security"

interface SecureFormProps {
  children: React.ReactNode
  onSubmit: (data: FormData, csrfToken: string) => Promise<void>
  className?: string
}

export function SecureForm({ children, onSubmit, className }: SecureFormProps) {
  const [csrfToken, setCsrfToken] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errors, setErrors] = useState<string[]>([])

  useEffect(() => {
    // Generate CSRF token on component mount
    setCsrfToken(SecurityUtils.generateCSRFToken())
  }, [])

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    setErrors([])

    const formData = new FormData(e.currentTarget)

    // Check honeypot field (bot detection)
    const honeypot = formData.get("website") as string
    if (honeypot && honeypot.trim() !== "") {
      console.log("[SECURITY] Bot detected via honeypot field")
      setErrors(["Suspicious activity detected"])
      setIsSubmitting(false)
      return
    }

    // Validate all form inputs
    const validationErrors: string[] = []

    for (const [key, value] of formData.entries()) {
      if (key === "website" || key === "csrf_token") continue

      const stringValue = value.toString()
      let validationType: "email" | "phone" | "name" | "company" | "text" = "text"

      if (key.toLowerCase().includes("email")) validationType = "email"
      else if (key.toLowerCase().includes("phone")) validationType = "phone"
      else if (key.toLowerCase().includes("name")) validationType = "name"
      else if (key.toLowerCase().includes("company")) validationType = "company"

      const validation = SecurityUtils.validateInput(stringValue, validationType)

      if (!validation.isValid) {
        validationErrors.push(`${key}: ${validation.errors.join(", ")}`)
      } else {
        // Update form data with sanitized value
        formData.set(key, validation.sanitized)
      }
    }

    if (validationErrors.length > 0) {
      setErrors(validationErrors)
      setIsSubmitting(false)
      return
    }

    try {
      await onSubmit(formData, csrfToken)
    } catch (error) {
      setErrors(["An error occurred while processing your request"])
      console.error("[SECURITY] Form submission error:", error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className={className}>
      <input type="hidden" name="csrf_token" value={csrfToken} />
      <HoneypotField />

      {errors.length > 0 && (
        <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg">
          <h4 className="text-red-800 font-medium mb-2">Please correct the following errors:</h4>
          <ul className="text-red-700 text-sm space-y-1">
            {errors.map((error, index) => (
              <li key={index}>• {error}</li>
            ))}
          </ul>
        </div>
      )}

      {children}

      <div className="text-xs text-gray-500 mt-4">
        This form is protected by advanced security measures to prevent spam and malicious activity.
      </div>
    </form>
  )
}
