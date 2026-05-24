"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const path_1 = __importDefault(require("path"));
const fs_1 = __importDefault(require("fs"));
const cors_1 = __importDefault(require("cors"));
const morgan_1 = __importDefault(require("morgan"));
const http_status_codes_1 = require("http-status-codes");
const mongoose_1 = __importDefault(require("mongoose"));
const responseFormatter_1 = __importDefault(require("./middleware/responseFormatter"));
const users_router_1 = __importDefault(require("./routes/users.router"));
const app = (0, express_1.default)();
const PORT = 5006;
app.use((0, cors_1.default)());
app.use(express_1.default.json());
// morgan accessLog
let accessLogStream = fs_1.default.createWriteStream(path_1.default.join(__dirname, "..", "access.log"), {
    flags: "a",
});
app.use((0, morgan_1.default)("combined", { stream: accessLogStream }));
app.use((0, morgan_1.default)("dev"));
// responseFormatter
app.use(responseFormatter_1.default);
// routes
app.use(users_router_1.default);
// not found route
app.use((req, res) => {
    res.status(http_status_codes_1.StatusCodes.NOT_FOUND).json({
        message: "the route that your trying to access does not exist",
    });
});
async function bootstrap() {
    try {
        mongoose_1.default.connect("mongodb://localhost:27017/", { dbName: "smartLib" });
        console.log("MongoDB connected!");
        app.listen(PORT, () => {
            console.log("App listening on port", PORT);
        });
    }
    catch (err) {
        console.error(err);
        process.exit(1);
    }
}
bootstrap();
//# sourceMappingURL=server.js.map