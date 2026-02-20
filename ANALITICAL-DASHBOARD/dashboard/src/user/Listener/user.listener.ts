import { Injectable } from "@nestjs/common";
import { OnEvent } from "@nestjs/event-emitter";

@Injectable()
export class UserListener {
    @OnEvent('user.created')
    handleUserCreatedEvent(payload: any) {
        console.log(`User Created: ${payload.name}`);
    }
}