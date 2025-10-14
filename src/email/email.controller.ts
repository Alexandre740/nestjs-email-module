import { Controller, Post, Body } from "@nestjs/common";
import { EmailService } from "./email.service";
import { SendEmailDto } from "./dto/send-email.dto";
import { ApiBody, ApiOperation, ApiResponse } from "@nestjs/swagger";

@Controller('email')
export class EmailController{
    constructor(private readonly emailService: EmailService){}

    @Post('send')
    @ApiOperation({
        summary: 'Send an email',
        description: 'Send an email to one or multiples recipients with HTML and optional plain text',
    })
    @ApiResponse({
        status: 201,
        description: 'Email sent successfully',
    })
    @ApiResponse({
        status: 400,
        description: 'Validation error',
    })
    @ApiBody({ type: SendEmailDto })
    async sendEmail(@Body() sendEmailDto: SendEmailDto){
        await this.emailService.sendEmail(sendEmailDto);
        return { message: 'Email sent successfully' };
    }
}