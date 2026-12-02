import { Body, Controller, Get, Post, Req } from '@nestjs/common';
import { Roles } from '../common/decorators/public.decorator';
import { ConsentsService } from './consents.service';
import { SubmitConsentDto } from './dto/submit-consent.dto';

@Controller('students/consents')
@Roles('STUDENT')
export class ConsentsController {
  constructor(private consents: ConsentsService) {}

  @Get('current')
  current() {
    return this.consents.current();
  }

  @Get('me')
  latest(@Req() req: { user: { id: number } }) {
    return this.consents.latest(req.user.id);
  }

  @Post()
  submit(@Req() req: { user: { id: number } }, @Body() dto: SubmitConsentDto) {
    return this.consents.submit(req.user.id, dto);
  }
}
