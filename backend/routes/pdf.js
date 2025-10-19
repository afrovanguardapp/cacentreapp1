const express = require('express');
const PdfPrinter = require('pdfmake');
const Member = require('../models/Member');
const router = express.Router();

// Define fonts
const fonts = {
  Roboto: {
    normal: './fonts/Roboto-Regular.ttf',
    bold: './fonts/Roboto-Medium.ttf',
    italics: './fonts/Roboto-Italic.ttf',
    bolditalics: './fonts/Roboto-MediumItalic.ttf'
  }
};

const printer = new PdfPrinter(fonts);

// Generate PDF (e.g., ID card)
router.get('/generate/:id', async (req, res) => {
  try {
    const member = await Member.findOne({ memberId: req.params.id });
    if (!member) return res.status(404).json({ error: 'Member not found' });

    const docDefinition = {
      content: [
        { text: 'Cacentre Member ID Card', style: 'header' },
        { text: `Name: ${member.nameFirst} ${member.nameLast}`, margin: [0, 10] },
        { text: `Member ID: ${member.memberId}` },
        { text: `Status: ${member.status}` },
        { text: `Level: ${member.level}` },
        { text: `Year of Induction: ${member.yearOfInduction || 'N/A'}` },
        { text: `Mobile: ${member.mobileLine || 'N/A'}` },
        member.qrCode ? { image: member.qrCode, width: 100, height: 100, margin: [0, 10] } : { text: 'No QR Code Available' }
      ],
      styles: { header: { fontSize: 18, bold: true } }
    };

    const pdfDoc = printer.createPdfKitDocument(docDefinition);
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename=${member.memberId}_idcard.pdf`);
    pdfDoc.pipe(res);
    pdfDoc.end();
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;