import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class DashboardService {

  constructor(
    private readonly prisma: PrismaService
  ) {}


  async getAdminDashboard() {

    // ==============================
    // MAIN COUNTS
    // ==============================

    const [
      totalDrives,
      activeDrives,
      totalApplications,
      totalStudents,
      placedStudents,
    ] = await Promise.all([

      this.prisma.placementDrive.count(),

      this.prisma.placementDrive.count({
        where: {
          isActive: true,
        },
      }),

      this.prisma.application.count(),

      this.prisma.student.count(),

      this.prisma.application.count({
        where: {
          status: 'PLACED',
        },
      }),

    ]);


    // ==============================
    // APPLICATION PIPELINE
    // ==============================

    const applicationGroups =
      await this.prisma.application.groupBy({

        by: ['status'],

        _count: {
          _all: true,
        },

      });


    const applicationPipeline = {
      APPLIED: 0,
      APTITUDE: 0,
      TECHNICAL: 0,
      HR: 0,
      PLACED: 0,
      REJECTED: 0,
    };


    applicationGroups.forEach((item) => {

      applicationPipeline[item.status] =
        item._count._all;

    });


    // ==============================
    // OFFER COUNTS
    // ==============================

    const offerGroups =
      await this.prisma.offerLetter.groupBy({

        by: ['status'],

        _count: {
          _all: true,
        },

      });


    const offers = {
      PENDING: 0,
      ACCEPTED: 0,
      REJECTED: 0,
    };


    offerGroups.forEach((item) => {

      offers[item.status] =
        item._count._all;

    });


    // ==============================
    // RECENT DRIVES
    // ==============================

    const recentDrives =
      await this.prisma.placementDrive.findMany({

        take: 5,

        orderBy: {
          id: 'desc',
        },

        include: {

          _count: {
            select: {
              applications: true,
            },
          },

        },

      });


    // ==============================
    // RESPONSE
    // ==============================

    return {

      stats: {
        totalDrives,
        activeDrives,
        totalApplications,
        totalStudents,
        placedStudents,
      },

      applicationPipeline,

      offers,

      recentDrives: recentDrives.map(
        (drive) => ({

          id: drive.id,

          companyName:
            drive.companyName,

          jobRole:
            drive.jobRole,

          package:
            drive.package,

          location:
            drive.location,

          lastDate:
            drive.lastDate,

          isActive:
            drive.isActive,

          applications:
            drive._count.applications,

        })
      ),

    };

  }

  async getStudentDashboard(userId: number) {

  // Find logged-in student's Student record
  const student = await this.prisma.student.findUnique({
    where: {
      userId
    }
  });

  if (!student) {
    throw new Error("Student not found");
  }


  const now = new Date();


  // =================================
  // MAIN COUNTS
  // =================================

  const [
    availableDrives,
    totalApplications,
    activeApplications,
    offersReceived,
    acceptedOffers,
  ] = await Promise.all([

    // Drives still open
    this.prisma.placementDrive.count({
      where: {
        isActive: true,

        lastDate: {
          gte: now
        }
      }
    }),


    // Student's applications
    this.prisma.application.count({
      where: {
        studentId: student.id
      }
    }),


    // Applications still in process
    this.prisma.application.count({
      where: {
        studentId: student.id,

        status: {
          in: [
            "APPLIED",
            "APTITUDE",
            "TECHNICAL",
            "HR"
          ]
        }
      }
    }),


    // Offers received by this student
    this.prisma.offerLetter.count({
      where: {
        application: {
          studentId: student.id
        }
      }
    }),


    // Accepted offers
    this.prisma.offerLetter.count({
      where: {
        status: "ACCEPTED",

        application: {
          studentId: student.id
        }
      }
    })

  ]);


  // =================================
  // APPLICATION PIPELINE
  // =================================

  const applicationGroups =
    await this.prisma.application.groupBy({

      by: ["status"],

      where: {
        studentId: student.id
      },

      _count: {
        _all: true
      }

    });


  const applicationPipeline = {
    APPLIED: 0,
    APTITUDE: 0,
    TECHNICAL: 0,
    HR: 0,
    PLACED: 0,
    REJECTED: 0
  };


  applicationGroups.forEach((item) => {
    applicationPipeline[item.status] =
      item._count._all;
  });


  // =================================
  // RECENT APPLICATIONS
  // =================================

  const recentApplications =
    await this.prisma.application.findMany({

      where: {
        studentId: student.id
      },

      take: 5,

      orderBy: {
        appliedAt: "desc"
      },

      include: {
        drive: true
      }

    });


  // =================================
  // RECENT OFFERS
  // =================================

  const recentOffers =
    await this.prisma.offerLetter.findMany({

      where: {
        application: {
          studentId: student.id
        }
      },

      take: 5,

      orderBy: {
        createdAt: "desc"
      },

      include: {
        application: {
          include: {
            drive: true
          }
        }
      }

    });


  return {

    student: {
      name: student.rollNo,
      rollNo: student.rollNo,
      branch: student.branch,
      cgpa: student.cgpa
    },

    stats: {
      availableDrives,
      totalApplications,
      activeApplications,
      offersReceived,
      acceptedOffers
    },

    applicationPipeline,

    recentApplications:
      recentApplications.map((application) => ({
        id: application.id,

        status: application.status,

        appliedAt: application.appliedAt,

        drive: {
          id: application.drive.id,
          companyName:
            application.drive.companyName,
          jobRole:
            application.drive.jobRole,
          package:
            application.drive.package,
          location:
            application.drive.location
        }
      })),

    recentOffers:
      recentOffers.map((offer) => ({
        id: offer.id,

        status: offer.status,

        createdAt: offer.createdAt,

        companyName:
          offer.application.drive.companyName,

        jobRole:
          offer.application.drive.jobRole,

        package:
          offer.application.drive.package
      }))

  };
}

}