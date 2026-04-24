import { IsNotEmpty, IsString, MinLength } from 'class-validator';

export class CreateNoteDto {
  // eslint-disable-next-line @typescript-eslint/no-unsafe-call
  @IsString()
  // eslint-disable-next-line @typescript-eslint/no-unsafe-call
  @IsNotEmpty({ message: 'title is required' })
  // eslint-disable-next-line @typescript-eslint/no-unsafe-call
  @MinLength(3, { message: 'title must be at least 3 characters long' })
  title: string;
  // eslint-disable-next-line @typescript-eslint/no-unsafe-call
  @IsString()
  // eslint-disable-next-line @typescript-eslint/no-unsafe-call
  @IsNotEmpty({ message: 'content is required' })
  content: string;
}
