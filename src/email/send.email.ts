import ejs from 'ejs';
import path from 'path';
import nodemailer, { TransportOptions } from 'nodemailer';
import dotenv from "dotenv";
import { log } from '../config/logger.config';

dotenv.config();

const trasnporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: Number(process.env.EMAIL_PORT),
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD
    }
} as TransportOptions);

export const sendEmail = async (email: string, subject: string = '', template: string = '', data: any = '') => {
    try {
        let mailOptions;
        if (template) {
            const html = await ejs.renderFile(path.join(__dirname, `../views/email/${template}.ejs`), data);
            mailOptions = {
                from: process.env.EMAIL_USER,
                to: email,
                subject: subject || '',
                html: html
            };
        } else {
            mailOptions = {
                from: process.env.EMAIL_USER,
                to: email,
                subject: subject,
                html: data
            };
        }
        const result = await trasnporter.sendMail(mailOptions);
        log.info(`Email sent to ${email}`);
        return true;
    } catch (error) {
        console.log(error);
        log.error("Error in sending email", error);
    }
}