"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const connection_1 = __importDefault(require("../db/connection"));
const Registers = connection_1.default.define('registro', {
    usuario_id: {
        type: sequelize_1.DataTypes.INTEGER
    },
    nro_documento: {
        type: sequelize_1.DataTypes.STRING
    },
    cod_promocion: {
        type: sequelize_1.DataTypes.STRING
    },
    cod_afiliado: {
        type: sequelize_1.DataTypes.STRING
    },
    sospechoso: {
        type: sequelize_1.DataTypes.INTEGER
    }
});
exports.default = Registers;
//# sourceMappingURL=registers.js.map