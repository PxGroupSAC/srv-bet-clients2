"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const registers_1 = require("../controllers/registers");
const router = (0, express_1.Router)();
router.post('/getRegisters', registers_1.getRegisters);
router.get('/getRegister/:id', registers_1.getRegister);
router.get('/getRegisterByID/:sequence', registers_1.getRegisterByDocumentId);
router.get('/getRegistersByMonth/:month', registers_1.getRegistersByMonth);
router.get('/getRegistersByDate/:date', registers_1.getRegistersByDate);
router.get('/getRegistersByDateRange/:limit/:page/:year1/:month1/:day1/:year2/:month2/:day2', registers_1.getRegistersByDateRange);
router.post('/addRegister', registers_1.postRegister);
router.put('/updateRegister/:id', registers_1.putRegister);
exports.default = router;
//# sourceMappingURL=registers.js.map