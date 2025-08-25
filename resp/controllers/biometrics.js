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
exports.putBiometrics = exports.getDocumentPhoto = exports.postBiometrics = exports.getBiometricByUserID = exports.getBiometricsByDate = exports.getBiometricsByMonth = exports.getBiometrics = exports.getAllBiometrics = exports.getAllBiometricsV2 = exports.getBiometricByUserIDV2 = exports.getAllBiometricsByDateRange = exports.getAllBiometricsV2ByDateRange = void 0;
const biometrics_1 = __importDefault(require("../models/biometrics"));
const sequelize_1 = require("sequelize");
const upload_file_1 = require("../helpers/upload_file");
const dotenv_1 = __importDefault(require("dotenv"));
const resizeImage_1 = require("../helpers/resizeImage");
const read_s3_img_1 = require("../helpers/read_s3_img");
const client_s3_1 = require("@aws-sdk/client-s3");
const s3_request_presigner_1 = require("@aws-sdk/s3-request-presigner");
dotenv_1.default.config();
const s3Client = new client_s3_1.S3Client({
    region: process.env.REGION_USER_AWS || '',
    credentials: {
        accessKeyId: process.env.ACCESS_KEY_USER_AWS || '',
        secretAccessKey: process.env.SECRET_KEY_USER_AWS || '',
    },
});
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
    const name_bucket = process.env.NAME_BUCKET_AWS || "";
    try {
        const biometrics = yield biometrics_1.default.findAll({
            where: {
                usuario_id: user_id
            }
        });
        if (biometrics.length > 0) {
            // Obtener base64 de la foto del rostro para cada registro
            const biometricsWithBase64 = yield Promise.all(biometrics.map(async (biometric) => {
                const face_base64 = await (0, read_s3_img_1.get_S3_Base64)(name_bucket, `solbet/user-id-face-${user_id}.png`);
                return {
                ...biometric.dataValues,
                    foto_rostro: face_base64
            };
            }));
            res.json(biometricsWithBase64);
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
const getBiometricByUserIDV2 = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { user_id } = req.params;
    const name_bucket = process.env.NAME_BUCKET_AWS || "";
    try {
        const biometric = yield biometrics_1.default.findOne({
            where: {
                usuario_id: user_id
            }
        });
        if (biometric) {
            // Obtener URL de la foto del rostro
            const face_url = yield (0, read_s3_img_1.read_S3_Img)(name_bucket, `solbet/user-id-face-${user_id}.png`);
            
            // Crear objeto de respuesta con la URL en lugar del base64
            const response = {
                ...biometric.dataValues,
                foto_rostro: face_url
            };
            res.json(response);
        }
        else {
            res.status(404).json({
                msg: `Biometric with user_id ${user_id} not found`
            });
        }
    }
    catch (error) {
        console.log(error);
        res.status(500).json({
            msg: 'Server error'
        });
    }
});
exports.getBiometricByUserIDV2 = getBiometricByUserIDV2;
const postBiometrics = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const name_bucket = process.env.NAME_BUCKET_AWS || "";
    const { body } = req;
    try {
        const base64StringFace = body.foto_rostro;
        const base64StringDocumentFront = body.document_front;
        const base64StringDocumentBack = body.document_back;
        const smallImage = yield (0, resizeImage_1.resizeImage)(base64StringFace);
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
        yield (0, upload_file_1.uploadBase64ToS3)(base64StringFace, name_bucket, `solbet/user-id-face-${body.usuario_id}.png`);
        yield (0, upload_file_1.uploadBase64ToS3)(base64StringDocumentFront, name_bucket, `solbet/document-front-${body.usuario_id}.png`);
        yield (0, upload_file_1.uploadBase64ToS3)(base64StringDocumentBack, name_bucket, `solbet/document-back-${body.usuario_id}.png`);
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
const getDocumentPhoto = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const name_bucket = process.env.NAME_BUCKET_AWS || "";
    const { body } = req;
    try {
        const id_user = body.usuario_id;
        const document_front_name = `solbet/document-front-${id_user}.png`;
        const document_back_name = `solbet/document-back-${id_user}.png`;
        const front_url = yield (0, read_s3_img_1.read_S3_Img)(name_bucket, document_front_name);
        const back_url = yield (0, read_s3_img_1.read_S3_Img)(name_bucket, document_back_name);
        const response = {
            status: "success",
            document_front_url: front_url,
            document_back_url: back_url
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
exports.getDocumentPhoto = getDocumentPhoto;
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
const getAllBiometricsV2 = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { limit, page } = req.params;
    try {
        console.log('Parámetros recibidos:', { limit, page });
        const offset = (parseInt(page) - 1) * parseInt(limit);
        console.log('Offset calculado:', offset);
        
        // Obtener biométricos con paginación y ordenamiento
        const biometrics = yield biometrics_1.default.findAll({
            limit: parseInt(limit),
            offset: offset,
            order: [['createdAt', 'DESC']],
            raw: true // Para obtener directamente los dataValues
        });
        console.log('Número de registros encontrados:', biometrics.length);
        
        const total = yield biometrics_1.default.count();
        console.log('Total de registros en la base de datos:', total);
        
        res.json({
            total,
            biometrics,
            page: parseInt(page),
            pages: Math.ceil(total / parseInt(limit))
        });
    }
    catch (error) {
        console.error('Error:', error);
        res.status(500).json({ error: 'Algo salió mal al obtener los datos biométricos' });
    }
});
exports.getAllBiometricsV2 = getAllBiometricsV2;
const getAllBiometricsByDateRange = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { startYear, startMonth, startDay, endYear, endMonth, endDay } = req.params;
    try {
        const startDate = new Date(startYear, startMonth - 1, startDay);
        const endDate = new Date(endYear, endMonth - 1, endDay);
        
        const biometrics = yield biometrics_1.default.findAll({
            where: {
                createdAt: {
                    [sequelize_1.Op.between]: [startDate, endDate]
                }
            },
            order: [['createdAt', 'DESC']]
        });
        
        if (biometrics.length > 0) {
            res.json(biometrics);
        }
        else {
            res.status(404).json({
                msg: `No elements found between ${startDay}/${startMonth}/${startYear} and ${endDay}/${endMonth}/${endYear}`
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
exports.getAllBiometricsByDateRange = getAllBiometricsByDateRange;
const getAllBiometricsV2ByDateRange = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { limit, page, year1, month1, day1, year2, month2, day2 } = req.params;
    try {
        const startDate = new Date(parseInt(year1), parseInt(month1) - 1, parseInt(day1));
        const endDate = new Date(parseInt(year2), parseInt(month2) - 1, parseInt(day2));
        endDate.setHours(23, 59, 59, 999); // Set to end of day
        const offset = (parseInt(page) - 1) * parseInt(limit);

        const biometrics = yield biometrics_1.default.findAll({
            where: {
                createdAt: {
                    [sequelize_1.Op.between]: [startDate, endDate]
                }
            },
            limit: parseInt(limit),
            offset: offset,
            order: [['createdAt', 'DESC']],
            raw: true
        });

        const total = yield biometrics_1.default.count({
            where: {
                createdAt: {
                    [sequelize_1.Op.between]: [startDate, endDate]
                }
            }
        });

        res.json({
            total,
            biometrics,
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
exports.getAllBiometricsV2ByDateRange = getAllBiometricsV2ByDateRange;
//# sourceMappingURL=biometrics.js.map