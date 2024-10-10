import path from "path";
import fs from "fs";
import { createLogger, format, transports, } from "winston";

const directoryName: string = path.join(__dirname, '../logs');
if(!fs.existsSync(directoryName)){
    fs.mkdirSync(directoryName, {recursive: true});
}
const levelSymbols: {[key: string]: string} = {
  info: 'ℹ️',
  warn: '⚠️',
  error: '❌',
  debug: '🐛',
};
const customLogFormat = format.printf(({timestamp, level, message, metadata}) => {
    return `[${timestamp} ${levelSymbols[level] || ''}] ${level}: ${message}. ${JSON.stringify(metadata)}`;
});

export const log = createLogger({
    transports: [
        new transports.Console({
            format: format.combine(
                format.colorize(),
                format.printf(({timestamp, level, message, metadata}) => {
                    return `[${timestamp}] ${level}: ${message}. ${JSON.stringify(metadata)}`;
                }),
            )
        }),
        new transports.File({
            dirname: directoryName,
            filename: 'error.log',
            format: format.combine(
                format.timestamp(),
                customLogFormat
            )
        }),
    ],
    format: format.combine(format.metadata(), format.timestamp()),
});

