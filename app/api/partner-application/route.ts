import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()

    // Extract form data
    const firstName = formData.get("firstName") as string
    const lastName = formData.get("lastName") as string
    const email = formData.get("email") as string
    const phone = formData.get("phone") as string
    const company = formData.get("company") as string
    const experience = formData.get("experience") as string

    // Create email content
    const emailContent = `
New Partner Application from Green Lane Funding Website

Contact Information:
- Name: ${firstName} ${lastName}
- Email: ${email}
- Phone: ${phone}
- Company: ${company}

Experience & Background:
${experience}

---
This application was submitted through the Green Lane Funding partner program form.
Please respond to the applicant at ${email} or call them at ${phone}.
    `.trim()

    // TODO: Integrate with email service (SendGrid, AWS SES, Resend, etc.)
    // Send email to apply@greenlanefunding.com
    console.log("[v0] Partner application email would be sent to apply@greenlanefunding.com:")
    console.log(emailContent)

    // Simulate email sending delay
    await new Promise((resolve) => setTimeout(resolve, 1000))

    return NextResponse.json({
      success: true,
      message: "Your partner application has been submitted successfully! We'll review it within 24 hours.",
    })
  } catch (error) {
    console.error("[v0] Error processing partner application:", error)
    return NextResponse.json(
      {
        success: false,
        message: "An error occurred while processing your request. Please try again or contact us at (307) 228-0406.",
      },
      { status: 500 },
    )
  }
}
