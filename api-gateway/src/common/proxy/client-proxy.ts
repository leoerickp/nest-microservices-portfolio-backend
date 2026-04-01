import { Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { ClientProxy, ClientProxyFactory, Transport } from "@nestjs/microservices";
import { RabbitMQ } from "../constants/rabbitMQ.enum";

@Injectable()
export class ClientProxyPortfolio {
    constructor(
        private readonly config: ConfigService
    ) { }
    clientProxyUsers(): ClientProxy {
        return ClientProxyFactory.create({
            transport: Transport.RMQ,
            options: {
                urls: this.config.get('AMQP_URL'),
                queue: RabbitMQ.UserQueue,
                queueOptions: {
                    durable: false
                },
            }
        })
    }
    clientProxyRoles(): ClientProxy {
        return ClientProxyFactory.create({
            transport: Transport.RMQ,
            options: {
                urls: this.config.get('AMQP_URL'),
                queue: RabbitMQ.RoleQueue,
                queueOptions: {
                    durable: false
                },
            }
        })
    }
}