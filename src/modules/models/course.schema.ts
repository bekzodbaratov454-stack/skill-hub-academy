import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type CourseDocument = Course & Document;

@Schema({ timestamps: true })
export class Course {


  @Prop({ required: true, trim: true })
  title: string;          


  @Prop({ required: true })
  description: string;   


  @Prop({ default: null })
  image: string;         


  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  teacher_id: Types.ObjectId;

  
  @Prop({ default: false })
  isPublished: boolean;
  
}

export const CourseSchema = SchemaFactory.createForClass(Course);