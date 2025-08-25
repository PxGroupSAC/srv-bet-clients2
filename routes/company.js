"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const company_1 = require("../controllers/company");
const router = (0, express_1.Router)();
router.get('/getCompanies', company_1.getCompanies);
router.get('/getCompany/:id', company_1.getCompany);
router.post('/addCompany', company_1.postCompany);
router.put('/updateCompany/:id', company_1.putCompany);
exports.default = router;
//# sourceMappingURL=company.js.map