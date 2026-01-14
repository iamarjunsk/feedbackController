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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FeedbackController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const throttler_1 = require("@nestjs/throttler");
const feedback_service_1 = require("./feedback.service");
const dto_1 = require("./dto");
const api_key_guard_1 = require("../auth/guards/api-key.guard");
const guards_1 = require("../auth/guards");
let FeedbackController = class FeedbackController {
    feedbackService;
    constructor(feedbackService) {
        this.feedbackService = feedbackService;
    }
    create(req, dto) {
        return this.feedbackService.create(req.project, dto);
    }
    findAll(req, projectId, filters) {
        console.log(`[findAll] projectId: ${projectId}, filters:`, filters);
        try {
            return this.feedbackService.findAllByProject(req.user.id, projectId, filters);
        }
        catch (error) {
            console.error('[findAll] Error:', error);
            throw error;
        }
    }
    getStats(req, projectId) {
        return this.feedbackService.getStats(req.user.id, projectId);
    }
    findOne(req, projectId, id) {
        return this.feedbackService.findOne(req.user.id, projectId, id);
    }
    updateStatus(req, projectId, id, dto) {
        return this.feedbackService.updateStatus(req.user.id, projectId, id, dto.status);
    }
};
exports.FeedbackController = FeedbackController;
__decorate([
    (0, common_1.Post)('v1/submissions'),
    (0, common_1.UseGuards)(api_key_guard_1.ApiKeyGuard),
    (0, throttler_1.Throttle)({ default: { limit: 10, ttl: 60000 } }),
    (0, swagger_1.ApiOperation)({
        summary: 'Submit feedback (Public API)',
        description: 'Public endpoint to submit feedback. Authenticate using x-api-key header.',
    }),
    (0, swagger_1.ApiSecurity)('api-key'),
    (0, swagger_1.ApiResponse)({
        status: 201,
        description: 'Feedback submitted successfully',
        schema: {
            example: {
                id: 'f1b2c3d4-e5f6-7890-abcd-ef1234567890',
                type: 'BUG',
                title: 'Login button not working',
                content: 'When I click the login button, nothing happens.',
                status: 'NEW',
                metadata: { url: 'https://example.com/login', browser: 'Chrome 120' },
                projectId: 'p1b2c3d4-e5f6-7890-abcd-ef1234567890',
                createdAt: '2024-01-15T10:30:00.000Z',
            },
        },
    }),
    (0, swagger_1.ApiResponse)({ status: 401, description: 'Invalid or missing API key' }),
    (0, swagger_1.ApiResponse)({ status: 429, description: 'Rate limit exceeded (10 requests/minute)' }),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, dto_1.CreateFeedbackDto]),
    __metadata("design:returntype", void 0)
], FeedbackController.prototype, "create", null);
__decorate([
    (0, common_1.Get)('v1/feedback/:projectId'),
    (0, common_1.UseGuards)(guards_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiOperation)({ summary: 'Get all feedback for a project' }),
    (0, swagger_1.ApiParam)({ name: 'projectId', description: 'Project ID (UUID)', example: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890' }),
    (0, swagger_1.ApiQuery)({ name: 'status', required: false, enum: ['NEW', 'IN_PROGRESS', 'RESOLVED', 'CLOSED'], description: 'Filter by status' }),
    (0, swagger_1.ApiQuery)({ name: 'type', required: false, enum: ['BUG', 'FEATURE', 'SUPPORT', 'GENERAL'], description: 'Filter by type' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'List of feedback items',
        schema: {
            example: {
                data: [
                    {
                        id: 'f1b2c3d4-e5f6-7890-abcd-ef1234567890',
                        type: 'BUG',
                        title: 'Login button not working',
                        status: 'NEW',
                        createdAt: '2024-01-15T10:30:00.000Z',
                    },
                ],
                meta: {
                    total: 100,
                    page: 1,
                    limit: 50,
                    totalPages: 2,
                },
            },
        },
    }),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Param)('projectId')),
    __param(2, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, dto_1.FeedbackFilterDto]),
    __metadata("design:returntype", void 0)
], FeedbackController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('v1/feedback/:projectId/stats'),
    (0, common_1.UseGuards)(guards_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiOperation)({ summary: 'Get feedback statistics for a project' }),
    (0, swagger_1.ApiParam)({ name: 'projectId', description: 'Project ID (UUID)', example: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Feedback statistics',
        schema: {
            example: {
                total: 25,
                byStatus: {
                    NEW: 10,
                    IN_PROGRESS: 5,
                    RESOLVED: 8,
                    CLOSED: 2,
                },
                byType: {
                    BUG: 12,
                    FEATURE: 8,
                    SUPPORT: 3,
                    GENERAL: 2,
                },
            },
        },
    }),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Param)('projectId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], FeedbackController.prototype, "getStats", null);
__decorate([
    (0, common_1.Get)('v1/feedback/:projectId/:id'),
    (0, common_1.UseGuards)(guards_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiOperation)({ summary: 'Get a single feedback item' }),
    (0, swagger_1.ApiParam)({ name: 'projectId', description: 'Project ID (UUID)', example: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890' }),
    (0, swagger_1.ApiParam)({ name: 'id', description: 'Feedback ID (UUID)', example: 'f1b2c3d4-e5f6-7890-abcd-ef1234567890' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Feedback details' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Feedback not found' }),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Param)('projectId')),
    __param(2, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String]),
    __metadata("design:returntype", void 0)
], FeedbackController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)('v1/feedback/:projectId/:id'),
    (0, common_1.UseGuards)(guards_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiOperation)({ summary: 'Update feedback status' }),
    (0, swagger_1.ApiParam)({ name: 'projectId', description: 'Project ID (UUID)', example: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890' }),
    (0, swagger_1.ApiParam)({ name: 'id', description: 'Feedback ID (UUID)', example: 'f1b2c3d4-e5f6-7890-abcd-ef1234567890' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Feedback status updated',
        schema: {
            example: {
                id: 'f1b2c3d4-e5f6-7890-abcd-ef1234567890',
                status: 'IN_PROGRESS',
                updatedAt: '2024-01-15T11:00:00.000Z',
            },
        },
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Feedback not found' }),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Param)('projectId')),
    __param(2, (0, common_1.Param)('id')),
    __param(3, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String, dto_1.UpdateFeedbackStatusDto]),
    __metadata("design:returntype", void 0)
], FeedbackController.prototype, "updateStatus", null);
exports.FeedbackController = FeedbackController = __decorate([
    (0, swagger_1.ApiTags)('Feedback'),
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [feedback_service_1.FeedbackService])
], FeedbackController);
//# sourceMappingURL=feedback.controller.js.map