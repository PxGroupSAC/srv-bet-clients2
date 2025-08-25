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
const processDataUsersDetails = async (userDetails) => {
    try {
        const processedUsers = [];
        for (const userDetail of userDetails) {
            try {
                const processedUser = {
                    ...userDetail.dataValues,
                    nro_telefono: userDetail.nro_telefono ? await decrypt_data_1.decrypt_data(userDetail.nro_telefono) : null,
                    fecha_nacimiento: userDetail.fecha_nacimiento ? await decrypt_data_1.decrypt_data(userDetail.fecha_nacimiento) : null,
                    nacionalidad: userDetail.nacionalidad ? await decrypt_data_1.decrypt_data(userDetail.nacionalidad) : null
                };
                processedUsers.push(processedUser);
            } catch (error) {
                console.error('Error al procesar detalle de usuario:', error);
                // Si hay un error, agregamos el usuario sin los campos desencriptados
                processedUsers.push({
                    ...userDetail.dataValues,
                    nro_telefono: null,
                    fecha_nacimiento: null,
                    nacionalidad: null
                });
            }
        }
        return processedUsers;
    } catch (error) {
        console.error('Error general al procesar detalles de usuario:', error);
        return [];
    }
};
exports.processDataUsersDetails = processDataUsersDetails;
//# sourceMappingURL=processDataUsersDetails.js.map