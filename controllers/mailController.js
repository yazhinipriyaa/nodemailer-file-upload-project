const nodemailer = require("nodemailer");

exports.sendEmail = async (req, res) => {
  try {
    const { to, subject, message } = req.body;
    console.log(req.body);
    console.log(req.file);
    console.log("EMAIL:", process.env.EMAIL);
    console.log("APP_PASSWORD:", process.env.APP_PASSWORD);

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL,
        pass: process.env.APP_PASSWORD,
      },
    });

   await transporter.sendMail({
  from: process.env.EMAIL,
  to,
  subject,
  text: message,

  attachments: req.file
    ? [
        {
          filename: req.file.originalname,
          path: req.file.path,
        },
      ]
    : [],
});

    res.status(200).json({
      success: true,
      message: "Email sent successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};