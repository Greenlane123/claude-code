import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()

    // Extract form data
    const firstName = formData.get("contactFirstName") as string
    const lastName = formData.get("contactLastName") as string
    const email = formData.get("contactEmail") as string
    const phone = formData.get("contactPhone") as string
    const businessName = formData.get("businessName") as string
    const fundingType = formData.get("fundingType") as string
    const fundingAmount = formData.get("fundingAmount") as string
    const message = formData.get("message") as string

    // Create email content
    const emailContent = `
New Funding Application from Green Lane Funding Website

Contact Information:
- Name: ${firstName} ${lastName}
- Email: ${email}
- Phone: ${phone}
- Business Name: ${businessName}

Funding Details:
- Funding Type: ${fundingType}
- Funding Amount: ${fundingAmount}

Additional Information:
${message}

---
This application was submitted through the Green Lane Funding website contact form.
Please respond to the applicant at ${email} or call them at ${phone}.
    `.trim()

    // TODO: Integrate with email service (SendGrid, AWS SES, Resend, etc.)
    // Send email to apply@greenlanefunding.com
    console.log("[v0] Email would be sent to apply@greenlanefunding.com:")
    console.log(emailContent)

    // Simulate email sending delay
    await new Promise((resolve) => setTimeout(resolve, 1000))

    return NextResponse.json({
      success: true,
      message: "Your funding application has been submitted successfully! We'll contact you within 24 hours.",
    })
  } catch (error) {
    console.error("[v0] Error processing contact form:", error)
    return NextResponse.json(
      {
        success: false,
        message: "An error occurred while processing your request. Please try again or call us at (307) 228-0406.",
      },
      { status: 500 },
    )
  }
}
