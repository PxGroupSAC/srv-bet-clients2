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
exports.putUser = exports.getUserBannedByDocumentID = exports.getUsersBanned = exports.postUserBanned = exports.checkProblemGambling = exports.postUser = exports.getUsersBannedByMonth = exports.getUsersByDate = exports.getUsersByMonth = exports.getUserByDocumentID = exports.getUser = exports.getUsers = void 0;
const sequelize_1 = require("sequelize");
const user_1 = __importDefault(require("../models/user"));
const user_details_1 = __importDefault(require("../models/user_details"));
const user_address_1 = __importDefault(require("../models/user_address"));
const encrypt_data_1 = require("../helpers/encrypt_data");
const user_banned_1 = __importDefault(require("../models/user_banned"));
const get_problem_gambling_user_1 = require("../helpers/get_problem_gambling_user");
const processDataUsers_1 = require("../helpers/processDataUsers");
const processDataUsersDetails_1 = require("../helpers/processDataUsersDetails");
const decrypt_data_1 = require("../helpers/decrypt_data");
const getUsers = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { number_limit } = req.body;
    const page = parseInt(req.query.page, 10) || 1;
    const limit = number_limit;
    const offset = (page - 1) * limit;
    try {
        const usersEncrypted = yield user_1.default.findAll({
            limit: limit,
            offset: offset
        });
        const total = yield user_1.default.count();
        const users = yield (0, processDataUsers_1.processDataUsers)(usersEncrypted);
        res.json({ total, users, page, pages: Math.ceil(total / limit) });
    }
    catch (error) {
        res.status(500).json({ error: 'Algo salió mal al obtener los datos de usuarios' });
    }
});
exports.getUsers = getUsers;
const getUser = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    const user = yield user_1.default.findByPk(id);
    if (user) {
        res.json(user);
    }
    else {
        res.status(404).json({
            msg: `User with id ${id} not found`
        });
    }
});
exports.getUser = getUser;
const getUserByDocumentID = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { sequence } = req.params;
    try {
        const usersEncrypted = yield user_1.default.findAll({
            where: {
                nro_documento: {
                    [sequelize_1.Op.like]: `%${sequence}%`
                }
            }
        });
        console.log(usersEncrypted);
        const users = yield (0, processDataUsers_1.processDataUsers)(usersEncrypted);
        if (users.length > 0) {
            res.json(users);
        }
        else {
            res.status(404).json({
                msg: `No users found with document sequence ${sequence}`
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
exports.getUserByDocumentID = getUserByDocumentID;
const getUsersByMonth = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { month } = req.params;
    try {
        const usersEncrypted = yield user_1.default.findAll({
            where: (0, sequelize_1.where)((0, sequelize_1.fn)('MONTH', (0, sequelize_1.col)('createdAt')), month)
        });
        const users = yield (0, processDataUsers_1.processDataUsers)(usersEncrypted);
        if (users.length > 0) {
            res.json(users);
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
exports.getUsersByMonth = getUsersByMonth;
const getUsersByMonthV2 = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { year, month } = req.params;
    try {
        const usersEncrypted = yield user_1.default.findAll({
            where: {
                [sequelize_1.Op.and]: [
                    (0, sequelize_1.where)((0, sequelize_1.fn)('YEAR', (0, sequelize_1.col)('createdAt')), year),
                    (0, sequelize_1.where)((0, sequelize_1.fn)('MONTH', (0, sequelize_1.col)('createdAt')), month)
                ]
            }
        });
        const users = yield (0, processDataUsers_1.processDataUsers)(usersEncrypted);
        if (users.length > 0) {
            res.json(users);
        }
        else {
            res.status(404).json({
                msg: `No elements found for ${month}/${year}`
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
exports.getUsersByMonthV2 = getUsersByMonthV2;
const getUsersByDateRange = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { startYear, startMonth, startDay, endYear, endMonth, endDay } = req.params;
    try {
        // Ajustar las fechas para GMT-5
        const startDate = new Date(Date.UTC(parseInt(startYear), parseInt(startMonth) - 1, parseInt(startDay), 5, 0, 0)); // 00:00 GMT-5
        const endDate = new Date(Date.UTC(parseInt(endYear), parseInt(endMonth) - 1, parseInt(endDay), 5, 0, 0));
        endDate.setUTCDate(endDate.getUTCDate() + 1); // Siguiente día a las 00:00 GMT-5

        // Obtener usuarios con el rango de fechas
        const usersEncrypted = yield user_1.default.findAll({
            where: {
                createdAt: {
                    [sequelize_1.Op.gte]: startDate,
                    [sequelize_1.Op.lt]: endDate
                }
            },
            order: [['createdAt', 'DESC']]
        });
        
        const users = yield (0, processDataUsers_1.processDataUsers)(usersEncrypted);
        
        if (users.length > 0) {
            // Obtener detalles y direcciones para cada usuario
            const processedUsers = yield Promise.all(users.map((user) => __awaiter(void 0, void 0, void 0, function* () {
                const details = yield user_details_1.default.findOne({
                    where: { usuario_id: user.id }
                });
                
                let processedDetails = null;
                if (details) {
                    processedDetails = (yield (0, processDataUsersDetails_1.processDataUsersDetails)([details]))[0];
                    
                    // Obtener dirección si existe
                    const address = yield user_address_1.default.findOne({
                        where: { detalle_usuario_id: details.id }
                    });
                    
                    if (address) {
                        try {
                            const decryptedAddress = {
                                ...address.dataValues,
                                direccion: yield (0, decrypt_data_1.decrypt_data)(address.direccion),
                                distrito: yield (0, decrypt_data_1.decrypt_data)(address.distrito),
                                provincia: yield (0, decrypt_data_1.decrypt_data)(address.provincia),
                                departamento: yield (0, decrypt_data_1.decrypt_data)(address.departamento)
                            };
                            processedDetails.address = decryptedAddress;
                        }
                        catch (error) {
                            console.error('Error al desencriptar dirección:', error);
                        }
                    }
                }
                
                return {
                    ...user,
                    details: processedDetails
                };
            })));

            res.json({
                total: users.length,
                users: processedUsers
            });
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
exports.getUsersByDateRange = getUsersByDateRange;
const getUsersByDate = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { date } = req.params; // La fecha debe venir en formato "YYYY-MM-DD"
    try {
        const users_encrypted = yield user_1.default.findAll({
            where: {
                createdAt: {
                    [sequelize_1.Op.startsWith]: date
                }
            }
        });
        const users_data = yield (0, processDataUsers_1.processDataUsers)(users_encrypted);
        if (users_data.length > 0) {
            res.json(users_data);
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
exports.getUsersByDate = getUsersByDate;
const getUsersBannedByMonth = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { month } = req.params;
    try {
        const users_banned = yield user_banned_1.default.findAll({
            where: (0, sequelize_1.where)((0, sequelize_1.fn)('MONTH', (0, sequelize_1.col)('createdAt')), month)
        });
        if (users_banned.length > 0) {
            res.json(users_banned);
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
exports.getUsersBannedByMonth = getUsersBannedByMonth;
const postUser = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { body } = req;
    try {
        const documentExist = yield user_1.default.findOne({
            where: {
                nro_documento: body.nro_documento
            }
        });
        if (documentExist) {
            return res.status(400).json({
                msg: 'The document ' + body.nro_documento + ' already exist'
            });
        }
        const email_encrypted = (0, encrypt_data_1.encrypt_data)(body.email);
        const name_encrypted = (0, encrypt_data_1.encrypt_data)(body.nombre);
        const bodyToDB = {
            empresa_id: body.empresa_id,
            nombre: name_encrypted,
            email: email_encrypted,
            tipo_documento: body.tipo_documento,
            nro_documento: body.nro_documento
        };
        const user = user_1.default.build(bodyToDB);
        yield user.save();
        const response = {
            id: user.dataValues.id,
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
exports.postUser = postUser;
const checkProblemGambling = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { body } = req;
    try {
        const document = body.nro_documento;
        const userExistInProblemGamblingList = yield (0, get_problem_gambling_user_1.get_problem_gambling_user)(document);
        if (userExistInProblemGamblingList) {
            const response = {
                status: "failure",
                message: "El usuario existe en lista prohibida."
            };
            res.json(response);
        }
        else {
            const response = {
                status: "success",
                message: "El usuario no existe en lista prohibida."
            };
            res.json(response);
        }
    }
    catch (error) {
        console.log(error);
        res.status(500).json({
            msg: 'Server error'
        });
    }
});
exports.checkProblemGambling = checkProblemGambling;
const postUserBanned = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { body } = req;
    try {
        const documentExist = yield user_banned_1.default.findOne({
            where: {
                nro_documento: body.nro_documento
            }
        });
        if (documentExist) {
            return res.status(400).json({
                msg: 'The document ' + body.nro_documento + ' already exist'
            });
        }
        const name_encrypted = (0, encrypt_data_1.encrypt_data)(body.nombre);
        const bodyToDB = {
            empresa_id: body.empresa_id,
            nombre: name_encrypted,
            tipo_documento: body.tipo_documento,
            nro_documento: body.nro_documento
        };
        const user = user_banned_1.default.build(bodyToDB);
        yield user.save();
        const response = {
            id: user.dataValues.id,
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
exports.postUserBanned = postUserBanned;
const getUsersBanned = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { number_limit } = req.body;
    const page = parseInt(req.query.page, 10) || 1;
    const limit = number_limit;
    const offset = (page - 1) * limit;
    try {
        const users_banned = yield user_banned_1.default.findAll({
            limit: limit,
            offset: offset
        });
        const total = yield user_banned_1.default.count();
        res.json({ total, users_banned, page, pages: Math.ceil(total / limit) });
    }
    catch (error) {
        res.status(500).json({ error: 'Algo salió mal al obtener los usuarios baneados' });
    }
});
exports.getUsersBanned = getUsersBanned;
const getUserBannedByDocumentID = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { sequence } = req.params;
    try {
        const users_banned = yield user_banned_1.default.findAll({
            where: {
                nro_documento: {
                    [sequelize_1.Op.like]: `%${sequence}%`
                }
            }
        });
        if (users_banned.length > 0) {
            res.json(users_banned);
        }
        else {
            res.status(404).json({
                msg: `No users found with document sequence ${sequence}`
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
exports.getUserBannedByDocumentID = getUserBannedByDocumentID;
const putUser = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    const { body } = req;
    try {
        const user = yield user_1.default.findByPk(id);
        const emailExist = yield user_1.default.findOne({
            where: {
                email: body.email
            }
        });
        const documentExist = yield user_1.default.findOne({
            where: {
                nro_documento: body.nro_documento
            }
        });
        if (documentExist) {
            return res.status(400).json({
                msg: 'The document number ' + body.nro_documento + ' already exist'
            });
        }
        if (emailExist) {
            return res.status(400).json({
                msg: 'The email ' + body.email + ' already exist'
            });
        }
        if (!user) {
            return res.status(404).json({
                msg: "The user with id " + id + " don't exist."
            });
        }
        yield user.update(body);
        res.json(user);
    }
    catch (error) {
        console.log(error);
        res.status(500).json({
            msg: 'Server Error'
        });
    }
});
exports.putUser = putUser;
const getCombinedUsers = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { limit, page } = req.params;
    try {
        const offset = (parseInt(page) - 1) * parseInt(limit);
        
        // Obtener usuarios ordenados por fecha descendente con paginación
        const usersEncrypted = yield user_1.default.findAll({
            limit: parseInt(limit),
            offset: offset,
            order: [['createdAt', 'DESC']]
        });
        
        const total = yield user_1.default.count();
        const users = yield (0, processDataUsers_1.processDataUsers)(usersEncrypted);
        
        // Obtener detalles y direcciones para cada usuario
        const processedUsers = yield Promise.all(users.map((user) => __awaiter(void 0, void 0, void 0, function* () {
            const details = yield user_details_1.default.findOne({
                where: { usuario_id: user.id }
            });
            
            let processedDetails = null;
            if (details) {
                processedDetails = (yield (0, processDataUsersDetails_1.processDataUsersDetails)([details]))[0];
                
                // Obtener dirección si existe
                const address = yield user_address_1.default.findOne({
                    where: { detalle_usuario_id: details.id }
                });
                
                if (address) {
                    try {
                        // Desencriptar campos de dirección usando el mismo enfoque
                        const decryptedAddress = {
                            ...address.dataValues,
                            direccion: yield (0, decrypt_data_1.decrypt_data)(address.direccion),
                            distrito: yield (0, decrypt_data_1.decrypt_data)(address.distrito),
                            provincia: yield (0, decrypt_data_1.decrypt_data)(address.provincia),
                            departamento: yield (0, decrypt_data_1.decrypt_data)(address.departamento)
                        };
                        processedDetails.address = decryptedAddress;
                    } catch (decryptError) {
                        console.error('Error al desencriptar dirección:', decryptError);
                        processedDetails.address = address.dataValues;
                    }
                }
            }
            
            return {
                ...user,
                details: processedDetails
            };
        })));

        res.json({ 
            total, 
            users: processedUsers 
        });
    }
    catch (error) {
        console.error('Error detallado:', {
            error: error,
            message: error.message,
            stack: error.stack
        });
        res.status(500).json({ 
            error: 'Algo salió mal al obtener los datos combinados de usuarios',
            details: error.message 
        });
    }
});
exports.getCombinedUsers = getCombinedUsers;
const getCombinedUsersPaginated = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { limit, page } = req.params;
    try {
        const offset = (parseInt(page) - 1) * parseInt(limit);
        
        // Obtener usuarios con paginación
        const usersEncrypted = yield user_1.default.findAll({
            limit: parseInt(limit),
            offset: offset,
            order: [['createdAt', 'DESC']]
        });
        
        const total = yield user_1.default.count();
        const users = yield (0, processDataUsers_1.processDataUsers)(usersEncrypted);
        
        // Obtener detalles y direcciones para cada usuario
        const processedUsers = yield Promise.all(users.map((user) => __awaiter(void 0, void 0, void 0, function* () {
            const details = yield user_details_1.default.findOne({
                where: { usuario_id: user.id }
            });
            
            let processedDetails = null;
            if (details) {
                processedDetails = (yield (0, processDataUsersDetails_1.processDataUsersDetails)([details]))[0];
                
                // Obtener dirección si existe
                const address = yield user_address_1.default.findOne({
                    where: { detalle_usuario_id: details.id }
                });
                
                if (address) {
                    try {
                        const decryptedAddress = {
                            ...address.dataValues,
                            direccion: yield (0, decrypt_data_1.decrypt_data)(address.direccion),
                            distrito: yield (0, decrypt_data_1.decrypt_data)(address.distrito),
                            provincia: yield (0, decrypt_data_1.decrypt_data)(address.provincia),
                            departamento: yield (0, decrypt_data_1.decrypt_data)(address.departamento)
                        };
                        processedDetails.address = decryptedAddress;
                    }
                    catch (error) {
                        console.error('Error al desencriptar dirección:', error);
                    }
                }
            }
            
            return {
                ...user,
                details: processedDetails
            };
        })));

        res.json({
            total,
            users: processedUsers,
            page: parseInt(page),
            pages: Math.ceil(total / parseInt(limit))
        });
    }
    catch (error) {
        console.error('Error:', error);
        res.status(500).json({ error: 'Algo salió mal al obtener los datos combinados de usuarios' });
    }
});
exports.getCombinedUsersPaginated = getCombinedUsersPaginated;
const getUsersByDateRangeV2 = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { limit, page, year1, month1, day1, year2, month2, day2 } = req.params;
    try {
        const startDate = new Date(parseInt(year1), parseInt(month1) - 1, parseInt(day1));
        const endDate = new Date(parseInt(year2), parseInt(month2) - 1, parseInt(day2));
        endDate.setHours(23, 59, 59, 999); // Set to end of day
        const offset = (parseInt(page) - 1) * parseInt(limit);

        // Obtener usuarios con el rango de fechas y paginación
        const usersEncrypted = yield user_1.default.findAll({
            where: {
                createdAt: {
                    [sequelize_1.Op.between]: [startDate, endDate]
                }
            },
            limit: parseInt(limit),
            offset: offset,
            order: [['createdAt', 'DESC']]
        });
        
        const users = yield (0, processDataUsers_1.processDataUsers)(usersEncrypted);
        
        if (users.length > 0) {
            // Obtener detalles y direcciones para cada usuario
            const processedUsers = yield Promise.all(users.map((user) => __awaiter(void 0, void 0, void 0, function* () {
                const details = yield user_details_1.default.findOne({
                    where: { usuario_id: user.id }
                });
                
                let processedDetails = null;
                if (details) {
                    processedDetails = (yield (0, processDataUsersDetails_1.processDataUsersDetails)([details]))[0];
                    
                    // Obtener dirección si existe
                    const address = yield user_address_1.default.findOne({
                        where: { detalle_usuario_id: details.id }
                    });
                    
                    if (address) {
                        try {
                            const decryptedAddress = {
                                ...address.dataValues,
                                direccion: yield (0, decrypt_data_1.decrypt_data)(address.direccion),
                                distrito: yield (0, decrypt_data_1.decrypt_data)(address.distrito),
                                provincia: yield (0, decrypt_data_1.decrypt_data)(address.provincia),
                                departamento: yield (0, decrypt_data_1.decrypt_data)(address.departamento)
                            };
                            processedDetails.address = decryptedAddress;
                        }
                        catch (error) {
                            console.error('Error al desencriptar dirección:', error);
                        }
                    }
                }
                
                return {
                    ...user,
                    details: processedDetails
                };
            })));

            const total = yield user_1.default.count({
                where: {
                    createdAt: {
                        [sequelize_1.Op.between]: [startDate, endDate]
                    }
                }
            });

            res.json({
                total,
                users: processedUsers,
                page: parseInt(page),
                pages: Math.ceil(total / parseInt(limit))
            });
        }
        else {
            res.status(404).json({
                msg: `No elements found between ${day1}/${month1}/${year1} and ${day2}/${month2}/${year2}`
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
exports.getUsersByDateRangeV2 = getUsersByDateRangeV2;
const getCombinedUser = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { dni } = req.params;
    try {
        // Buscar usuario por DNI
        const userEncrypted = yield user_1.default.findOne({
            where: {
                nro_documento: {
                    [sequelize_1.Op.like]: `%${dni}%`
                }
            }
        });

        if (!userEncrypted) {
            return res.status(404).json({
                msg: `No user found with DNI ${dni}`
            });
        }

        // Desencriptar datos del usuario
        const users = yield (0, processDataUsers_1.processDataUsers)([userEncrypted]);
        
        // Obtener detalles y direcciones para el usuario
        const processedUsers = yield Promise.all(users.map((user) => __awaiter(void 0, void 0, void 0, function* () {
            const details = yield user_details_1.default.findOne({
                where: { usuario_id: user.id }
            });
            
            let processedDetails = null;
            if (details) {
                processedDetails = (yield (0, processDataUsersDetails_1.processDataUsersDetails)([details]))[0];
                
                // Obtener dirección si existe
                const address = yield user_address_1.default.findOne({
                    where: { detalle_usuario_id: details.id }
                });
                
                if (address) {
                    try {
                        const decryptedAddress = {
                            ...address.dataValues,
                            direccion: yield (0, decrypt_data_1.decrypt_data)(address.direccion),
                            distrito: yield (0, decrypt_data_1.decrypt_data)(address.distrito),
                            provincia: yield (0, decrypt_data_1.decrypt_data)(address.provincia),
                            departamento: yield (0, decrypt_data_1.decrypt_data)(address.departamento)
                        };
                        processedDetails.address = decryptedAddress;
                    }
                    catch (error) {
                        console.error('Error al desencriptar dirección:', error);
                    }
                }
            }
            
            return {
                ...user,
                details: processedDetails
            };
        })));

        res.json({
            total: 1,
            users: processedUsers,
            page: 1,
            pages: 1
        });
    }
    catch (error) {
        console.error('Error:', error);
        res.status(500).json({ error: 'Algo salió mal al obtener los datos del usuario' });
    }
});
exports.getCombinedUser = getCombinedUser;
//# sourceMappingURL=user.js.map