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
exports.processDataUsersDetails = void 0;
const decrypt_data_1 = require("./decrypt_data");
const processDataUsersDetails = (userDetailDataArray) => __awaiter(void 0, void 0, void 0, function* () {
    const usersDataNew = [];
    yield Promise.all(userDetailDataArray.map((user_detail) => __awaiter(void 0, void 0, void 0, function* () {
        try {
            // decrypt_data
            const nroPhone = yield (0, decrypt_data_1.decrypt_data)(user_detail.nro_telefono);
            const birthdate = yield (0, decrypt_data_1.decrypt_data)(user_detail.fecha_nacimiento);
            const nacionality = yield (0, decrypt_data_1.decrypt_data)(user_detail.nacionalidad);
            const userDataNew = {
                id: user_detail.id,
                usuario_id: user_detail.usuario_id,
                tipo_moneda: user_detail.tipo_moneda,
                nro_telefono: nroPhone,
                fecha_nacimiento: birthdate,
                nacionalidad: nacionality,
                pep: user_detail.pep,
                createdAt: user_detail.createdAt,
                updatedAt: user_detail.updatedAt
            };
            usersDataNew.push(userDataNew);
        }
        catch (error) {
            return [];
        }
    })));
    return usersDataNew;
});
exports.processDataUsersDetails = processDataUsersDetails;
//# sourceMappingURL=processDataUsersDetails.js.map