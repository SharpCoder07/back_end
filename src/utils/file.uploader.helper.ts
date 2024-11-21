import multer from 'multer';
import path from 'path';
import fs from 'fs';

const configureMulter = (folderName: string, maxSize: number, allowedTypes: string[]) => {
    const storage = multer.diskStorage({
        destination: function (req, file, cb) {
            const uploadPath = path.join(__dirname, '..', 'public', 'uploads/', folderName);

            if (!fs.existsSync(uploadPath)) {
                fs.mkdirSync(uploadPath, { recursive: true });
            }

            cb(null, uploadPath);
        },
        filename: function (req, file, cb) {
            cb(null, Date.now() + path.extname(file.originalname));
        }
    });

    const fileFilter = (req: any, file: any, cb: any) => {
        const mimeType = file.mimetype;
        if (allowedTypes.includes(mimeType)) {
            cb(null, true);
        } else {
            cb(new Error(`Invalid file type. Allowed types are: ${allowedTypes.join(', ')}`));
        }
    };

    const upload = multer({
        storage: storage,
        fileFilter: fileFilter,
        limits: {
            fileSize: maxSize
        }
    });

    return upload;
};

export default configureMulter;
