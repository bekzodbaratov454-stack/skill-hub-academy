import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type SubmissionDocument = Submission & Document;

@Schema({ timestamps: true })
export class Submission {
  @Prop({ type: Types.ObjectId, ref: 'Task', required: true })
  task_id: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  student_id: Types.ObjectId;

  @Prop({ required: true })
  file: string;

  @Prop({ default: null })
  score: number;
}

export const SubmissionSchema = SchemaFactory.createForClass(Submission);