"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const connection_1 = __importDefault(require("../db/connection"));
const User_Address = connection_1.default.define('direccion_usuario', {
    detalle_usuario_id: {
        type: sequelize_1.DataTypes.INTEGER
    },
    direccion: {
        type: sequelize_1.DataTypes.STRING
    },
    distrito: {
        type: sequelize_1.DataTypes.STRING
    },
    provincia: {
        type: sequelize_1.DataTypes.STRING
    },
    departamento: {
        type: sequelize_1.DataTypes.STRING
    }
});
exports.default = User_Address;
//# sourceMappingURL=user_address.js.map