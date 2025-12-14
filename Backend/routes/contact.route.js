// import express from "express";
// import nodemailer from "nodemailer";

// const router = express.Router();

// router.post("/send", async (req, res) => {
//   const { name, email, phone, message } = req.body;

//   if (!name || !email || !message) {
//     return res.json({ success: false, message: "All fields are required" });
//   }

//   try {
//     // Email sender setup
//     const transporter = nodemailer.createTransport({
//       service: "gmail",
//       auth: {
//         user: "support@talentoro.com",   // your email
//         pass: "YOUR_APP_PASSWORD",       // Gmail App Password
//       },
//     });

//     // Email content
//     const mailOptions = {
//       from: email,
//       to: "support@talentoro.com",
//       subject: "New Contact Form Message",
//       html: `
//         <h2>New Contact Message</h2>
//         <p><strong>Name:</strong> ${name}</p>
//         <p><strong>Email:</strong> ${email}</p>
//         <p><strong>Phone:</strong> ${phone}</p>
//         <p><strong>Message:</strong> ${message}</p>
//       `,
//     };

//     await transporter.sendMail(mailOptions);

//     res.json({
//       success: true,
//       message: "Message sent successfully!",
//     });
//   } catch (error) {
//     console.log(error);
//     res.json({ success: false, message: "Email sending failed" });
//   }
// });

// export default router;


