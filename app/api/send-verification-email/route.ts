import { NextResponse } from "next/server"

export async function POST(request: Request) {
  try {
    const { email, name, verificationUrl } = await request.json()

    const emailHtml = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Verify Your Email - Creative Fusion</title>
        </head>
        <body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; background-color: #f3f4f6;">
          <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f3f4f6; padding: 40px 20px;">
            <tr>
              <td align="center">
                <table width="600" cellpadding="0" cellspacing="0" style="background-color: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">
                  <tr>
                    <td style="background-color: #1f2937; padding: 40px 40px 30px; text-align: center;">
                      <h1 style="margin: 0; color: #c4d600; font-size: 32px; font-weight: 700;">Creative Fusion</h1>
                      <p style="margin: 10px 0 0; color: #ffffff; font-size: 14px; opacity: 0.9;">Innovative Solutions for Your Business</p>
                    </td>
                  </tr>
                  
                  <tr>
                    <td style="padding: 40px;">
                      <h2 style="margin: 0 0 20px; color: #1f2937; font-size: 24px; font-weight: 600;">Welcome to Creative Fusion!</h2>
                      <p style="margin: 0 0 20px; color: #4b5563; font-size: 16px; line-height: 1.6;">
                        Hi ${name},
                      </p>
                      <p style="margin: 0 0 20px; color: #4b5563; font-size: 16px; line-height: 1.6;">
                        Thank you for creating an account with Creative Fusion. To complete your registration and access all our services, please verify your email address by clicking the button below.
                      </p>
                      
                      <table width="100%" cellpadding="0" cellspacing="0" style="margin: 30px 0;">
                        <tr>
                          <td align="center">
                            <a href="${verificationUrl}" style="display: inline-block; background-color: #c4d600; color: #1f2937; text-decoration: none; padding: 16px 40px; border-radius: 6px; font-size: 16px; font-weight: 600;">
                              Verify Email Address
                            </a>
                          </td>
                        </tr>
                      </table>
                      
                      <p style="margin: 30px 0 20px; color: #6b7280; font-size: 14px; line-height: 1.6;">
                        Or copy and paste this link into your browser:
                      </p>
                      <p style="margin: 0 0 20px; color: #3b82f6; font-size: 14px; word-break: break-all;">
                        ${verificationUrl}
                      </p>
                      
                      <div style="margin: 30px 0; padding: 20px; background-color: #fef3c7; border-left: 4px solid #f59e0b; border-radius: 4px;">
                        <p style="margin: 0; color: #92400e; font-size: 14px; line-height: 1.6;">
                          <strong>Security Notice:</strong> This verification link will expire in 24 hours. If you didn't create an account with Creative Fusion, please ignore this email.
                        </p>
                      </div>
                      
                      <p style="margin: 20px 0 0; color: #4b5563; font-size: 16px; line-height: 1.6;">
                        Once verified, you'll have access to:
                      </p>
                      <ul style="margin: 10px 0 0; padding-left: 20px; color: #4b5563; font-size: 16px; line-height: 1.8;">
                        <li>Premium Photography & Videography Services</li>
                        <li>Digital Marketing Solutions</li>
                        <li>Web Development & Design</li>
                        <li>WhatsApp Marketing Tools</li>
                        <li>And much more!</li>
                      </ul>
                    </td>
                  </tr>
                  
                  <tr>
                    <td style="background-color: #1f2937; padding: 30px 40px; text-align: center;">
                      <p style="margin: 0 0 10px; color: #9ca3af; font-size: 14px;">
                        © 2025 Creative Fusion. All rights reserved.
                      </p>
                      <p style="margin: 0 0 15px; color: #9ca3af; font-size: 14px;">
                        <a href="https://creativefusion.llc" style="color: #c4d600; text-decoration: none;">Visit Our Website</a> |
                        <a href="https://creativefusion.llc/contact" style="color: #c4d600; text-decoration: none; margin-left: 10px;">Contact Support</a>
                      </p>
                      <p style="margin: 0; color: #6b7280; font-size: 12px;">
                        If you have any questions, contact us at support@creativefusion.llc
                      </p>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
          </table>
        </body>
      </html>
    `

    const resendApiKey = process.env.RESEND_API_KEY

    if (!resendApiKey) {
      console.error("[v0] RESEND_API_KEY not configured")
      return NextResponse.json(
        { error: "Email service not configured. Please add RESEND_API_KEY environment variable." },
        { status: 500 },
      )
    }

    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${resendApiKey}`,
      },
      body: JSON.stringify({
        from: "Creative Fusion <noreply@updates.creativefusion.llc>",
        to: [email],
        subject: "Verify Your Email - Creative Fusion",
        html: emailHtml,
      }),
    })

    const data = await response.json()

    if (!response.ok) {
      console.error("[v0] Resend API error:", data)
      return NextResponse.json({ error: "Failed to send email", details: data }, { status: response.status })
    }

    console.log("[v0] Verification email sent successfully to:", email)
    console.log("[v0] Resend email ID:", data.id)

    return NextResponse.json({
      success: true,
      message: "Verification email sent successfully",
      email,
      emailId: data.id,
    })
  } catch (error) {
    console.error("[v0] Error sending verification email:", error)
    return NextResponse.json({ error: "Failed to send verification email" }, { status: 500 })
  }
}
