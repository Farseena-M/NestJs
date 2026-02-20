import { ConflictException, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Board, BoardDocument } from './model/board.schema';
import { Card, CardDocument } from './model/card.schema';
import { Column, ColumnDocument } from './model/column.schema';

@Injectable()
export class KanbanService {
    constructor(@InjectModel(Board.name) private boardModel: Model<BoardDocument>,
        @InjectModel(Card.name) private cardModel: Model<CardDocument>,
        @InjectModel(Column.name) private columnModel: Model<ColumnDocument>
    ) { }


    async createCard(title: string, description?: string) {
        const newCard = new this.cardModel({ title, description });
        return newCard.save();
    }


    async createColumn(title: string, cardIds: Types.ObjectId[] = []) {
        const newColumn = new this.columnModel({ title, cards: cardIds });
        return await newColumn.save();
    }





    async createBoard(title: string, columns: Types.ObjectId[] = []) {
        const board = new this.boardModel({ title, columns });
        const saved = await board.save();

        return this.boardModel
            .findById(saved._id)
            .populate({
                path: 'columns',
                populate: { path: 'cards' },
            });
    }


    async getAll() {
        return this.boardModel.find().exec();
    }


    async updateBoard(boardId: string, updateData: Partial<Board>, version: number) {
        const board = await this.boardModel.findById(boardId);
        if (!board) throw new Error('Board not found');

        if (board.version !== version) {
            throw new Error('Version conflict');
        }

        board.set(updateData);
        return board.save();
    }




    async moveCard(
        fromColumnId: string,
        toColumnId: string,
        cardId: string,
        toIndex: number
    ) {
        const fromColumn = await this.columnModel.findById(fromColumnId);
        const toColumn = await this.columnModel.findById(toColumnId);
        if (!fromColumn || !toColumn) throw new Error('Column not found');

        fromColumn.cards = fromColumn.cards.filter(
            (id) => id.toString() !== cardId
        );

        const cardObjectId = new Types.ObjectId(cardId);
        toColumn.cards.splice(toIndex, 0, cardObjectId);

        await fromColumn.save();
        await toColumn.save();

        return {
            fromColumnId,
            toColumnId,
            cardId,
            toIndex,
        };
    }

}
