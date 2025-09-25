import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type CityDocument = City & Document;

@Schema({
  timestamps: true,
  collection: 'city', // Changed from 'users'
})
export class City {
  @Prop({ required: true, unique: true })
  name: string;
}

export type cityDocument = City & Document;
export const citySchema = SchemaFactory.createForClass(City);
