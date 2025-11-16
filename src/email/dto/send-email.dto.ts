import { IsEmail, IsNotEmpty, IsOptional, IsBoolean, IsString } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class SendEmailDto {
  @ApiProperty({ example: 'recipient@example.com' })
  @IsEmail()
  @IsNotEmpty()
  to: string;

  @ApiPropertyOptional({ example: 'cc@example.com' })
  @IsEmail()
  @IsOptional()
  cc?: string;

  @ApiPropertyOptional({ example: 'bcc@example.com' })
  @IsEmail()
  @IsOptional()
  bcc?: string;

  @ApiProperty({ example: 'Welcome to Our Service' })
  @IsString()
  @IsNotEmpty()
  subject: string;

  @ApiProperty({ example: 'Hello, this is a test email.' })
  @IsString()
  @IsNotEmpty()
  body: string;

  @ApiPropertyOptional({ example: false, default: false })
  @IsBoolean()
  @IsOptional()
  isHtml?: boolean;
}
