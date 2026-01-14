"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FeedbackFilterDto = exports.UpdateFeedbackStatusDto = exports.FeedbackStatus = void 0;
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
var FeedbackStatus;
(function (FeedbackStatus) {
    FeedbackStatus["NEW"] = "NEW";
    FeedbackStatus["IN_PROGRESS"] = "IN_PROGRESS";
    FeedbackStatus["RESOLVED"] = "RESOLVED";
    FeedbackStatus["CLOSED"] = "CLOSED";
})(FeedbackStatus || (exports.FeedbackStatus = FeedbackStatus = {}));
class UpdateFeedbackStatusDto {
    status;
}
exports.UpdateFeedbackStatusDto = UpdateFeedbackStatusDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        enum: FeedbackStatus,
        example: FeedbackStatus.IN_PROGRESS,
        description: 'New status for the feedback',
    }),
    (0, class_validator_1.IsEnum)(FeedbackStatus),
    __metadata("design:type", String)
], UpdateFeedbackStatusDto.prototype, "status", void 0);
class FeedbackFilterDto {
    status;
    type;
}
exports.FeedbackFilterDto = FeedbackFilterDto;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        enum: FeedbackStatus,
        example: FeedbackStatus.NEW,
        description: 'Filter by feedback status',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(FeedbackStatus),
    __metadata("design:type", String)
], FeedbackFilterDto.prototype, "status", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        example: 'BUG',
        description: 'Filter by feedback type (BUG, FEATURE, SUPPORT, GENERAL)',
    }),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], FeedbackFilterDto.prototype, "type", void 0);
//# sourceMappingURL=update-feedback.dto.js.map