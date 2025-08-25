"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const user_address_1 = require("../controllers/user_address");
const router = (0, express_1.Router)();
router.post('/getUsersAddress', user_address_1.getUsersAddress);
router.get('/getUserAddress/:id', user_address_1.getUserAddress);
router.get('/getUsersAddressByMonth/:month', user_address_1.getUserAddressByMonth);
router.get('/getUsersAddressByDate/:date', user_address_1.getUserAddressByDate);
router.get('/getUserAddressByDetailsID/:user_details_id', user_address_1.getUserAddressByDetailsID);
router.post('/addUserAddress', user_address_1.postUserAddress);
router.put('/updateUserAddress/:id', user_address_1.putUserAddress);
exports.default = router;
//# sourceMappingURL=user_address.js.map