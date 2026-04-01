import { Prop, Schema } from "@nestjs/mongoose";
import { SchemaFactory } from "@nestjs/mongoose/dist";
import mongoose from "mongoose";
import { User } from "./user.entity";
@Schema({ timestamps: true })
export class Role {
    @Prop({
        type: String,
        unique: true,
        required: true,
        minlength: 2,
    })
    roleName: string;

    @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'User' })
    lastUpdateBy?: User;
}
export const RoleSchema = SchemaFactory.createForClass(Role);