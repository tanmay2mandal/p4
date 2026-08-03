import { Injectable } from '@nestjs/common';
import PDFDocument from 'pdfkit';
import * as fs from 'fs';
import * as path from 'path';

@Injectable()
export class PdfService {

  async generateOfferLetter(
  studentName: string,
  companyName: string,
  jobRole: string,
  packageAmount: number,
  offerId: number
) {

  const uploadDir = path.join(
    process.cwd(),
    'uploads',
    'offers'
  );

  if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, {
      recursive: true
    });
  }


  const fileName = `offer-${offerId}.pdf`;

  const filePath = path.join(
    uploadDir,
    fileName
  );


  const doc = new PDFDocument();

  const stream =
    fs.createWriteStream(filePath);

  doc.pipe(stream);


  // PDF CONTENT

  doc
    .fontSize(24)
    .text('OFFER LETTER', {
      align: 'center'
    });

  doc.moveDown(2);

  doc
    .fontSize(14)
    .text(`Dear ${studentName},`);

  doc.moveDown();

  doc.text(
    `Congratulations! We are pleased to offer you the position of ${jobRole} at ${companyName}.`
  );

  doc.moveDown();

  doc.text(`Company: ${companyName}`);

  doc.text(`Position: ${jobRole}`);

  doc.text(
    `Package: ₹${packageAmount.toLocaleString('en-IN')}`
  );

  doc.moveDown(2);

  doc.text(
    'Please login to the Placement Portal to accept or reject this offer.'
  );

  doc.moveDown(3);

  doc.text('Regards,');
  doc.text(companyName);


  doc.end();


  await new Promise<void>((resolve, reject) => {

    stream.on('finish', resolve);

    stream.on('error', reject);

  });


  return {

    // Nodemailer
    filePath,

    // Database/frontend
    pdfUrl: `/uploads/offers/${fileName}`

  };
}
}