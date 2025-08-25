"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.encrypt_data = void 0;
const dotenv_1 = __importDefault(require("dotenv"));
const crypto_1 = __importDefault(require("crypto"));
dotenv_1.default.config();
const encrypt_data = (data) => {
    const secret_key_value = process.env.SECRET_KEY || "";
    try {
        const IV = crypto_1.default.randomBytes(16);
        const cipher = crypto_1.default.createCipheriv('aes-256-gcm', Buffer.from(secret_key_value, 'hex'), IV);
        let encrypted = cipher.update(data, 'utf8', 'hex');
        encrypted += cipher.final('hex');
        const auth_tag = cipher.getAuthTag().toString('hex');
        const payload = IV.toString('hex') + encrypted + auth_tag;
        return payload;
    }
    catch (error) {
        console.log("CRYPT ERROR:", error);
    }
};
exports.encrypt_data = encrypt_data;
//# sourceMappingURL=encrypt_data.js.map