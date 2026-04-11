//this is    winston logger configuration file
//1. import winston components 
//2. createLogger - Main function to create a new logger instance.
// (Using createLogger() with a configuration object that includes level, format, and transports.)
//3.

import { createLogger, format, transports } from 'winston';

const logger = createLogger({
    format:
        format.combine(
            format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
            format.printf(({ timestamp, service, level, message }) => `${timestamp}: ${service} : [${level.toUpperCase()}]: ${message}`)

        ),
    transports: 
    [
        // new transports.Console(),  //log messages in console 
        new transports.File({ filename: 'logs/error.log', level: 'error' }), //log only errors
        new transports.File({ filename: 'logs/warning.log', level: 'warning' }),
        new transports.File({ filename: 'logs/info.log', level: 'info' })   // Logs info and above (warn, info)
    ],
    defaultMeta: {
        service: "VDB-Badge Photo",
    },
});

export default logger;