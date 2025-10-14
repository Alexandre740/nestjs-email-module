import { Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import * as nodemailer from 'nodemailer';
import { SendEmailDto } from "./dto/send-email.dto";

@Injectable()
export class EmailService{
    constructor(private readonly configService: ConfigService){}


    emailTransport(){
        const transporter = nodemailer.createTransport({
            host: this.configService.get<string>('EMAIL_HOST'),
            port: this.configService.get<number>('EMAIL_PORT'),
            secure: false,
            auth: {
                user: this.configService.get<string>('EMAIL_USER'),
                pass: this.configService.get<string>('EMAIL_PASS'),
            },
        });

        return transporter;
    }

    async sendEmail(sendEmailDto: SendEmailDto){
        const { recipients, subject, html } = sendEmailDto;

        const transport = this.emailTransport();

        const options: nodemailer.SendMailOptions = {
            from: this.configService.get<string>('EMAIL_FROM'),
            to: recipients,
            subject: subject,
            html: html,
        };

        try{
            await transport.sendMail(options);
            console.log('Email sent successfully');

        } catch (error){
            console.log('Error: ', error);
        }
    }
}