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
exports.localDecrypt = void 0;
const crypto_1 = require("crypto");
const dotenv_1 = __importDefault(require("dotenv"));
const localDecrypt = (data_to_decrypt) => __awaiter(void 0, void 0, void 0, function* () {
    const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));
    dotenv_1.default.config();
    const SecretKey = process.env.SECRET_KEY || "token-not-found";
    function splitString(str) {
        const first32 = str.substring(0, 32);
        const last32 = str.substring(str.length - 32);
        const middle = str.substring(32, str.length - 32);
        return { first32, last32, middle };
    }
    const { first32, middle, last32 } = splitString(data_to_decrypt);
    const bob_iv = first32;
    const bob_encrypted = middle;
    const bob_auth_tag = last32;
    try {
        const decipher = (0, crypto_1.createDecipheriv)('aes-256-gcm', Buffer.from(SecretKey, 'hex'), Buffer.from(bob_iv, 'hex'));
        decipher.setAuthTag(Buffer.from(bob_auth_tag, 'hex'));
        let decrypted = decipher.update(bob_encrypted, 'hex', 'utf8');
        decrypted += decipher.final('utf8');
        yield delay(600);
        const decryptedData = {
            "statusCode": 200,
            "body": "{\"decryptedData\":\"YEIMI YEFERSON  SICCHA SEGURA \"}"
        };
        const nameJson = JSON.stringify(decryptedData);
        console.log("JSON", nameJson);
        const formatBody = JSON.parse(nameJson);
        console.log(formatBody);
        const decryptedDataToObject = JSON.parse(formatBody.body);
        const resultDecryptedData = decryptedDataToObject.decryptedData;
        return resultDecryptedData;
        // return decrypted;
    }
    catch (error) {
        console.log(error);
    }
});
exports.localDecrypt = localDecrypt;
//# sourceMappingURL=localDecrypt.js.map