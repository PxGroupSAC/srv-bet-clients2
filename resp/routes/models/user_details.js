"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const connection_1 = __importDefault(require("../db/connection"));
const User_detail = connection_1.default.define('detalle_usuario', {
    usuario_id: {
        type: sequelize_1.DataTypes.INTEGER
    },
    tipo_moneda: {
        type: sequelize_1.DataTypes.STRING
    },
    nro_telefono: {
        type: sequelize_1.DataTypes.STRING
    },
    fecha_nacimiento: {
        type: sequelize_1.DataTypes.STRING
    },
    nacionalidad: {
        type: sequelize_1.DataTypes.STRING
    },
    pep: {
        type: sequelize_1.DataTypes.INTEGER
    }
});
exports.default = User_detail;
//# sourceMappingURL=user_details.js.map