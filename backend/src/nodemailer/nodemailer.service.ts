import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as nodemailer from 'nodemailer';

@Injectable()
export class NodemailerService {

  private transporter;

  constructor(
  ) {

    this.transporter = nodemailer.createTransport({

      service: 'gmail',

      auth: {
        user: "tanmaylyn285@gmail.com",
        pass:"zgth wdfk rgpu ngdr"
      }

    });

  }


  async sendOfferLetter(
  email: string,
  studentName: string,
  companyName: string,
  jobRole: string,
  packageAmount: number,
  pdfPath: string
) {

  return this.transporter.sendMail({

    from: "tanmaylyn285@gmail.com",

    to: email,

    subject: `Offer Letter - ${companyName}`,

    html: `
      <h2>Congratulations ${studentName}!</h2>

      <p>
        You have been selected for
        <b>${jobRole}</b> at
        <b>${companyName}</b>.
      </p>

      <p>
        Package: ₹${packageAmount.toLocaleString('en-IN')}
      </p>

      <p>
        Your official offer letter is attached.
      </p>

      <p>
        Login to the Placement Portal to accept
        or reject the offer.
      </p>
    `,

    attachments: [
      {
        filename: 'Offer-Letter.pdf',
        path: pdfPath
      }
    ]

  });
}
}