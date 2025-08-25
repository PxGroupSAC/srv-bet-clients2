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
exports.generate_token = void 0;
const axios_1 = __importDefault(require("axios"));
const generate_token = () => __awaiter(void 0, void 0, void 0, function* () {
    const tokenUrl = process.env.TOKEN_URL || "";
    const username_token = process.env.USERNAME_TOKEN;
    const password_token = process.env.PASS_TOKEN;
    const clientCredentials = `${username_token}:${password_token}`; // Reemplaza con tus credenciales
    // Codifica las credenciales en formato Basic Auth
    const base64Credentials = Buffer.from(clientCredentials).toString('base64');
    // Datos que deseas enviar en formato x-www-form-urlencoded
    const formData = new URLSearchParams();
    formData.append('grant_type', 'client_credentials');
    formData.append('scope', 'apiauthdentifier/json.read');
    // Configuración de la solicitud
    const headers = {
        'Content-Type': 'application/x-www-form-urlencoded',
        Authorization: `Basic ${base64Credentials}`
    };
    try {
        const response = yield axios_1.default.post(tokenUrl, formData.toString(), {
            headers
        });
        const objTokenResponse = response.data;
        return objTokenResponse;
    }
    catch (error) {
        console.error('Error generating token:', error);
        throw error;
    }
});
exports.generate_token = generate_token;
//# sourceMappingURL=generate_token.js.map