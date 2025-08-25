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
exports.putBiometrics = exports.postBiometrics = exports.getBiometricByUserID = exports.getBiometricsByDate = exports.getBiometricsByMonth = exports.getBiometrics = exports.getAllBiometrics = void 0;
const biometrics_1 = __importDefault(require("../models/biometrics"));
const sequelize_1 = require("sequelize");
const upload_file_1 = require("../helpers/upload_file");
const dotenv_1 = __importDefault(require("dotenv"));
const resizeImage_1 = require("../helpers/resizeImage");
dotenv_1.default.config();
const getAllBiometrics = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { number_limit } = req.body;
    const page = parseInt(req.query.page, 10) || 1;
    const limit = number_limit;
    const offset = (page - 1) * limit;
    try {
        const biometrics = yield biometrics_1.default.findAll({
            limit: limit,
            offset: offset
        });
        const total = yield biometrics_1.default.count();
        res.json({ total, biometrics, page, pages: Math.ceil(total / limit) });
    }
    catch (error) {
        res.status(500).json({ error: 'Algo salió mal al obtener los datos biométricos' });
    }
});
exports.getAllBiometrics = getAllBiometrics;
const getBiometrics = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    const biometric = yield biometrics_1.default.findByPk(id);
    if (biometric) {
        res.json(biometric);
    }
    else {
        res.status(404).json({
            msg: `Biometric with id ${id} not found`
        });
    }
});
exports.getBiometrics = getBiometrics;
const getBiometricsByMonth = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { month } = req.params;
    try {
        const biometrics = yield biometrics_1.default.findAll({
            where: (0, sequelize_1.where)((0, sequelize_1.fn)('MONTH', (0, sequelize_1.col)('createdAt')), month)
        });
        if (biometrics.length > 0) {
            res.json(biometrics);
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
exports.getBiometricsByMonth = getBiometricsByMonth;
const getBiometricsByDate = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { date } = req.params; // La fecha debe venir en formato "YYYY-MM-DD"
    try {
        const biometrics_data = yield biometrics_1.default.findAll({
            where: {
                createdAt: {
                    [sequelize_1.Op.startsWith]: date
                }
            }
        });
        if (biometrics_data.length > 0) {
            res.json(biometrics_data);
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
exports.getBiometricsByDate = getBiometricsByDate;
const getBiometricByUserID = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { user_id } = req.params;
    try {
        const biometrics = yield biometrics_1.default.findAll({
            where: {
                usuario_id: user_id
            }
        });
        if (biometrics.length > 0) {
            res.json(biometrics);
        }
        else {
            res.status(404).json({
                msg: `No elements found for the user ID ${user_id}`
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
exports.getBiometricByUserID = getBiometricByUserID;
const postBiometrics = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const name_bucket = process.env.NAME_BUCKET_AWS || "";
    const { body } = req;
    try {
        const base64String = body.foto_rostro;
        const smallImage = yield (0, resizeImage_1.resizeImage)(base64String);
        const body_DB = {
            usuario_id: body.usuario_id,
            edad: body.edad,
            genero: body.genero,
            etnia: body.etnia,
            validados: body.validados,
            foto_rostro: smallImage
        };
        const biometric = biometrics_1.default.build(body_DB);
        yield biometric.save();
        yield (0, upload_file_1.uploadBase64ToS3)(base64String, name_bucket, `solbet/user-id-face-${body.usuario_id}.png`);
        const response = {
            id: biometric.dataValues.id,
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
exports.postBiometrics = postBiometrics;
const putBiometrics = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    const { body } = req;
    try {
        const biometric = yield biometrics_1.default.findByPk(id);
        if (!biometric) {
            return res.status(404).json({
                msg: "The biometrics with id " + id + " don't exist."
            });
        }
        yield biometric.update(body);
        res.json(biometric);
    }
    catch (error) {
        console.log(error);
        res.status(500).json({
            msg: 'Server Error'
        });
    }
});
exports.putBiometrics = putBiometrics;
//# sourceMappingURL=biometrics.js.map