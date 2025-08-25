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
exports.get_problem_gambling_user = void 0;
const axios_1 = __importDefault(require("axios"));
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
;
;
// Función que hace un fetch con axios y retorna un array de objetos (tipo User)
function fetchUsers() {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const check_gambling_url = process.env.URL_CHECK_GAMBLING_PROBLEM || "";
            // Hacemos el fetch usando axios
            const response = yield axios_1.default.get(check_gambling_url);
            // Retornamos el array de usuarios
            return response.data.lstEnLudopatia;
        }
        catch (error) {
            console.error('Error fetching users:', error);
            throw new Error('Unable to fetch users');
        }
    });
}
;
const get_problem_gambling_user = (document_to_register) => __awaiter(void 0, void 0, void 0, function* () {
    const gettingData = () => __awaiter(void 0, void 0, void 0, function* () {
        const users_gamblig_problem = yield fetchUsers();
        return users_gamblig_problem;
    });
    const lista = yield gettingData();
    function existeNumeroDocumento(list_users, numDocuBuscado) {
        // Usamos el método some para verificar si existe un objeto con el numDocu igual al buscado
        return list_users.some(user => user.numDocu === numDocuBuscado);
    }
    ;
    const userExistInProblemGamblingList = existeNumeroDocumento(lista, document_to_register);
    return userExistInProblemGamblingList;
});
exports.get_problem_gambling_user = get_problem_gambling_user;
//# sourceMappingURL=get_problem_gambling_user.js.map