
import { v4 as uuidv4 } from 'uuid';

/**
 * Generate a unique ticket number based on UUID.
 * @param length Length of the ticket number (default: 10).
 */
export const generateTicketNumber = (length: number = 10): string => {
    const uuid = uuidv4().replace(/-/g, ''); // Remove dashes to make it compact
    return uuid.slice(0, length).toUpperCase(); // Take first `length` characters
};