"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const connection_1 = __importDefault(require("../db/connection"));
const Biometric = connection_1.default.define('biometrico', {
    usuario_id: {
        type: sequelize_1.DataTypes.INTEGER
    },
    foto_rostro: {
        type: sequelize_1.DataTypes.STRING
    },
    plantilla_huella: {
        type: sequelize_1.DataTypes.BLOB
    },
    edad: {
        type: sequelize_1.DataTypes.STRING
    },
    genero: {
        type: sequelize_1.DataTypes.STRING
    },
    etnia: {
        type: sequelize_1.DataTypes.STRING
    },
    validados: {
        type: sequelize_1.DataTypes.STRING
    }
});
exports.default = Biometric;
//# sourceMappingURL=biometrics.js.map