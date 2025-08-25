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
exports.loginPost = exports.signUpPost = exports.logoutPost = void 0;
const generate_token_1 = require("../helpers/generate_token");
const bcrypt_1 = __importDefault(require("bcrypt"));
const auth_1 = __importDefault(require("../models/auth"));
const signUpPost = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { correo, contraseña } = req.body;
    try {
        const existingAdmin = yield auth_1.default.findOne({ where: { correo } });
        if (existingAdmin) {
            return res.status(400).json({ msg: 'El correo ya está registrado' });
        }
        const salt = yield bcrypt_1.default.genSalt();
        const hashPassword = yield bcrypt_1.default.hash(contraseña, salt);
        const objBody = {
            correo: correo,
            contraseña: hashPassword,
        };
        const admin = auth_1.default.build(objBody);
        yield admin.save();
        const response = {
            id: admin.dataValues.id,
            status: "success"
        };
        res.json(response);
    }
    catch (error) {
        console.log("Ocurrió un error");
        console.log(error);
        res.status(500).json({
            msg: "Ocurrió un error"
        });
    }
});
exports.signUpPost = signUpPost;
const loginPost = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { correo, contraseña } = req.body;
    try {
        const existingAdmin = yield auth_1.default.findOne({ where: { correo } });
        if (existingAdmin) {
            const auth = yield bcrypt_1.default.compare(contraseña, existingAdmin.contraseña);
            if (auth) {
                const token_obj = yield (0, generate_token_1.generate_token)();
                const token_value = token_obj.access_token;
                const objResponse = {
                    code: 200,
                    status: 'success',
                    token_value: token_value
                };
                return res.status(200).json(objResponse);
            }
            else {
                const objResponse = {
                    code: 400,
                    status: 'failure',
                };
                return res.status(400).json(objResponse);
            }
        }
        else {
            return res.status(400).json({ msg: 'Usuario invalido' });
        }
    }
    catch (error) {
        console.log("Ocurrió un error");
        console.log(error);
        res.status(500).json({
            msg: "Ocurrió un error"
        });
    }
});
exports.loginPost = loginPost;
const logoutPost = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        // Since we're using token-based authentication, we don't need to do anything server-side
        // The client should remove the token from their storage
        const objResponse = {
            code: 200,
            status: 'success',
            message: 'Logged out successfully'
        };
        return res.status(200).json(objResponse);
    }
    catch (error) {
        console.error("Error en logout:", {
            error: error.message,
            stack: error.stack
        });
        res.status(500).json({
            msg: "Ocurrió un error durante el logout"
        });
    }
});
exports.logoutPost = logoutPost;
//# sourceMappingURL=auth.js.map