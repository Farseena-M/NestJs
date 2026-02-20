import { Module } from '@nestjs/common';
import { KanbanService } from './kanban.service';
import { KanbanGateway } from './kanban.gateway';
import { MongooseModule } from '@nestjs/mongoose';
import { Board, BoardSchema } from './model/board.schema';
import { BoardController } from './board.controller';
import { Column, ColumnSchema } from './model/column.schema';
import { Card, CardSchema } from './model/card.schema';

@Module({
  imports: [MongooseModule.forFeature([{ name: Board.name, schema: BoardSchema },
  { name: Column.name, schema: ColumnSchema },
  { name: Card.name, schema: CardSchema }])],
  controllers: [BoardController],
  providers: [KanbanGateway, KanbanService],
})
export class KanbanModule { }
