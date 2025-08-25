"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.uploadBase64ToS3 = void 0;
const client_s3_1 = require("@aws-sdk/client-s3");
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const s3Client = new client_s3_1.S3Client({
    region: process.env.REGION_USER_AWS || '',
    credentials: {
        accessKeyId: process.env.ACCESS_KEY_USER_AWS || '',
        secretAccessKey: process.env.SECRET_KEY_USER_AWS || '',
    },
});
const uploadBase64ToS3 = (base64String, bucketName, key) => __awaiter(void 0, void 0, void 0, function* () {
    // Decodificar la cadena base64
    const buffer = Buffer.from(base64String, 'base64');
    // Configurar los parámetros de la subida
    const params = {
        Bucket: bucketName,
        Key: key,
        Body: buffer,
        ContentEncoding: 'base64', // Necesario para S3
        ContentType: 'image/png', // Tipo de contenido
    };
    // Subir el archivo a S3
    try {
        const data = yield s3Client.send(new client_s3_1.PutObjectCommand(params));
        console.log("Imagen subida exitosamente");
    }
    catch (err) {
        console.error("Error al subir la imagen:", err);
    }
});
exports.uploadBase64ToS3 = uploadBase64ToS3;
//# sourceMappingURL=upload_file.js.map