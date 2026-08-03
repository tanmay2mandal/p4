import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { ApplicationStatus } from '@prisma/client';
import { NodemailerService } from 'src/nodemailer/nodemailer.service';
import { PdfService } from 'src/pdf/pdf.service';


@Injectable()
export class ApplicationsService {


constructor(
private prisma:PrismaService,
private nodemailer:NodemailerService,
 private pdfService: PdfService
){}


// student applies

async apply(
  userId: number,
  driveId: number
) {

  const student = await this.prisma.student.findUnique({
    where: {
      userId: userId
    }
  });

  if (!student) {
    throw new Error("Student not found");
  }

  return this.prisma.application.create({
    data: {
      driveId,
      studentId: student.id
    }
  });
}

// admin views applicants

findByDrive(
driveId:number
){

return this.prisma.application.findMany({

where:{
driveId
},

include:{
student:{
include:{
user:true
}
}
}

});

}



// admin changes one student's status

async updateStatus(
  id: number,
  status: ApplicationStatus
) {

  // 1. Find application + student + user + drive
  const application = await this.prisma.application.findUnique({
    where: {
      id
    },

    include: {
      student: {
        include: {
          user: true
        }
      },

      drive: true,

      offer: true
    }
  });


  if (!application) {
    throw new Error("Application not found");
  }


  // 2. Update application status
  const updatedApplication =
    await this.prisma.application.update({

      where: {
        id
      },

      data: {
        status
      }

    });


  // 3. Only create/send offer if student becomes PLACED
  if (status === ApplicationStatus.PLACED) {

  if (!application.offer) {

    // 1. Create offer first
    const offer = await this.prisma.offerLetter.create({
      data: {
        applicationId: application.id,

        // temporary until PDF is generated
        pdfUrl: ''
      }
    });


    // 2. Generate actual PDF
    const pdf = await this.pdfService.generateOfferLetter(

  application.student.user.name,

  application.drive.companyName,

  application.drive.jobRole,

  application.drive.package,

  offer.id

);


    // 3. Save PDF path in database
    await this.prisma.offerLetter.update({

      where: {
        id: offer.id
      },

      data: {
        pdfUrl: pdf.pdfUrl
      }

    });


    // 4. Send PDF to student's email
    await this.nodemailer.sendOfferLetter(

  application.student.user.email,

  application.student.user.name,

  application.drive.companyName,

  application.drive.jobRole,

  application.drive.package,

  pdf.filePath

);

  }

}


  return updatedApplication;
}



// admin changes many students

async batchUpdate(
  ids: number[],
  status: ApplicationStatus
) {

  // 1. Get all selected applications
  const applications = await this.prisma.application.findMany({
    where: {
      id: {
        in: ids
      }
    },

    include: {
      student: {
        include: {
          user: true
        }
      },

      drive: true,

      offer: true
    }
  });


  // 2. Update statuses
  const result = await this.prisma.application.updateMany({
    where: {
      id: {
        in: ids
      }
    },

    data: {
      status
    }
  });


  // 3. If batch status is PLACED
  if (status === ApplicationStatus.PLACED) {

    for (const application of applications) {

      // Don't create duplicate offer
      if (!application.offer) {

    // 1. Create offer first
    const offer = await this.prisma.offerLetter.create({
      data: {
        applicationId: application.id,

        // temporary until PDF is generated
        pdfUrl: ''
      }
    });


    // 2. Generate actual PDF
    const pdf = await this.pdfService.generateOfferLetter(

  application.student.user.name,

  application.drive.companyName,

  application.drive.jobRole,

  application.drive.package,

  offer.id

);


    // 3. Save PDF path in database
    await this.prisma.offerLetter.update({

      where: {
        id: offer.id
      },

      data: {
        pdfUrl: pdf.pdfUrl
      }

    });

    // 4. Send PDF to student's email
     await this.nodemailer.sendOfferLetter(

  application.student.user.email,

  application.student.user.name,

  application.drive.companyName,

  application.drive.jobRole,

  application.drive.package,

  pdf.filePath

);

  }

    }

  }


  return result;
}

async getMyApplications(userId: number) {

  const student = await this.prisma.student.findUnique({
    where: {
      userId
    }
  });

  if (!student) {
    throw new Error("Student not found");
  }

  return this.prisma.application.findMany({

    where: {
      studentId: student.id
    },

    include: {
      drive: true,
      offer: true
    },

    orderBy: {
      appliedAt: "desc"
    }

  });
}




}