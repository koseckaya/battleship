import { WebSocket as WS } from 'ws';

export enum CommandType {
  REG = 'reg',
  UPDATE_WINNERS = 'update_winners',
  CREATE_ROOM = 'create_room',
  ADD_USER_TO_ROOM = 'add_user_to_room',
  CREATE_GAME = 'create_game',
  UPDATE_ROOM = 'update_room',
  ADD_SHIPS = 'add_ships',
  START_GAME = 'start_game',
  ATTACK = 'attack',
  RANDOM_ATTACK = 'randomAttack',
  TURN = 'turn',
  FINISH = 'finish',
}

export interface CustomWebSocket extends WS {
  userId?: string;
}
export interface ErrorMsg {
  error: boolean;
  errorText: string;
}

export type ShipType = 'small' | 'medium' | 'large' | 'huge';
export type AttackStatus = 'miss' | 'killed' | 'shot';

export interface Position {
  x: number;
  y: number;
}

export interface Ship {
  position: Position;
  direction: boolean;
  length: number;
  type: ShipType;
}

export interface BaseCommand {
  type: CommandType;
  id: number;
  data: string;
}

export interface CreateRoomRequest extends BaseCommand {
  type: CommandType.CREATE_ROOM;
  data: string;
}

export interface RegResponse extends BaseCommand {
  type: CommandType.REG;
}

export interface User {
  name: string;
  hash: string;
  index: string;
  wins: number;
  isLoggedIn: boolean;
}
