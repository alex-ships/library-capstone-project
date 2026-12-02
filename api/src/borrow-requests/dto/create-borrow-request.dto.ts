import { IsInt, IsString, IsNotEmpty, IsDateString, IsOptional } from 'class-validator';

export class CreateBorrowRequestDto {
  @IsInt()
  bookId: number;

  @IsString()
  @IsNotEmpty()
  bookTitle: string;

  @IsString()
  @IsNotEmpty()
  bookAuthor: string;

  @IsOptional()
  @IsDateString()
  dueDate?: string;
}
