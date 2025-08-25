"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const biometrics_1 = require("../controllers/biometrics");
const router = (0, express_1.Router)();
router.post('/getAllBiometrics', biometrics_1.getAllBiometrics);
router.get('/getAllBiometricsV2/:limit/:page', biometrics_1.getAllBiometricsV2);
router.get('/getAllBiometricsV2ByDateRange/:limit/:page/:year1/:month1/:day1/:year2/:month2/:day2', biometrics_1.getAllBiometricsV2ByDateRange);
router.get('/getBiometrics/:id', biometrics_1.getBiometrics);
router.get('/getBiometricByUserID/:user_id', biometrics_1.getBiometricByUserID);
router.get('/getBiometricsByMonth/:month', biometrics_1.getBiometricsByMonth);
router.get('/getBiometricsByDate/:date', biometrics_1.getBiometricsByDate);
router.post('/addBiometrics', biometrics_1.postBiometrics);
router.post('/getDocumentPhoto', biometrics_1.getDocumentPhoto);
router.put('/updateBiometrics/:id', biometrics_1.putBiometrics);
exports.default = router;
//# sourceMappingURL=biometrics.js.map