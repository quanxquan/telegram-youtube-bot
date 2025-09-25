export interface MessageContext {
  chatId: number;
  userId: number;
  text: string;
  firstName?: string;
  lastName?: string;
}