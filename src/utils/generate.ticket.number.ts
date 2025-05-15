import { v4 as uuidv4 } from 'uuid';

export const generateTicketNumber = (length: number = 10) => {
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let ticketNumber = '';
    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * characters.length);
        ticketNumber += characters[randomIndex];
    }
    return ticketNumber.toUpperCase();
}

export const generateSku = async (): Promise<string> => {
  return `SKU-${uuidv4().slice(0, 8).toUpperCase()}`;
};