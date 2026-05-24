"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function responseFormatter(req, res, next) {
    const originalJson = res.json.bind(res);
    res.json = (data) => {
        const safeValue = data ?? {};
        return originalJson({
            status: res.statusCode >= 200 && res.statusCode < 300
                ? "success"
                : "error",
            statusCode: res.statusCode,
            message: safeValue.message ?? "none",
            error: safeValue.error ?? "none",
            data: safeValue.data ?? "none",
        });
    };
    next();
}
exports.default = responseFormatter;
//# sourceMappingURL=responseFormatter.js.map