import { Injectable, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { ConfigService } from '@nestjs/config';
import * as nodemailer from 'nodemailer';
import { Email, EmailDocument } from './schemas/email.schema';
import { SendEmailDto } from './dto/send-email.dto';
import { EmailResponseDto } from './dto/email-response.dto';

@Injectable()
export class EmailService {
  private transporter: nodemailer.Transporter;
  private readonly logger = new Logger(EmailService.name);

  constructor(
    @InjectModel(Email.name) private emailModel: Model<EmailDocument>,
    private configService: ConfigService,
  ) {
    this.transporter = nodemailer.createTransport({
      host: this.configService.get<string>('SMTP_HOST'),
      port: this.configService.get<number>('SMTP_PORT'),
      secure: this.configService.get<string>('SMTP_PORT') === '465',
      auth: {
        user: this.configService.get<string>('SMTP_USER'),
        pass: this.configService.get<string>('SMTP_PASS'),
      },
    });
  }

  async sendEmail(sendEmailDto: SendEmailDto): Promise<EmailResponseDto> {
    const mailOptions = {
      from: this.configService.get<string>('SMTP_FROM'),
      to: sendEmailDto.to,
      cc: sendEmailDto.cc,
      bcc: sendEmailDto.bcc,
      subject: sendEmailDto.subject,
      [sendEmailDto.isHtml ? 'html' : 'text']: sendEmailDto.body,
    };

    try {
      await this.transporter.sendMail(mailOptions);

      const emailLog = new this.emailModel({
        ...sendEmailDto,
        status: 'sent',
        sentAt: new Date(),
      });

      const savedEmail = await emailLog.save();

      this.logger.log(`Email sent successfully to ${sendEmailDto.to}`);

      return {
        success: true,
        message: 'Email sent successfully',
        emailId: (savedEmail._id as any).toString(),
      };
    } catch (error) {
      const emailLog = new this.emailModel({
        ...sendEmailDto,
        status: 'failed',
        errorMessage: error.message,
      });

      const savedEmail = await emailLog.save();

      this.logger.error(`Failed to send email to ${sendEmailDto.to}: ${error.message}`);

      return {
        success: false,
        message: 'Failed to send email',
        emailId: (savedEmail._id as any).toString(),
        error: error.message,
      };
    }
  }

  async getEmailLogs(
    page: number = 1,
    limit: number = 10,
  ): Promise<{ data: Email[]; total: number; page: number; limit: number; totalPages: number }> {
    const skip = (page - 1) * limit;
    
    const [data, total] = await Promise.all([
      this.emailModel.find().sort({ createdAt: -1 }).skip(skip).limit(limit).exec(),
      this.emailModel.countDocuments().exec(),
    ]);

    return {
      data,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async getEmailById(id: string): Promise<Email | null> {
    return this.emailModel.findById(id).exec();
  }
}
