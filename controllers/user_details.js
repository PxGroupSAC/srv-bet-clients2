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
exports.putUserDetails = exports.postUserDetails = exports.getUserDetailsByUserID = exports.getUserDetailsByDate = exports.getUserDetailsByMonth = exports.getUserDetails = exports.getUsersDetails = void 0;
const user_details_1 = __importDefault(require("../models/user_details"));
const sequelize_1 = require("sequelize");
const encrypt_data_1 = require("../helpers/encrypt_data");
const processDataUsersDetails_1 = require("../helpers/processDataUsersDetails");
const getUsersDetails = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { number_limit } = req.body;
    const page = parseInt(req.query.page, 10) || 1;
    const limit = number_limit;
    const offset = (page - 1) * limit;
    try {
        const users_details_encrpyted = yield user_details_1.default.findAll({
            limit: limit,
            offset: offset
        });
        
        const users_details = yield (0, processDataUsersDetails_1.processDataUsersDetails)(users_details_encrpyted);
        const total = yield user_details_1.default.count();
        
        res.json({ total, users_details, page, pages: Math.ceil(total / limit) });
    }
    catch (error) {
        console.error('Error al obtener detalles de usuarios:', error.message);
        res.status(500).json({ error: 'Algo salió mal al obtener los datos de usuarios' });
    }
});
exports.getUsersDetails = getUsersDetails;
const getUserDetails = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    try {
        const user_details = yield user_details_1.default.findByPk(id);
        if (user_details) {
            const processed_details = yield (0, processDataUsersDetails_1.processDataUsersDetails)([user_details]);
            res.json(processed_details[0]);
        }
        else {
            res.status(404).json({
                msg: `User details with id ${id} not found`
            });
        }
    }
    catch (error) {
        console.error('Error al obtener detalles del usuario:', error.message);
        res.status(500).json({
            msg: 'An error occurred while retrieving the record'
        });
    }
});
exports.getUserDetails = getUserDetails;
const getUserDetailsByMonth = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { month } = req.params;
    try {
        const users_details_encrpyted = yield user_details_1.default.findAll({
            where: (0, sequelize_1.where)((0, sequelize_1.fn)('MONTH', (0, sequelize_1.col)('createdAt')), month)
        });
        const user_details = yield (0, processDataUsersDetails_1.processDataUsersDetails)(users_details_encrpyted);
        if (user_details.length > 0) {
            res.json(user_details);
        }
        else {
            res.status(404).json({
                msg: `No elements found for the month ${month}`
            });
        }
    }
    catch (error) {
        console.error('Error al obtener detalles por mes:', error.message);
        res.status(500).json({
            msg: 'An error occurred while retrieving the records'
        });
    }
});
exports.getUserDetailsByMonth = getUserDetailsByMonth;
const getUserDetailsByMonthV2 = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { year, month } = req.params;
    try {
        const users_details_encrpyted = yield user_details_1.default.findAll({
            where: {
                [sequelize_1.Op.and]: [
                    (0, sequelize_1.where)((0, sequelize_1.fn)('YEAR', (0, sequelize_1.col)('createdAt')), year),
                    (0, sequelize_1.where)((0, sequelize_1.fn)('MONTH', (0, sequelize_1.col)('createdAt')), month)
                ]
            }
        });
        const user_details = yield (0, processDataUsersDetails_1.processDataUsersDetails)(users_details_encrpyted);
        if (user_details.length > 0) {
            res.json(user_details);
        }
        else {
            res.status(404).json({
                msg: `No elements found for ${month}/${year}`
            });
        }
    }
    catch (error) {
        console.error('Error al obtener detalles por mes/año:', error.message);
        res.status(500).json({
            msg: 'An error occurred while retrieving the records'
        });
    }
});
exports.getUserDetailsByMonthV2 = getUserDetailsByMonthV2;
const getUserDetailsByDateRange = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { startYear, startMonth, startDay, endYear, endMonth, endDay } = req.params;
    try {
        const startDate = new Date(startYear, startMonth - 1, startDay);
        const endDate = new Date(endYear, endMonth - 1, endDay);
        
        const users_details_encrpyted = yield user_details_1.default.findAll({
            where: {
                createdAt: {
                    [sequelize_1.Op.between]: [startDate, endDate]
                }
            }
        });
        const user_details = yield (0, processDataUsersDetails_1.processDataUsersDetails)(users_details_encrpyted);
        if (user_details.length > 0) {
            res.json(user_details);
        }
        else {
            res.status(404).json({
                msg: `No elements found between ${startDay}/${startMonth}/${startYear} and ${endDay}/${endMonth}/${endYear}`
            });
        }
    }
    catch (error) {
        console.error('Error al obtener detalles por rango de fechas:', error.message);
        res.status(500).json({
            msg: 'An error occurred while retrieving the records'
        });
    }
});
exports.getUserDetailsByDateRange = getUserDetailsByDateRange;
const getUserDetailsByDate = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { date } = req.params;
    try {
        const user_detail_encrypted = yield user_details_1.default.findAll({
            where: {
                createdAt: {
                    [sequelize_1.Op.startsWith]: date
                }
            }
        });
        const user_details = yield (0, processDataUsersDetails_1.processDataUsersDetails)(user_detail_encrypted);
        if (user_details.length > 0) {
            res.json(user_details);
        }
        else {
            res.status(404).json({
                msg: `No elements found for the date ${date}`
            });
        }
    }
    catch (error) {
        console.error('Error al obtener detalles por fecha:', error.message);
        res.status(500).json({
            msg: 'An error occurred while retrieving the records'
        });
    }
});
exports.getUserDetailsByDate = getUserDetailsByDate;
const getUserDetailsByUserID = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { user_id } = req.params;
    try {
        const users_details_encrpyted = yield user_details_1.default.findAll({
            where: {
                usuario_id: user_id
            }
        });
        const user_details = yield (0, processDataUsersDetails_1.processDataUsersDetails)(users_details_encrpyted);
        if (user_details.length > 0) {
            res.json(user_details);
        }
        else {
            res.status(404).json({
                msg: `No elements found for the user ID ${user_id}`
            });
        }
    }
    catch (error) {
        console.error('Error al obtener detalles por ID de usuario:', error.message);
        res.status(500).json({
            msg: 'An error occurred while retrieving the records'
        });
    }
});
exports.getUserDetailsByUserID = getUserDetailsByUserID;
const postUserDetails = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { body } = req;
    try {
        const number_phone_encrypted = (0, encrypt_data_1.encrypt_data)(body.nro_telefono);
        const birthdate_encrypted = (0, encrypt_data_1.encrypt_data)(body.fecha_nacimiento);
        const nationality_encrypted = (0, encrypt_data_1.encrypt_data)(body.nacionalidad);
        const bodyToJson = {
            usuario_id: body.usuario_id,
            tipo_moneda: body.tipo_moneda,
            nro_telefono: number_phone_encrypted,
            fecha_nacimiento: birthdate_encrypted,
            nacionalidad: nationality_encrypted,
            pep: body.pep
        };
        const user_detail = user_details_1.default.build(bodyToJson);
        yield user_detail.save();
        res.json(user_detail);
    }
    catch (error) {
        console.log(error);
        res.status(500).json({
            msg: 'Server error'
        });
    }
});
exports.postUserDetails = postUserDetails;
const putUserDetails = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { body } = req;
    const { id } = req.params;
    try {
        const user_details = yield user_details_1.default.findByPk(id);
        if (!user_details) {
            return res.status(404).json({
                msg: "The user details with id " + id + " don't exist."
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
exports.putUserDetails = putUserDetails;
//# sourceMappingURL=user_details.js.map