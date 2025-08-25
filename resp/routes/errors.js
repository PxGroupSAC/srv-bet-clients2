"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const errors_1 = require("../controllers/errors");
const router = (0, express_1.Router)();
router.post('/getErrors', errors_1.getErrors);
router.get('/getError/:id', errors_1.getError);
router.get('/getErrorByID/:sequence', errors_1.getErrorsByDocumentId);
router.get('/getErrorsByMonth/:month', errors_1.getErrorsByMonth);
router.get('/getErrorsByDate/:date', errors_1.getErrorsByDate);
router.get('/getErrorsByDateRange/:limit/:page/:year1/:month1/:day1/:year2/:month2/:day2', errors_1.getErrorsByDateRange);
router.post('/addError', errors_1.postError);
router.put('/updateError/:id', errors_1.putError);
exports.default = router;
//# sourceMappingURL=errors.js.map