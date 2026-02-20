import { BadRequestException } from '@nestjs/common';
import { diskStorage } from 'multer';
import { extname } from 'path';


// const limitsByField = {
//     image: { maxSize: 100 * 1024, isValid: (type: string) => type.startsWith('image/'), label: 'image files' },
//     document: {
//         maxSize: 1 * 1024 * 1024,
//         isValid: (type: string) =>
//             ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'].includes(type),
//         label: 'document files',
//     },
// };


export const multerOptions = {
    storage: diskStorage({
        destination: './src/product/uploads',
        filename: (req, file, callback) => {
            const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
            const ext = extname(file.originalname);
            callback(null, `${file.fieldname}-${uniqueSuffix}${ext}`);
        },
    }),
    fileFilter: (req, file, cb) => {
        const isImage = file.mimetype.startsWith('image/');
        const isDocument = [
            'application/pdf',
            'application/msword',
            'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        ].includes(file.mimetype);

        if (file.fieldname === 'image' && !isImage) {
            return cb(new BadRequestException('Only image files are allowed in "image" field'), false);
        }

        if (file.fieldname === 'document' && !isDocument) {
            return cb(new BadRequestException('Only document files are allowed in "document" field'), false);
        }

        cb(null, true);
    },
    // limits: {
    //     fileSize: Math.max(limitsByField.image.maxSize, limitsByField.document.maxSize),
    // },
};
