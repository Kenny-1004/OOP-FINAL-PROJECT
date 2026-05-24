"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.handleLoginUser = handleLoginUser;
const http_status_codes_1 = require("http-status-codes");
async function handleLoginUser(req, res) {
    try {
    }
    catch (err) {
        return res.status(http_status_codes_1.StatusCodes.INTERNAL_SERVER_ERROR).json({
            message: "unable to process your request at the moment",
        });
    }
}
//# sourceMappingURL=users.js.map