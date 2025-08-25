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
Object.defineProperty(exports, "__esModule", { value: true });
exports.processDataUsers = void 0;
const localDecrypt_1 = require("./localDecrypt");
const processDataUsers = (userDataArray) => __awaiter(void 0, void 0, void 0, function* () {
    const usersDataNew = [];
    yield Promise.all(userDataArray.map((user) => __awaiter(void 0, void 0, void 0, function* () {
        try {
            //PRODUCTION
            // const nameDecrypted = await decrypt_data(user.nombre);
            // const emailDecrypted = await decrypt_data(user.email);
            const nameDecrypted = yield (0, localDecrypt_1.localDecrypt)(user.nombre);
            const emailDecrypted = yield (0, localDecrypt_1.localDecrypt)(user.email);
            const userDataNew = {
                id: user.id,
                empresa_id: user.empresa_id,
                email: emailDecrypted,
                nombre: nameDecrypted,
                nro_documento: user.nro_documento,
                tipo_documento: user.tipo_documento,
                createdAt: user.createdAt,
                updatedAt: user.updatedAt
            };
            usersDataNew.push(userDataNew);
        }
        catch (error) {
            return [];
        }
    })));
    return usersDataNew;
});
exports.processDataUsers = processDataUsers;
//# sourceMappingURL=processDataUsers%20copy.js.map