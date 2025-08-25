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
        console.log('Invocando Lambda con datos:', dataToDecrypt);
        const response = yield lambda.invoke(params).promise();
        console.log('Respuesta de Lambda:', JSON.stringify(response, null, 2));
        
        // Verifica si el payload es una cadena antes de intentar analizarlo
        if (response.Payload && typeof response.Payload === 'string') {
            let decryptedData;
            try {
                decryptedData = JSON.parse(response.Payload);
                console.log('Payload parseado:', JSON.stringify(decryptedData, null, 2));
            } catch (parseError) {
                console.error('Error al parsear el payload:', parseError);
                throw new Error('Error al parsear la respuesta de Lambda');
            }
            
            if (decryptedData.errorMessage) {
                throw new Error(`Error en Lambda: ${decryptedData.errorMessage}`);
            }
            
            if (!decryptedData.body) {
                throw new Error('La respuesta de Lambda no contiene el campo body');
            }
            
            let resultValue;
            try {
                resultValue = JSON.parse(decryptedData.body);
                console.log('Body parseado:', JSON.stringify(resultValue, null, 2));
            } catch (bodyParseError) {
                console.error('Error al parsear el body:', bodyParseError);
                throw new Error('Error al parsear el body de la respuesta');
            }
            
            if (!resultValue.decryptedData) {
                throw new Error('La respuesta no contiene el campo decryptedData');
            }
            
            return resultValue.decryptedData;
        }
        else {
            throw new Error('Invalid payload received from Lambda function');
        }
    }
    catch (error) {
        console.error('Error completo al invocar Lambda:', {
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