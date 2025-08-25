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
exports.read_S3_Img = void 0;
const s3_request_presigner_1 = require("@aws-sdk/s3-request-presigner");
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
const read_S3_Img = (name_bucket, name_img, expiresIn = 3600) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const command = new client_s3_1.GetObjectCommand({
            Bucket: name_bucket,
            Key: name_img
        });
        const url = yield (0, s3_request_presigner_1.getSignedUrl)(s3Client, command, { expiresIn });
        return url;
    }
    catch (error) {
        console.log(error);
        return null;
    }
});
exports.read_S3_Img = read_S3_Img;
const get_S3_Base64 = (name_bucket, name_img) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const command = new client_s3_1.GetObjectCommand({
            Bucket: name_bucket,
            Key: name_img
        });
        const response = yield s3Client.send(command);
        const chunks = [];
        const stream = response.Body;
        return new Promise((resolve, reject) => {
            stream.on('data', (chunk) => chunks.push(chunk));
            stream.on('end', () => {
                const buffer = Buffer.concat(chunks);
                const base64 = buffer.toString('base64');
                resolve(base64);
            });
            stream.on('error', (error) => reject(error));
        });
    }
    catch (error) {
        console.log(error);
        return null;
    }
});
exports.get_S3_Base64 = get_S3_Base64;
//# sourceMappingURL=read_s3_img.js.map