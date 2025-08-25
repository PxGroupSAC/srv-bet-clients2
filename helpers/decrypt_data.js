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
exports.decrypt_data = void 0;
const aws_sdk_1 = __importDefault(require("aws-sdk"));
// Configura el cliente Lambda
const lambda = new aws_sdk_1.default.Lambda({
    region: 'us-east-1' // Cambia esto a tu región de AWS
});
const decrypt_data = (dataToDecrypt) => __awaiter(void 0, void 0, void 0, function* () {
    const params = {
        FunctionName: 'decrypt',
        InvocationType: 'RequestResponse',
        Payload: JSON.stringify({ data_to_decrypt: dataToDecrypt })
    };

    try {
        const response = yield lambda.invoke(params).promise();
        
        if (!response.Payload) {
            throw new Error('No se recibió payload de la función Lambda');
        }

        const payload = JSON.parse(response.Payload);
        
        // Verificar si hay un error en la respuesta
        if (payload.statusCode === 500) {
            // El body ya viene como string, no necesitamos parsearlo de nuevo
            throw new Error('Error al desencriptar datos');
        }

        // Si hay un error en la Lambda
        if (payload.errorMessage) {
            throw new Error(`Error en Lambda: ${payload.errorMessage}`);
        }

        // Si la respuesta es exitosa con el formato antiguo
        if (payload.statusCode === 200 && payload.body) {
            const body = typeof payload.body === 'string' ? JSON.parse(payload.body) : payload.body;
            if (body.decryptedData) {
                return body.decryptedData;
            }
        }

        // Si la respuesta es exitosa con el formato nuevo
        if (payload.decryptedData !== undefined) {
            return payload.decryptedData;
        }

        // Si llegamos aquí, algo salió mal
        console.error('Respuesta inesperada de Lambda:', payload);
        throw new Error('Formato de respuesta inesperado de la función Lambda');
    }
    catch (error) {
        console.error('Error en decrypt_data:', {
            error: error,
            message: error.message,
            stack: error.stack,
            params: params
        });
        throw error;
    }
});
exports.decrypt_data = decrypt_data;
//# sourceMappingURL=decrypt_data.js.map