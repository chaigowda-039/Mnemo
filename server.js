import express from 'express';
import cors from 'cors';
import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const createTransporter = async () => {
    return nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: process.env.GMAIL_USER, 
            pass: process.env.GMAIL_PASS, 
        },
    });
};

app.post('/api/send-reminder', async (req, res) => {
    const { title, summary, emailTo } = req.body;
    
    try {
        const transporter = await createTransporter();
        
        const info = await transporter.sendMail({
            from: '"Cognitive Assistant 🧠" <noreply@cognitive.app>',
            to: emailTo || "chaigowda057@gmail.com",
            subject: `Reminder: Intervention required for "${title}"`,
            html: `
                <div style="font-family: Arial, sans-serif; background-color: #f4f4f4; padding: 20px;">
                    <div style="background-color: #ffffff; padding: 30px; border-radius: 10px; max-width: 600px; margin: 0 auto; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
                        <h2 style="color: #6a0dad;">Scheduled Cognitive Intervention</h2>
                        <p style="font-size: 16px; color: #333;">This is your automated reminder to review the following lesson to maintain your active recall.</p>
                        
                         <div style="margin: 20px 0; padding: 15px; border-left: 4px solid #6a0dad; background-color: #f9f9f9;">
                             <h3 style="margin-top: 0; color: #333;">${title}</h3>
                             <p style="color: #666; font-style: italic;">${summary || 'No summary provided.'}</p>
                         </div>

                         <div style="display: flex; gap: 15px; margin-top: 20px;">
                            <a href="http://localhost:3000" style="display: inline-block; background-color: #6a0dad; color: white; text-decoration: none; padding: 12px 25px; border-radius: 5px; font-weight: bold; font-family: sans-serif;">Review Lesson</a>
                            <a href="${`https://www.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent('Review: ' + title)}&details=${encodeURIComponent(summary || 'Review session for ' + title)}&dates=${new Date().toISOString().replace(/-|:|\.\d+/g, '')}/${new Date(Date.now() + 3600000).toISOString().replace(/-|:|\.\d+/g, '')}`}" 
                               style="display: inline-block; background-color: #4285F4; color: white; text-decoration: none; padding: 12px 25px; border-radius: 5px; font-weight: bold; font-family: sans-serif;">
                               Add to Google Calendar
                            </a>
                         </div>
                    </div>
                </div>
            `,
        });

        console.log("Real automated email successfully sent to", emailTo || "chaigowda057@gmail.com");
        
        res.json({ success: true, message: "Email Sent Successfully" });
    } catch (error) {
        console.error("Error sending email:", error);
        res.status(500).json({ success: false, error: 'Failed to send real email. Have you set your App Password in .env?' });
    }
});

const PORT = 3001;
app.listen(PORT, () => {
    console.log(`Backend running on http://localhost:${PORT}`);
    console.log(`Waiting to send REAL emails! Make sure GMAIL_PASS is set in your .env file!`);
});
