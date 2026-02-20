import { ConnectedSocket, MessageBody, SubscribeMessage, WebSocketGateway, WebSocketServer } from '@nestjs/websockets';
import { KanbanService } from './kanban.service';
import { Server, Socket } from 'socket.io'

@WebSocketGateway()
export class KanbanGateway {
  constructor(private readonly kanbanService: KanbanService) { }

  @WebSocketServer()
  server: Server

  handleConnection(client: Socket) {
    console.log('Client connected:', client.id);
  }

  handleDisconnect(client: Socket) {
    console.log(`Client disconnected: ${client.id}`);
  }



  // @SubscribeMessage('updateBoard')

  // onNewMessage(@MessageBody() body: any) {
  //   console.log(body);
  //   this.server.emit('onMessage', {
  //     msg: 'New Message',
  //     content: body
  //   })
  // }

  @SubscribeMessage('joinBoard')
  handleJoin(
    @ConnectedSocket() client: Socket,
    @MessageBody() payload: { boardId: string },
  ) {
    const { boardId } = payload;
    console.log(`✅ Client ${client.id} joined board room: ${boardId}`);
    client.join(boardId);
  }



  @SubscribeMessage('updateBoard')
  async handleUpdate(@MessageBody() payload: any) {
    const { boardId, title, version } = payload;

    try {
      const updatedBoard = await this.kanbanService.updateBoard(boardId, { title }, version);
      this.server.to(boardId).emit('boardUpdated', updatedBoard);
    } catch (err) {
      this.server.to(boardId).emit('error', { message: err.message });
    }
  }



  @SubscribeMessage('moveCard')
  async handleMoveCard(@MessageBody() payload: {
    boardId: string;
    fromColumnId: string;
    toColumnId: string;
    cardId: string;
    toIndex?: number;
  }) {
    const { boardId, fromColumnId, toColumnId, cardId, toIndex = 0 } = payload;

    try {
      const updatedColumns = await this.kanbanService.moveCard(
        fromColumnId,
        toColumnId,
        cardId,
        toIndex
      );

      this.server.to(boardId).emit('cardMoved', updatedColumns);
    } catch (err) {
      this.server.to(boardId).emit('error', { message: err.message });
    }
  }

}
