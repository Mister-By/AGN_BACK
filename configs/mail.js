const nodemailer = require("nodemailer");
require('dotenv').config();

// const transporter = nodemailer.createTransport({
//   host: "smtp.gmail.com",
//   port: 465,
//   secure: true, // TLS
//   auth: {
//     user: process.env.MAIL_NAME,
//     pass: process.env.MAIL_MDP
//   }
// });

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false, // upgrade later with STARTTLS
  auth: {
    user: process.env.MAIL_NAME,
    pass: process.env.MAIL_MDP
  },
});


module.exports= {transporter}