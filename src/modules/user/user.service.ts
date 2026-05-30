import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { User, UserDocument } from "../models/user.schema";
import { Model } from "mongoose";

@Injectable()
export class UserService {
     constructor (
        @InjectModel(User.name) private userModule : Model<UserDocument>
     ) {}

    
    async findAll() {
        return this.userModule.find().select('-password');
    }


    async findOne(id: string) {
        const user = await this.userModule.findById(id).select('-password');

        if(!user) {
            throw new NotFoundException("User topilmadi")
        }

        return user;
    }


    async remove(id:string) {
        const user = await this.userModule.findByIdAndDelete(id);
        
        if(!user) throw new NotFoundException("User topilmadi")

        return {success: true , message: "User o'chirildi"};
    }


    async changeRole(id:string , role: string) {
        const user = await this.userModule.findByIdAndUpdate(id,
            {role},
            {new : true}
        ).select('-password')

        if(!user) throw new NotFoundException("User topilmadi");

        return {
            success: true,
            data: user
        };
    }

    
}