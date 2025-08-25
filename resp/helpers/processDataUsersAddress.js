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
exports.processDataUsersAddress = void 0;
const decrypt_data_1 = require("./decrypt_data");
const processDataUsersAddress = (userAddressDataArray) => __awaiter(void 0, void 0, void 0, function* () {
    const usersDataNew = [];
    yield Promise.all(userAddressDataArray.map((user_address) => __awaiter(void 0, void 0, void 0, function* () {
        try {
            const addressDecrypted = yield (0, decrypt_data_1.decrypt_data)(user_address.direccion);
            const districtDecrypted = yield (0, decrypt_data_1.decrypt_data)(user_address.distrito);
            const provinceDecrypted = yield (0, decrypt_data_1.decrypt_data)(user_address.provincia);
            const departmentDecrypted = yield (0, decrypt_data_1.decrypt_data)(user_address.departamento);
            const userDataNew = {
                id: user_address.id,
                detalle_usuario_id: user_address.detalle_usuario_id,
                direccion: addressDecrypted,
                distrito: districtDecrypted,
                provincia: provinceDecrypted,
                departamento: departmentDecrypted,
                createdAt: user_address.createdAt,
                updatedAt: user_address.updatedAt
            };
            usersDataNew.push(userDataNew);
        }
        catch (error) {
            return [];
        }
    })));
    return usersDataNew;
});
exports.processDataUsersAddress = processDataUsersAddress;
//# sourceMappingURL=processDataUsersAddress.js.map