import { Controller, Post, Get, Body, Param, HttpCode, HttpStatus, Query, NotFoundException } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiQuery } from '@nestjs/swagger';
import { EmailService } from './email.service';
import { SendEmailDto } from './dto/send-email.dto';
import { EmailResponseDto } from './dto/email-response.dto';
import { Email } from './schemas/email.schema';

@ApiTags('email')
@Controller('email')
export class EmailController {
  constructor(private readonly emailService: EmailService) {}

  @Post('send')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Send an email' })
  @ApiResponse({ status: 200, description: 'Email sent successfully' })
  @ApiResponse({ status: 400, description: 'Bad request' })
  async sendEmail(@Body() sendEmailDto: SendEmailDto): Promise<EmailResponseDto> {
    return this.emailService.sendEmail(sendEmailDto);
  }

  @Get('logs')
  @ApiOperation({ summary: 'Get all email logs with pagination' })
  @ApiQuery({ name: 'page', required: false, type: Number, example: 1, description: 'Page number (default: 1)' })
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10, description: 'Items per page (default: 10, max: 100)' })
  @ApiResponse({ status: 200, description: 'Returns paginated email logs' })
  async getEmailLogs(
    @Query('page') page?: number,
    @Query('limit') limit?: number,
  ): Promise<{ data: Email[]; total: number; page: number; limit: number; totalPages: number }> {
    const pageNum = Math.max(1, page || 1);
    const limitNum = Math.min(100, Math.max(1, limit || 10));
    return this.emailService.getEmailLogs(pageNum, limitNum);
  }

  @Get('logs/:id')
  @ApiOperation({ summary: 'Get email log by ID' })
  @ApiResponse({ status: 200, description: 'Returns email log by ID' })
  @ApiResponse({ status: 404, description: 'Email not found' })
  async getEmailById(@Param('id') id: string): Promise<Email> {
    const email = await this.emailService.getEmailById(id);
    if (!email) {
      throw new NotFoundException(`Email with ID ${id} not found`);
    }
    return email;
  }
}
