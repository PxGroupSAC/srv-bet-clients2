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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.putUserAddress = exports.postUserAddress = exports.getUserAddressByDetailsID = exports.getUserAddress = exports.getUserAddressByDate = exports.getUserAddressByMonth = exports.getUsersAddress = void 0;
const sequelize_1 = require("sequelize");
const user_address_1 = __importDefault(require("../models/user_address"));
const encrypt_data_1 = require("../helpers/encrypt_data");
const processDataUsersAddress_1 = require("../helpers/processDataUsersAddress");
const getUsersAddress = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { number_limit } = req.body;
    const page = parseInt(req.query.page, 10) || 1;
    const limit = number_limit;
    const offset = (page - 1) * limit;
    try {
        const users_address_encrypted = yield user_address_1.default.findAll({
            limit: limit,
            offset: offset
        });
        console.log(users_address_encrypted);
        const users_address = yield (0, processDataUsersAddress_1.processDataUsersAddress)(users_address_encrypted);
        const total = yield user_address_1.default.count();
        res.json({ total, users_address, page, pages: Math.ceil(total / limit) });
    }
    catch (error) {
        res.status(500).json({ error: 'Algo salió mal al obtener los datos de usuarios' });
    }
});
exports.getUsersAddress = getUsersAddress;
const getUserAddressByMonth = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { month } = req.params;
    try {
        const user_address_encrypted = yield user_address_1.default.findAll({
            where: (0, sequelize_1.where)((0, sequelize_1.fn)('MONTH', (0, sequelize_1.col)('createdAt')), month)
        });
        const user_address = yield (0, processDataUsersAddress_1.processDataUsersAddress)(user_address_encrypted);
        if (user_address.length > 0) {
            res.json(user_address);
        }
        else {
            res.status(404).json({
                msg: `No elements found for the month ${month}`
            });
        }
    }
    catch (error) {
        console.error(error);
        res.status(500).json({
            msg: 'An error occurred while retrieving the records',
            error
        });
    }
});
exports.getUserAddressByMonth = getUserAddressByMonth;
const getUserAddressByDate = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { date } = req.params; // La fecha debe venir en formato "YYYY-MM-DD"
    try {
        const user_address_encrypted = yield user_address_1.default.findAll({
            where: {
                createdAt: {
                    [sequelize_1.Op.startsWith]: date
                }
            }
        });
        const user_address = yield (0, processDataUsersAddress_1.processDataUsersAddress)(user_address_encrypted);
        if (user_address.length > 0) {
            res.json(user_address);
        }
        else {
            res.status(404).json({
                msg: `No elements found for the date ${date}`
            });
        }
    }
    catch (error) {
        console.error(error);
        res.status(500).json({
            msg: 'An error occurred while retrieving the records',
            error
        });
    }
});
exports.getUserAddressByDate = getUserAddressByDate;
const getUserAddress = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    const user_address = yield user_address_1.default.findByPk(id);
    if (user_address) {
        res.json(user_address);
    }
    else {
        res.status(404).json({
            msg: `The user address with id ${id} not found`
        });
    }
});
exports.getUserAddress = getUserAddress;
const getUserAddressByDetailsID = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { user_details_id } = req.params;
    try {
        // Busca las direcciones con el detalle_usuario_id especificado
        const addresses = yield user_address_1.default.findAll({
            where: {
                detalle_usuario_id: user_details_id
            }
        });
        if (addresses.length === 0) {
            return res.status(404).json({
                message: 'No se encontraron direcciones para el usuario especificado.'
            });
        }
        const user_address = yield (0, processDataUsersAddress_1.processDataUsersAddress)(addresses);
        return res.status(200).json(user_address);
    }
    catch (error) {
        console.error('Error al obtener direcciones:', error);
        return res.status(500).json({
            message: 'Error en el servidor al obtener direcciones del usuario.'
        });
    }
});
exports.getUserAddressByDetailsID = getUserAddressByDetailsID;
const postUserAddress = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { body } = req;
    try {
        const address_encrypted = (0, encrypt_data_1.encrypt_data)(body.direccion);
        const distric_encrypted = (0, encrypt_data_1.encrypt_data)(body.distrito);
        const province_encrypted = (0, encrypt_data_1.encrypt_data)(body.provincia);
        const department_encrypted = (0, encrypt_data_1.encrypt_data)(body.departamento);
        const bodyToJson = {
            detalle_usuario_id: body.detalle_usuario_id,
            direccion: address_encrypted,
            distrito: distric_encrypted,
            provincia: province_encrypted,
            departamento: department_encrypted
        };
        const user_address = user_address_1.default.build(bodyToJson);
        yield user_address.save();
        const response = {
            id: user_address.dataValues.id,
            status: "success"
        };
        res.json(response);
    }
    catch (error) {
        console.log(error);
        res.status(500).json({
            msg: 'Server error'
        });
    }
});
exports.postUserAddress = postUserAddress;
const putUserAddress = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { body } = req;
    const { id } = req.params;
    try {
        const user_details = yield user_address_1.default.findByPk(id);
        if (!user_details) {
            return res.status(404).json({
                msg: "The user address with id " + id + " don't exist."
            });
        }
        yield user_details.update(body);
        res.json(user_details);
    }
    catch (error) {
        console.log(error);
        res.status(500).json({
            msg: 'Server Error'
        });
    }
});
exports.putUserAddress = putUserAddress;
//# sourceMappingURL=user_address.js.map