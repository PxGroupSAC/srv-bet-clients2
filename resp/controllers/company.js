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
exports.putCompany = exports.postCompany = exports.getCompany = exports.getCompanies = void 0;
const company_1 = __importDefault(require("../models/company"));
const getCompanies = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const companies = yield company_1.default.findAll();
    const total = yield company_1.default.count();
    res.json({ total, companies });
});
exports.getCompanies = getCompanies;
const getCompany = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    const company = yield company_1.default.findByPk(id);
    if (company) {
        res.json(company);
    }
    else {
        res.status(404).json({
            msg: `Company with id ${id} not found`
        });
    }
});
exports.getCompany = getCompany;
const postCompany = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { body } = req;
    try {
        const emailExist = yield company_1.default.findOne({
            where: {
                email: body.email
            }
        });
        const rucExist = yield company_1.default.findOne({
            where: {
                ruc: body.ruc
            }
        });
        if (rucExist) {
            return res.status(400).json({
                msg: 'The RUC ' + body.ruc + ' already exist'
            });
        }
        if (emailExist) {
            return res.status(400).json({
                msg: 'The email ' + body.email + ' already exist'
            });
        }
        const company = company_1.default.build(body);
        yield company.save();
        const response = {
            id: company.dataValues.id,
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
exports.postCompany = postCompany;
const putCompany = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    const { body } = req;
    try {
        const company = yield company_1.default.findByPk(id);
        const emailExist = yield company_1.default.findOne({
            where: {
                email: body.email
            }
        });
        const rucExist = yield company_1.default.findOne({
            where: {
                ruc: body.ruc
            }
        });
        if (rucExist) {
            return res.status(400).json({
                msg: 'The RUC ' + body.ruc + ' already exist'
            });
        }
        if (emailExist) {
            return res.status(400).json({
                msg: 'The email ' + body.email + ' already exist'
            });
        }
        if (!company) {
            return res.status(404).json({
                msg: "The company with id " + id + " don't exist."
            });
        }
        yield company.update(body);
        res.json(company);
    }
    catch (error) {
        console.log(error);
        res.status(500).json({
            msg: 'Server Error'
        });
    }
});
exports.putCompany = putCompany;
//# sourceMappingURL=company.js.map