const express = require('express');
const pdfMake = require('pdfmake/build/pdfmake');
const pdfFonts = require('pdfmake/build/vfs_fonts');
pdfMake.vfs = pdfFonts.pdfMake.vfs;
const Member = require('../models/Member');
const router = express.Router();

// Generate PDF (e.g., ID card)
router.post('/generate/:id', async (req, res) => {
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
        member.qrCode ? { image: member.qrCode, width: 100, height: 100, margin: [0, 10] } : { text: 'No QR Code' }
      ],
      styles: { header: { fontSize: 18, bold: true } }
    };

    const pdfDoc = pdfMake.createPdf(docDefinition);
    pdfDoc.getBuffer((buffer) => {
      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader('Content-Disposition', `attachment; filename=${member.memberId}_idcard.pdf`);
      res.send(buffer);
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;