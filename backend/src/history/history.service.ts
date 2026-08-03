import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class HistoryService {

  constructor(
    private prisma: PrismaService
  ) {}


  // ==============================
  // STUDENT - MY PLACEMENT HISTORY
  // ==============================

  async getMyHistory(userId: number) {

    const student = await this.prisma.student.findUnique({
      where: {
        userId
      }
    });

    if (!student) {
      throw new NotFoundException('Student not found');
    }

    return this.prisma.placementHistory.findMany({

      where: {
        studentId: student.id
      },

      include: {
        offer: {
          include: {
            application: {
              include: {
                drive: true
              }
            }
          }
        }
      },

      orderBy: {
        id: 'desc'
      }

    });
  }


  // ==============================
  // ADMIN - ALL PLACEMENT HISTORY
  // ==============================

  async getAllHistory() {

    return this.prisma.placementHistory.findMany({

      include: {

        student: {
          include: {
            user: true
          }
        },

        offer: {
          include: {
            application: {
              include: {
                drive: true
              }
            }
          }
        }

      },

      orderBy: {
        id: 'desc'
      }

    });
  }

}