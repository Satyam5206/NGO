const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const XLSX = require("xlsx");
const fs = require("fs");
const nodemailer = require("nodemailer");

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// File path
const FILE_PATH = "volunteers.xlsx";

// ✅ Nodemailer Setup (ONLY for contact form)
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "satyamsavita06@gmail.com",
    pass: "YOUR_APP_PASSWORD"
  }
});


// ========================
// ✅ VOLUNTEER API (ONLY EXCEL)
// ========================
app.post("/add-volunteer", (req, res) => {
  try {
    const newData = req.body;

    let data = [];

    // Read existing Excel
    if (fs.existsSync(FILE_PATH)) {
      const workbook = XLSX.readFile(FILE_PATH);
      const sheet = workbook.Sheets["Sheet1"];
      data = XLSX.utils.sheet_to_json(sheet);
    }

    // Add new data
    data.push(newData);

    // Write to Excel
    const newSheet = XLSX.utils.json_to_sheet(data);
    const newWorkbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(newWorkbook, newSheet, "Sheet1");
    XLSX.writeFile(newWorkbook, FILE_PATH);

    res.json({ message: "Volunteer saved in Excel ✅" });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error saving volunteer ❌" });
  }
});


// ========================
// ✅ CONTACT API (EMAIL)
// ========================
app.post("/send-contact", async (req, res) => {
  try {
    const { name, email, message } = req.body;

    await transporter.sendMail({
      from: "satyamsavita06@gmail.com",
      to: "satyamsavita06@gmail.com",
      subject: "New Contact Message",
      html: `
        <h2>New Contact Message</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Message:</strong> ${message}</p>
      `
    });

    res.json({ message: "Contact message sent ✅" });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error in contact API ❌" });
  }
});


// ========================
// SERVER
// ========================
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});