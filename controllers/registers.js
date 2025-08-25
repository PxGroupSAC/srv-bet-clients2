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
exports.getRegistersByDateRange = exports.putRegister = exports.postRegister = exports.getRegistersByDate = exports.getRegistersByMonth = exports.getRegisterByDocumentId = exports.getRegister = exports.getRegisters = void 0;
const sequelize_1 = require("sequelize");
const registers_1 = __importDefault(require("../models/registers"));
const moment = require("moment-timezone");
const getRegisters = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { number_limit } = req.body;
    const page = parseInt(req.query.page, 10) || 1;
    const limit = number_limit;
    const offset = (page - 1) * limit;
    try {
        const registers = yield registers_1.default.findAll({
            limit: limit,
            offset: offset
        });
        const total = yield registers_1.default.count();
        res.json({ total, registers, page, pages: Math.ceil(total / limit) });
    }
    catch (error) {
        res.status(500).json({ error: 'Algo salió mal al obtener los datos de registros' });
    }
});
exports.getRegisters = getRegisters;
const getRegister = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    const register = yield registers_1.default.findByPk(id);
    if (register) {
        res.json(register);
    }
    else {
        res.status(404).json({
            msg: `The user register with id ${id} not found`
        });
    }
});
exports.getRegister = getRegister;
const getRegisterByDocumentId = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { sequence } = req.params;
    try {
        const registers = yield registers_1.default.findAll({
            where: {
                nro_documento: {
                    [sequelize_1.Op.like]: `%${sequence}%`
                }
            }
        });
        if (registers.length > 0) {
            res.json(registers);
        }
        else {
            res.status(404).json({
                msg: `No registers found with document sequence ${sequence}`
            });
        }
    }
    catch (error) {
        console.error(error);
        res.status(500).json({
            msg: 'An error occurred while retrieving the errors',
            error
        });
    }
});
exports.getRegisterByDocumentId = getRegisterByDocumentId;
const getRegistersByMonth = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { month } = req.params;
    try {
        const registers = yield registers_1.default.findAll({
            where: (0, sequelize_1.where)((0, sequelize_1.fn)('MONTH', (0, sequelize_1.col)('createdAt')), month)
        });
        if (registers.length > 0) {
            res.json(registers);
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
exports.getRegistersByMonth = getRegistersByMonth;
const getRegistersByDate = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { date } = req.params; // La fecha debe venir en formato "YYYY-MM-DD"
    try {
        const register_data = yield registers_1.default.findAll({
            where: {
                createdAt: {
                    [sequelize_1.Op.startsWith]: date
                }
            }
        });
        if (register_data.length > 0) {
            res.json(register_data);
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
exports.getRegistersByDate = getRegistersByDate;
const postRegister = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { body } = req;
    try {
        const documentExist = yield registers_1.default.findOne({
            where: {
                nro_documento: body.nro_documento
            }
        });
        if (documentExist) {
            return res.status(400).json({
                msg: 'The document ' + body.nro_documento + ' already exist'
            });
        }
        const register = registers_1.default.build(body);
        yield register.save();
        const response = {
            id: register.dataValues.id,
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
exports.postRegister = postRegister;
const putRegister = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { body } = req;
    const { id } = req.params;
    try {
        const register = yield registers_1.default.findByPk(id);
        if (!register) {
            return res.status(404).json({
                msg: "The user register with id " + id + " don't exist."
            });
        }
        yield register.update(body);
        res.json(register);
    }
    catch (error) {
        console.log(error);
        res.status(500).json({
            msg: 'Server Error'
        });
    }
});
exports.putRegister = putRegister;
const getRegistersByDateRange = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { limit, page, year1, month1, day1, year2, month2, day2 } = req.params;
    try {
        // Formatear las fechas en formato ISO con zona horaria
        const startDate = moment.tz(`${year1}-${month1.padStart(2, '0')}-${day1.padStart(2, '0')} 00:00:00`, 'America/Lima').toDate();
        const endDate = moment.tz(`${year2}-${month2.padStart(2, '0')}-${day2.padStart(2, '0')} 23:59:59`, 'America/Lima').toDate();
        
        const offset = (parseInt(page) - 1) * parseInt(limit);

        const registers = yield registers_1.default.findAll({
            where: {
                createdAt: {
                    [sequelize_1.Op.between]: [startDate, endDate]
                }
            },
            limit: parseInt(limit),
            offset: offset,
            order: [['createdAt', 'DESC']]
        });

        const total = yield registers_1.default.count({
            where: {
                createdAt: {
                    [sequelize_1.Op.between]: [startDate, endDate]
                }
            }
        });

        res.json({
            total,
            registers,
            page: parseInt(page),
            pages: Math.ceil(total / parseInt(limit))
        });
    }
    catch (error) {
        console.error('Error en getRegistersByDateRange:', error);
        res.status(500).json({
            msg: 'An error occurred while retrieving the records',
            error: error.message
        });
    }
});
exports.getRegistersByDateRange = getRegistersByDateRange;
//# sourceMappingURL=registers.js.map