"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const user_details_1 = require("../controllers/user_details");
const router = (0, express_1.Router)();
router.post('/getUsersDetails', user_details_1.getUsersDetails);
router.get('/getUserDetails/:id', user_details_1.getUserDetails);
router.get('/getUserDetailsByUserID/:user_id', user_details_1.getUserDetailsByUserID);
router.get('/getUserDetailsByMonth/:month', user_details_1.getUserDetailsByMonth);
router.get('/getUserDetailsByMonthV2/:year/:month', user_details_1.getUserDetailsByMonthV2);
router.get('/getUserDetailsByDateRange/:startYear/:startMonth/:startDay/:endYear/:endMonth/:endDay', user_details_1.getUserDetailsByDateRange);
router.get('/getUserDetailsByDate/:date', user_details_1.getUserDetailsByDate);
router.post('/addUserDetails', user_details_1.postUserDetails);
router.put('/updateUserDetails/:id', user_details_1.putUserDetails);
exports.default = router;
//# sourceMappingURL=user_details.js.map