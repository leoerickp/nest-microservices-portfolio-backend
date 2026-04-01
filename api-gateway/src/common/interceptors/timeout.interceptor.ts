import { CallHandler, ExecutionContext, NestInterceptor } from "@nestjs/common/interfaces";
import { Injectable } from '@nestjs/common';
import { Observable, timeout } from "rxjs";

@Injectable()
export class TimeOutInterceptor implements NestInterceptor {
    intercept(context: ExecutionContext, next: CallHandler<any>): Observable<any> | Promise<Observable<any>> {
        return next.handle().pipe(timeout(120000));
    }
}