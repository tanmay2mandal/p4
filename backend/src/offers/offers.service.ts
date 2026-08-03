import {
  Injectable,
  NotFoundException,
  ForbiddenException,
  BadRequestException
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';


@Injectable()
export class OffersService {

  constructor(
    private prisma: PrismaService
  ) {}


  // GET LOGGED-IN STUDENT'S OFFERS

  async getMyOffers(userId: number) {

    const student = await this.prisma.student.findUnique({
      where: {
        userId
      }
    });


    if (!student) {
      throw new NotFoundException("Student not found");
    }


    return this.prisma.offerLetter.findMany({

      where: {
        application: {
          studentId: student.id
        }
      },

      include: {
        application: {
          include: {
            drive: true
          }
        }
      }

    });

  }

  async acceptOffer(
  offerId: number,
  userId: number
) {

  // Find offer + application + student + drive
  const offer = await this.prisma.offerLetter.findUnique({

    where: {
      id: offerId
    },

    include: {
      application: {
        include: {
          student: true,
          drive: true
        }
      },

      history: true
    }

  });


  if (!offer) {
    throw new NotFoundException("Offer not found");
  }


  // SECURITY:
  // Check whether this offer belongs to logged-in student
  if (offer.application.student.userId !== userId) {
    throw new ForbiddenException(
      "You cannot accept another student's offer"
    );
  }


  // Can only accept PENDING offer
  if (offer.status !== 'PENDING') {
    throw new BadRequestException(
      `Offer is already ${offer.status}`
    );
  }


  // Transaction
  return this.prisma.$transaction(async (tx) => {

    // 1. Accept offer
    const acceptedOffer = await tx.offerLetter.update({

      where: {
        id: offerId
      },

      data: {
        status: 'ACCEPTED'
      }

    });


    // 2. Create placement history
    await tx.placementHistory.create({

      data: {

        studentId: offer.application.studentId,

        offerId: offer.id,

        company: offer.application.drive.companyName,

        role: offer.application.drive.jobRole,

        package: offer.application.drive.package,

        joined: false

      }

    });


    return acceptedOffer;

  });

}

async rejectOffer(
  offerId: number,
  userId: number
) {

  const offer = await this.prisma.offerLetter.findUnique({

    where: {
      id: offerId
    },

    include: {
      application: {
        include: {
          student: true
        }
      }
    }

  });


  if (!offer) {
    throw new NotFoundException(
      "Offer not found"
    );
  }


  // Make sure offer belongs to logged-in student
  if (offer.application.student.userId !== userId) {

    throw new ForbiddenException(
      "You cannot reject another student's offer"
    );

  }


  // Prevent changing ACCEPTED/REJECTED offers
  if (offer.status !== 'PENDING') {

    throw new BadRequestException(
      `Offer is already ${offer.status}`
    );

  }


  return this.prisma.offerLetter.update({

    where: {
      id: offerId
    },

    data: {
      status: 'REJECTED'
    }

  });

}
}