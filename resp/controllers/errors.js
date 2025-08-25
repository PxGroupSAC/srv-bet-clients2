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
exports.getErrorsByDateRange = exports.putError = exports.postError = exports.getErrorsByDate = exports.getErrorsByMonth = exports.getErrorsByDocumentId = exports.getError = exports.getErrors = void 0;
const sequelize_1 = require("sequelize");
const errors_1 = __importDefault(require("../models/errors"));
const getErrors = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { number_limit } = req.body;
    const page = parseInt(req.query.page, 10) || 1;
    const limit = number_limit;
    const offset = (page - 1) * limit;
    try {
        const errors = yield errors_1.default.findAll({
            limit: limit,
            offset: offset
        });
        const total = yield errors_1.default.count();
        res.json({ total, errors, page, pages: Math.ceil(total / limit) });
    }
    catch (error) {
        res.status(500).json({ error: 'Algo salió mal al obtener los datos de errores' });
    }
});
exports.getErrors = getErrors;
const getError = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    const error = yield errors_1.default.findByPk(id);
    if (error) {
        res.json(error);
    }
    else {
        res.status(404).json({
            msg: `The error register with id ${id} not found`
        });
    }
});
exports.getError = getError;
const getErrorsByDocumentId = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { sequence } = req.params;
    try {
        const errors = yield errors_1.default.findAll({
            where: {
                document_id: {
                    [sequelize_1.Op.like]: `%${sequence}%`
                }
            }
        });
        if (errors.length > 0) {
            res.json(errors);
        }
        else {
            res.status(404).json({
                msg: `No error registers found with document sequence ${sequence}`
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
exports.getErrorsByDocumentId = getErrorsByDocumentId;
const getErrorsByMonth = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { month } = req.params;
    try {
        const errors = yield errors_1.default.findAll({
            where: (0, sequelize_1.where)((0, sequelize_1.fn)('MONTH', (0, sequelize_1.col)('createdAt')), month)
        });
        if (errors.length > 0) {
            res.json(errors);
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
exports.getErrorsByMonth = getErrorsByMonth;
const getErrorsByDate = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { date } = req.params; // La fecha debe venir en formato "YYYY-MM-DD"
    try {
        const errors_data = yield errors_1.default.findAll({
            where: {
                createdAt: {
                    [sequelize_1.Op.startsWith]: date
                }
            }
        });
        if (errors_data.length > 0) {
            res.json(errors_data);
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
exports.getErrorsByDate = getErrorsByDate;
const postError = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { body } = req;
    try {
        const error = errors_1.default.build(body);
        yield error.save();
        const response = {
            id: error.dataValues.id,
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
exports.postError = postError;
const putError = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { body } = req;
    const { id } = req.params;
    try {
        const error = yield errors_1.default.findByPk(id);
        if (!error) {
            return res.status(404).json({
                msg: "The error register with id " + id + " don't exist."
            });
        }
        yield error.update(body);
        res.json(error);
    }
    catch (error) {
        console.log(error);
        res.status(500).json({
            msg: 'Server Error'
        });
    }
});
exports.putError = putError;
const getErrorsByDateRange = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { limit, page, year1, month1, day1, year2, month2, day2 } = req.params;
    try {
        const startDate = new Date(parseInt(year1), parseInt(month1) - 1, parseInt(day1));
        const endDate = new Date(parseInt(year2), parseInt(month2) - 1, parseInt(day2));
        endDate.setHours(23, 59, 59, 999); // Set to end of day
        const offset = (parseInt(page) - 1) * parseInt(limit);

        const errors = yield errors_1.default.findAll({
            where: {
                createdAt: {
                    [sequelize_1.Op.between]: [startDate, endDate]
                }
            },
            limit: parseInt(limit),
            offset: offset,
            order: [['createdAt', 'DESC']]
        });

        const total = yield errors_1.default.count({
            where: {
                createdAt: {
                    [sequelize_1.Op.between]: [startDate, endDate]
                }
            }
        });

        res.json({
            total,
            errors,
            page: parseInt(page),
            pages: Math.ceil(total / parseInt(limit))
        });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({
            msg: 'An error occurred while retrieving the records',
            error
        });
    }
});
exports.getErrorsByDateRange = getErrorsByDateRange;
//# sourceMappingURL=errors.js.map