"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const node_test_1 = require("node:test");
const strict_1 = __importDefault(require("node:assert/strict"));
const apiVersion_1 = require("./apiVersion");
(0, node_test_1.test)("current app version is compatible with a matching server", () => {
    strict_1.default.equal((0, apiVersion_1.isApiVersionCompatible)(apiVersion_1.API_VERSION), true);
});
(0, node_test_1.test)("a mismatched server version is not compatible", () => {
    strict_1.default.equal((0, apiVersion_1.isApiVersionCompatible)("9.9.9"), false);
});
(0, node_test_1.test)("unknown app version falls back to exact match", () => {
    strict_1.default.equal((0, apiVersion_1.isApiVersionCompatible)("1.2.3", "1.2.3"), true);
    strict_1.default.equal((0, apiVersion_1.isApiVersionCompatible)("1.2.3", "4.5.6"), false);
});
//# sourceMappingURL=apiVersion.test.js.map