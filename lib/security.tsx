export class SecurityUtils {
  // Input sanitization
  static sanitizeInput(input: string): string {
    if (!input) return ""

    return input
      .replace(/[<>]/g, "") // Remove angle brackets
      .replace(/javascript:/gi, "") // Remove javascript: protocol
      .replace(/on\w+=/gi, "") // Remove event handlers
      .replace(/script/gi, "") // Remove script tags
      .trim()
  }

  // Email validation with security checks
  static isValidEmail(email: string): boolean {
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
    const sanitized = this.sanitizeInput(email)

    return emailRegex.test(sanitized) && sanitized === email
  }

  // Phone number validation
  static isValidPhone(phone: string): boolean {
    const phoneRegex = /^\+?[\d\s\-$$$$]{10,}$/
    const sanitized = this.sanitizeInput(phone)

    return phoneRegex.test(sanitized) && sanitized === phone
  }

  // Name validation
  static isValidName(name: string): boolean {
    const nameRegex = /^[a-zA-Z\s\-']{2,50}$/
    const sanitized = this.sanitizeInput(name)

    return nameRegex.test(sanitized) && sanitized === name
  }

  // Company name validation
  static isValidCompanyName(company: string): boolean {
    const companyRegex = /^[a-zA-Z0-9\s\-&.,'"()]{2,100}$/
    const sanitized = this.sanitizeInput(company)

    return companyRegex.test(sanitized) && sanitized === company
  }

  // Generate CSRF token
  static generateCSRFToken(): string {
    const array = new Uint8Array(32)
    crypto.getRandomValues(array)
    return Array.from(array, (byte) => byte.toString(16).padStart(2, "0")).join("")
  }

  // Validate CSRF token
  static validateCSRFToken(token: string, sessionToken: string): boolean {
    return token === sessionToken && token.length === 64
  }

  // Check for SQL injection patterns
  static containsSQLInjection(input: string): boolean {
    const sqlPatterns = [
      /union.*select/i,
      /drop.*table/i,
      /insert.*into/i,
      /delete.*from/i,
      /update.*set/i,
      /exec.*sp_/i,
      /xp_cmdshell/i,
      /sp_executesql/i,
      /--/,
      /\/\*/,
      /\*\//,
      /;.*--/,
      /'\s*or\s*'1'\s*=\s*'1/i,
      /'\s*or\s*1\s*=\s*1/i,
    ]

    return sqlPatterns.some((pattern) => pattern.test(input))
  }

  // Check for XSS patterns
  static containsXSS(input: string): boolean {
    const xssPatterns = [
      /<script/i,
      /<\/script>/i,
      /javascript:/i,
      /vbscript:/i,
      /onload=/i,
      /onerror=/i,
      /onclick=/i,
      /onmouseover=/i,
      /<iframe/i,
      /<object/i,
      /<embed/i,
      /eval\(/i,
      /document\.cookie/i,
      /window\.location/i,
      /alert\(/i,
      /confirm\(/i,
      /prompt\(/i,
    ]

    return xssPatterns.some((pattern) => pattern.test(input))
  }

  // Comprehensive input validation
  static validateInput(
    input: string,
    type: "email" | "phone" | "name" | "company" | "text",
  ): {
    isValid: boolean
    sanitized: string
    errors: string[]
  } {
    const errors: string[] = []
    const sanitized = this.sanitizeInput(input)

    // Check for malicious patterns
    if (this.containsSQLInjection(input)) {
      errors.push("Input contains potentially malicious SQL patterns")
    }

    if (this.containsXSS(input)) {
      errors.push("Input contains potentially malicious script patterns")
    }

    // Type-specific validation
    let isValid = true
    switch (type) {
      case "email":
        isValid = this.isValidEmail(sanitized)
        if (!isValid) errors.push("Invalid email format")
        break
      case "phone":
        isValid = this.isValidPhone(sanitized)
        if (!isValid) errors.push("Invalid phone format")
        break
      case "name":
        isValid = this.isValidName(sanitized)
        if (!isValid) errors.push("Invalid name format")
        break
      case "company":
        isValid = this.isValidCompanyName(sanitized)
        if (!isValid) errors.push("Invalid company name format")
        break
      case "text":
        isValid = sanitized.length > 0 && sanitized.length <= 1000
        if (!isValid) errors.push("Text must be between 1 and 1000 characters")
        break
    }

    return {
      isValid: isValid && errors.length === 0,
      sanitized,
      errors,
    }
  }
}

// Honeypot field component for bot detection
export function HoneypotField() {
  return (
    <div style={{ position: "absolute", left: "-9999px", opacity: 0 }}>
      <label htmlFor="website">Website (leave blank):</label>
      <input type="text" id="website" name="website" tabIndex={-1} autoComplete="off" />
    </div>
  )
}
