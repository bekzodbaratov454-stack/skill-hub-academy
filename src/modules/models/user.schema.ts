import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type UserDocument = User & Document;

@Schema({ timestamps: true })
export class User {
  @Prop({ required: true, trim: true })
  name: string;

  @Prop({ required: true, unique: true, lowercase: true, trim: true })
  email: string;

  @Prop({ required: true })
  password: string;

  @Prop({ trim: true })
  phone?: string;

  @Prop({ enum: ['user', 'admin' , 'teacher'], default: 'user' })
  role: string;

  @Prop({ default: false })
  is_active: boolean;

  @Prop({ default: null })
  activation_token: string;


  @Prop({ default: null })
  telegram_id: string;
}

export const UserSchema = SchemaFactory.createForClass(User);