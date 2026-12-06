import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ReviewsService {
  constructor(private prisma: PrismaService) {}

  async create(userId: number, bookId: number, rating: number, comment?: string) {
    const book = await this.prisma.book.findUnique({ where: { id: bookId } });
    if (!book) throw new NotFoundException(`Book ${bookId} not found`);

    const existing = await this.prisma.review.findUnique({
      where: { bookId_userId: { bookId, userId } },
    });
    if (existing) throw new ConflictException('You have already reviewed this book');

    return this.prisma.review.create({
      data: { bookId, userId, rating, comment },
    });
  }

  async findForBook(bookId: number) {
    const reviews = await this.prisma.review.findMany({
      where: { bookId },
      orderBy: { createdAt: 'desc' },
    });
    const average = reviews.length
      ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
      : null;
    return { average, count: reviews.length, reviews };
  }
}
