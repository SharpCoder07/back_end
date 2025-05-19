import { v4 as uuidv4 } from 'uuid';


export const generateSku = async (productName:string): Promise<string> => {
 const cleanedName = productName.trim().replace(/\s+/g, '-').toUpperCase();

  const uniquePart = uuidv4().slice(0, 6).toUpperCase(); // shorter to fit length
  const maxNameLength = 30 - uniquePart.length - 1; // minus dash

  const shortName = cleanedName.slice(0, maxNameLength);
  return `${shortName}-${uniquePart}`;
};