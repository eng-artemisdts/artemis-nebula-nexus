import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  OnGatewayConnection,
  OnGatewayDisconnect,
  MessageBody,
  ConnectedSocket,
} from '@nestjs/websockets';
import { Server } from 'socket.io';

/**
 * Gateway WebSocket - escuta no mesmo servidor HTTP (porta 3000).
 * O frontend conecta em: ws://SEU_ALB_DNS ou wss://SEU_ALB_DNS
 */
@WebSocketGateway({
  cors: { origin: '*' },
  path: '/ws', // opcional: client conecta em wss://host/ws
})
export class EventsGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  handleConnection(client: any) {
    console.log(`Cliente conectado: ${client.id}`);
  }

  handleDisconnect(client: any) {
    console.log(`Cliente desconectado: ${client.id}`);
  }

  @SubscribeMessage('ping')
  handlePing(@MessageBody() _data: unknown, @ConnectedSocket() client: any) {
    return { event: 'pong', data: { timestamp: Date.now() } };
  }

  @SubscribeMessage('message')
  handleMessage(
    @MessageBody() payload: { text: string },
    @ConnectedSocket() client: any,
  ) {
    return {
      event: 'message',
      data: { echo: payload?.text || '', from: client.id },
    };
  }

  /**
   * Recebe atualização de status do dashboard (frontend Nebula) e
   * transmite para todos os clientes conectados para exibir no feed em tempo real.
   */
  @SubscribeMessage('status_update')
  handleStatusUpdate(
    @MessageBody()
    payload: {
      leadId: string;
      leadName: string;
      oldStatus: string;
      newStatus: string;
      newStatusLabel?: string;
      organizationId?: string;
    },
    @ConnectedSocket() client: any,
  ) {
    const data = {
      ...payload,
      timestamp: new Date().toISOString(),
      source: client.id,
    };
    this.server.emit('status_update', data);
    return { event: 'status_update', data };
  }
}
