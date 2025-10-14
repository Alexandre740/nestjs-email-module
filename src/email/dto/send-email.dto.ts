import { ApiProperty } from "@nestjs/swagger";
import { ArrayMinSize, IsArray, IsEmail, IsOptional, IsString, MaxLength } from "class-validator";

export class SendEmailDto{
    @ApiProperty({
        description: 'List of email recipients',
        example: ['user@example.com', 'another@example.com'],
        type: [String],
        isArray: true,
    })
    @ArrayMinSize(1)
    @IsArray()
    @IsEmail({}, { each: true })
    recipients: string[];

    @ApiProperty({
        description: 'Email subject line',
        example: 'Test email',
        maxLength: 200,
    })
    @IsString()
    @MaxLength(200)
    subject: string;

    @ApiProperty({
        description: 'HTML content of the email',
        example: '<h1>Hello!</h1><p>This is a test email with HTML content</p>',
    })
    @IsString()
    html: string;

    @ApiProperty({
        description: 'Plain text version of the email (optional)',
        example: 'Hello! This is a test email with plain text',
        required: false,
    })
    @IsOptional()
    @IsString()
    text?: string;
}