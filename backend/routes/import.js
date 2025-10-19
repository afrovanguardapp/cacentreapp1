const express = require('express');
const multer = require('multer');
const csv = require('csv-parser');
const fs = require('fs');
const Member = require('../models/Member');
const router = express.Router();

const upload = multer({ dest: 'uploads/' });

// Import CSV from Google Sheets
router.post('/sheets', upload.single('csvfile'), async (req, res) => {
  try {
    const results = [];
    fs.createReadStream(req.file.path)
      .pipe(csv())
      .on('data', (data) => results.push(data))
      .on('end', async () => {
        // Delete temp file
        fs.unlinkSync(req.file.path);

        // Update/create members
        for (let row of results) {
          let member = await Member.findOne({ memberId: row['Member ID'] });
          if (!member) {
            member = new Member({
              memberId: row['Member ID'],
              status: row.Status || 'Pending',
              level: row.Level || 'O',
              yearOfInduction: parseInt(row.Year_of_Induction) || null,
              afrovanguardPreMembershipFormId: row.AfrovanguardPreMembershipForm_Id,
              title: row.Title,
              otherTitle: row['Other Title'],
              nameFirst: row.Name2_First,
              nameLast: row.Name2_Last,
              mobileLine: row.MobileLine,
              dateOfBirth: row.Date_Of_Birth ? new Date(row.Date_Of_Birth) : null,
              project1: row['Project 1'],
              project2: row['Project 2'],
              qrCode: row.QRCode // QR image URL
            });
          } else {
            // Update existing
            member.status = row.Status || member.status;
            member.level = row.Level || member.level;
            member.yearOfInduction = parseInt(row.Year_of_Induction) || member.yearOfInduction;
            member.afrovanguardPreMembershipFormId = row.AfrovanguardPreMembershipForm_Id || member.afrovanguardPreMembershipFormId;
            member.title = row.Title || member.title;
            member.otherTitle = row['Other Title'] || member.otherTitle;
            member.nameFirst = row.Name2_First || member.nameFirst;
            member.nameLast = row.Name2_Last || member.nameLast;
            member.mobileLine = row.MobileLine || member.mobileLine;
            member.dateOfBirth = row.Date_Of_Birth ? new Date(row.Date_Of_Birth) : member.dateOfBirth;
            member.project1 = row['Project 1'] || member.project1;
            member.project2 = row['Project 2'] || member.project2;
            member.qrCode = row.QRCode || member.qrCode;
          }
          await member.save();
        }

        res.json({ success: true, imported: results.length });
      });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;