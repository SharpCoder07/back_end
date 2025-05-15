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

export const generateSku = async (productName:string): Promise<string> => {
 const cleanedName = productName.trim().replace(/\s+/g, '-').toUpperCase();

  const uniquePart = uuidv4().slice(0, 6).toUpperCase(); // shorter to fit length
  const maxNameLength = 30 - uniquePart.length - 1; // minus dash

  const shortName = cleanedName.slice(0, maxNameLength);
  return `${shortName}-${uniquePart}`;
};