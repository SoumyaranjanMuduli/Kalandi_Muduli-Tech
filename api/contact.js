import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({
      success: false,
      error: 'Method not allowed'
    });
  }

  try {
    const {
      name,
      email,
      company,
      service,
      message
    } = req.body;

    await resend.emails.send({
      from: 'KM Tech <onboarding@resend.dev>',
      to: ['soumyaranjanliku16@gmail.com'],
      subject: `New KM Tech Enquiry - ${service || 'General Enquiry'}`,
      html: `
        <div style="font-family: Arial, sans-serif;">
          <h2>New Contact Form Submission</h2>

          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Company:</strong> ${company || 'Not Provided'}</p>
          <p><strong>Service:</strong> ${service || 'General Enquiry'}</p>

          <hr>

          <h3>Message</h3>
          <p>${message}</p>
        </div>
      `
    });

    return res.status(200).json({
      success: true,
      message: 'Email sent successfully'
    });

  } catch (err) {
    console.error(err);

    return res.status(500).json({
      success: false,
      error: err.message
    });
  }
}