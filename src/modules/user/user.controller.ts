import { Body, Controller, Delete, Get, Param, Patch, UseGuards } from "@nestjs/common";
import { Roles } from "src/common/decorators/roles.decorator";
import { JwtAuthGuard } from "src/common/guards/jwt-auth.guard";
import { RolesGuard } from "src/common/guards/roles.guard";
import { UserService } from "./user.service";

@UseGuards(JwtAuthGuard, RolesGuard) 
@Roles('admin')
@Controller('users')
export class UserController {
    constructor(private userService: UserService) {}


    @Get()
    findAll() {
        return this.userService.findAll();
    }


    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.userService.findOne(id);
    }


    @Delete(':id')
    remove(@Param('id') id: string) {
        return this.userService.remove(id);
    }

    @Patch(':id/role')
    changeRole(
    @Param('id') id: string,
    @Body('role') role: string,
        ) {
        return this.userService.changeRole(id, role);
  }

  
}
    



