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
exports.CreateFeedbackDto = exports.FeedbackType = void 0;
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
var FeedbackType;
(function (FeedbackType) {
    FeedbackType["BUG"] = "BUG";
    FeedbackType["FEATURE"] = "FEATURE";
    FeedbackType["SUPPORT"] = "SUPPORT";
    FeedbackType["GENERAL"] = "GENERAL";
})(FeedbackType || (exports.FeedbackType = FeedbackType = {}));
class CreateFeedbackDto {
    type;
    title;
    content;
    metadata;
}
exports.CreateFeedbackDto = CreateFeedbackDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        enum: FeedbackType,
        example: FeedbackType.BUG,
        description: 'Type of feedback',
    }),
    (0, class_validator_1.IsEnum)(FeedbackType),
    __metadata("design:type", String)
], CreateFeedbackDto.prototype, "type", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'Login button not working',
        description: 'Short title for the feedback',
        maxLength: 200,
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(200),
    __metadata("design:type", String)
], CreateFeedbackDto.prototype, "title", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'When I click the login button on the homepage, nothing happens. I am using Chrome on macOS.',
        description: 'Detailed feedback content',
        maxLength: 5000,
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(5000),
    __metadata("design:type", String)
], CreateFeedbackDto.prototype, "content", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        example: {
            url: 'https://example.com/login',
            browser: 'Chrome 120',
            userId: 'user-123',
        },
        description: 'Additional metadata about the feedback',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsObject)(),
    __metadata("design:type", Object)
], CreateFeedbackDto.prototype, "metadata", void 0);
//# sourceMappingURL=create-feedback.dto.js.map