import multer from 'multer';
import path from 'path';
import fs from 'fs';

// Define the file upload configuration
const configureMulter = (folderName: string, maxSize: number, allowedTypes: string[]) => {
    const storage = multer.diskStorage({
        destination: function (req, file, cb) {
            // Create a dynamic path based on the folderName
            const uploadPath = path.join(__dirname, '..', 'public', 'uploads/', folderName);

            // Ensure directory exists
            if (!fs.existsSync(uploadPath)) {
                fs.mkdirSync(uploadPath, { recursive: true });
            }

            cb(null, uploadPath); // Set the upload directory
        },
        filename: function (req, file, cb) {
            cb(null, Date.now() + path.extname(file.originalname)); // Add timestamp to file name
        }
    });

    const fileFilter = (req: any, file: any, cb: any) => {
        // Check file type
        const mimeType = file.mimetype;
        if (allowedTypes.includes(mimeType)) {
            cb(null, true);
        } else {
            cb(new Error(`Invalid file type. Allowed types are: ${allowedTypes.join(', ')}`));
        }
    };

    // Configure multer
    const upload = multer({
        storage: storage,
        fileFilter: fileFilter,
        limits: {
            fileSize: maxSize // Max file size in bytes
        }
    });

    return upload;
};

export default configureMulter;
