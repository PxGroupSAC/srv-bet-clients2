"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const connection_1 = __importDefault(require("../db/connection"));
const UserBanned = connection_1.default.define('usuarios_baneado', {
    empresa_id: {
        type: sequelize_1.DataTypes.INTEGER
    },
    nombre: {
        type: sequelize_1.DataTypes.STRING
    },
    tipo_documento: {
        type: sequelize_1.DataTypes.STRING
    },
    nro_documento: {
        type: sequelize_1.DataTypes.STRING
    }
});
exports.default = UserBanned;
//# sourceMappingURL=user_banned.js.map