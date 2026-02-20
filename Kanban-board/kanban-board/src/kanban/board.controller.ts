import { Body, Controller, Get, NotFoundException, Param, Patch, Post } from "@nestjs/common";
import { KanbanService } from "./kanban.service";
import { Types } from "mongoose";


@Controller('kanban')
export class BoardController {
    constructor(private kanbanService: KanbanService) { }


    @Post('card')
    async createCard(@Body() body: { title: string; description?: string }) {
        try {
            const { title, description } = body;
            return this.kanbanService.createCard(title, description);
        } catch (error) {
            console.log(`Failed to create card`, error);
        }
    }



    @Post('column')
    async createColumn(
        @Body() body: { title: string; cards?: string[] },
    ) {
        try {
            const { title, cards } = body;
            const cardObjectIds = (cards || []).map((id) => new Types.ObjectId(id));
            return this.kanbanService.createColumn(title, cardObjectIds);
        } catch (error) {
            console.log(`Failed to column board`, error);

        }
    }



    @Post('board')
    async createBoard(
        @Body() body: any
    ) {
        try {
            const { title, columns = [] } = body;
            console.log('Incoming columns:', columns);

            const columnObjectIds = columns.map((id: string) => new Types.ObjectId(id));
            return this.kanbanService.createBoard(title, columnObjectIds);
        } catch (error) {
            console.log(`Failed to create board`, error);

        }
    }




    @Get('board')
    async getBoard() {
        try {
            return await this.kanbanService.getAll();
        } catch (error) {
            console.log(`Failed to fetch board`, error);
        }
    }

}