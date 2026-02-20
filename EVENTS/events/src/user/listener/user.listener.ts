import { Injectable, Logger } from "@nestjs/common";
import { OnEvent } from "@nestjs/event-emitter";


@Injectable()
export class UserListener {

    private readonly logger = new Logger(UserListener.name)

    @OnEvent('user.signed_up')
    handleUserCreatedEvent(user: any) {
        this.logger.log(`Added ${user.name} to newsletter`);
        this.logger.log(`Audit log updated`);
        this.logger.log(`Marketing team notified: ${user.name} signed up`);
    }
}