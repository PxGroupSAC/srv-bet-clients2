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
const express_1 = __importDefault(require("express"));
const user_1 = __importDefault(require("../routes/user"));
const auth_1 = __importDefault(require("../routes/auth"));
const company_1 = __importDefault(require("../routes/company"));
const user_details_1 = __importDefault(require("../routes/user_details"));
const user_address_1 = __importDefault(require("../routes/user_address"));
const biometrics_1 = __importDefault(require("../routes/biometrics"));
const registers_1 = __importDefault(require("../routes/registers"));
const errors_1 = __importDefault(require("../routes/errors"));
const cors_1 = __importDefault(require("cors"));
const connection_1 = __importDefault(require("../db/connection"));
class Server {
    constructor() {
        this.apiPaths = {
            auth: '/api/solbet/auth',
            users: '/api/solbet/users',
            companies: '/api/solbet/companies',
            user_details: '/api/solbet/userDetails',
            user_address: '/api/solbet/userAddress',
            biometrics: '/api/solbet/biometrics',
            registers: '/api/solbet/registers',
            errors: '/api/solbet/errors'
        };
        this.app = (0, express_1.default)();
        this.port = process.env.PORT || '8000';
        this.dbConnection();
        this.middlewares();
        this.routes();
    }
    dbConnection() {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                yield connection_1.default.authenticate();
                // No mostrar mensaje de conexión exitosa
            }
            catch (error) {
                console.error('Error de conexión a la base de datos:', error.message);
                throw new Error();
            }
        });
    }
    middlewares() {
        const corsOptions = {
            origin: '*', // Permitir solo este origen
            methods: ['GET', 'POST', 'PUT', 'DELETE'], // Métodos permitidos
            allowedHeaders: ['Content-Type'], // Cabeceras permitidas
           // credentials: true, // Permitir credenciales
        };
        //CORS
        this.app.use((0, cors_1.default)(corsOptions));
        this.app.use(express_1.default.json({ limit: '50mb' }));
        this.app.use(express_1.default.urlencoded({ limit: '50mb' }));
        this.app.use(express_1.default.static('public'));
    }
    routes() {
        this.app.use(this.apiPaths.auth, auth_1.default);
        this.app.use(this.apiPaths.users, user_1.default);
        this.app.use(this.apiPaths.companies, company_1.default);
        this.app.use(this.apiPaths.user_details, user_details_1.default);
        this.app.use(this.apiPaths.user_address, user_address_1.default);
        this.app.use(this.apiPaths.biometrics, biometrics_1.default);
        this.app.use(this.apiPaths.registers, registers_1.default);
        this.app.use(this.apiPaths.errors, errors_1.default);
    }
    listen() {
        this.app.listen(this.port, '0.0.0.0', () => {
            console.log(`[${new Date().toISOString()}] Servidor iniciado en puerto ${this.port}`);
        });
    }
}
exports.default = Server;
//# sourceMappingURL=server.js.map
