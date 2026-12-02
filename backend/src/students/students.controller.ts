import { Body, Controller, Get, Patch, Req } from '@nestjs/common';
import { Roles } from '../common/decorators/public.decorator';
import { StudentsService } from './students.service';
import { UpdateStudentDto } from './dto/update-student.dto';

@Controller('students')
@Roles('STUDENT')
export class StudentsController {
  constructor(private students: StudentsService) {}

  @Get('me')
  me(@Req() req: { user: { id: number } }) {
    return this.students.me(req.user.id);
  }

  @Patch('me')
  update(@Req() req: { user: { id: number } }, @Body() dto: UpdateStudentDto) {
    return this.students.update(req.user.id, dto);
  }
}
