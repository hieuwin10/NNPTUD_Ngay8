const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
    host: "sandbox.smtp.mailtrap.io",
    port: 25,
    secure: false, // Use true for port 465, false for port 587
    auth: {
        user: "",
        pass: "",
    },
});

module.exports = {
    sendMail: async function (to, subject, text, html) {
        await transporter.sendMail({
            from: 'admin@haha.com',
            to: to,
            subject: subject,
            text: text,
            html: html,
        })
    }
}

// Send an email using async/await
