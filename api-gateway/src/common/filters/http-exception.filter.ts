import { Catch } from "@nestjs/common/decorators";
import { HttpStatus } from "@nestjs/common/enums";
import { HttpException } from "@nestjs/common/exceptions";
import { ArgumentsHost, ExceptionFilter } from "@nestjs/common/interfaces";
import { Logger } from "@nestjs/common/services";

@Catch()
export class AllExceptionFilter implements ExceptionFilter {
    private readonly logger = new Logger(AllExceptionFilter.name);
    catch(exception: any, host: ArgumentsHost) {
        const ctx = host.switchToHttp();
        const res = ctx.getResponse();
        const req = ctx.getRequest();

        const status = exception instanceof HttpException ? exception.getStatus() :
            HttpStatus.INTERNAL_SERVER_ERROR;

        const msg = exception instanceof HttpException ? exception.getResponse() : exception;
        this.logger.error(`Status ${status} Error: ${JSON.stringify(msg)}`);
        res.status(status).json({
            timestamps: new Date().toISOString(),
            path: req.url,
            error: msg
        })
    }

}