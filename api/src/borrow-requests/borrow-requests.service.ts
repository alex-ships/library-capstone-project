import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto';
import { NotFoundException } from '@nestjs/common';
import { BorrowStatus } from '@prisma/client';
import { calculateFine } from './fine-calculator';

@Injectable()
export class BorrowRequestsService {
  constructor(private prisma: PrismaService) {}

  create(userId: number, dto: CreateBorrowRequestDto) {
    return this.prisma.borrowRequest.create({
      data: {
        userId,
        bookId: dto.bookId,
        bookTitle: dto.bookTitle,
        bookAuthor: dto.bookAuthor,
        status: 'REQUESTED',
        dueDate: dto.dueDate ? new Date(dto.dueDate) : null,
      },
    });
  }
    async updateStatus(id: number, status: BorrowStatus) {
    const request = await this.prisma.borrowRequest.findUnique({ where: { id } });
    if (!request) throw new NotFoundException(`Borrow request ${id} not found`);

    const data: { status: BorrowStatus; returnDate?: Date; fineAmount?: number } = { status };

    if (status === 'RETURNED') {
      const returnDate = new Date();
      data.returnDate = returnDate;
      if (request.dueDate) {
        data.fineAmount = calculateFine(request.dueDate, returnDate);
      }
    }

    return this.prisma.borrowRequest.update({ where: { id }, data });
  }
    findAll() {
    return this.prisma.borrowRequest.findMany({ orderBy: { requestDate: 'desc' } });
  }
}