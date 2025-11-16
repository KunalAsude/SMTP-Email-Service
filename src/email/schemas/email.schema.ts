import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type EmailDocument = Email & Document;

@Schema({ timestamps: true })
export class Email {
  @Prop({ required: true })
  to: string;

  @Prop()
  cc?: string;

  @Prop()
  bcc?: string;

  @Prop({ required: true })
  subject: string;

  @Prop({ required: true })
  body: string;

  @Prop({ default: false })
  isHtml: boolean;

  @Prop({ required: true, enum: ['sent', 'failed'] })
  status: string;

  @Prop()
  errorMessage?: string;

  @Prop()
  sentAt?: Date;
}

export const EmailSchema = SchemaFactory.createForClass(Email);
