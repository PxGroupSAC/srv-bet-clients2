"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const connection_1 = __importDefault(require("../db/connection"));
const Errors = connection_1.default.define('errore', {
    empresa_id: {
        type: sequelize_1.DataTypes.INTEGER
    },
    cod_error: {
        type: sequelize_1.DataTypes.STRING
    },
    mensaje_error: {
        type: sequelize_1.DataTypes.STRING
    },
    document_id: {
        type: sequelize_1.DataTypes.STRING
    },
    imagen_repetida: {
        type: sequelize_1.DataTypes.INTEGER
    }
});
exports.default = Errors;
//# sourceMappingURL=errors.js.map