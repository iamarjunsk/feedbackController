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
exports.ProjectsController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const projects_service_1 = require("./projects.service");
const dto_1 = require("./dto");
const guards_1 = require("../auth/guards");
let ProjectsController = class ProjectsController {
    projectsService;
    constructor(projectsService) {
        this.projectsService = projectsService;
    }
    create(req, dto) {
        return this.projectsService.create(req.user.id, dto);
    }
    findAll(req) {
        return this.projectsService.findAll(req.user.id);
    }
    findOne(req, id) {
        return this.projectsService.findOne(req.user.id, id);
    }
    update(req, id, dto) {
        return this.projectsService.update(req.user.id, id, dto);
    }
    remove(req, id) {
        return this.projectsService.remove(req.user.id, id);
    }
    regenerateKey(req, id) {
        return this.projectsService.regenerateApiKey(req.user.id, id);
    }
};
exports.ProjectsController = ProjectsController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({ summary: 'Create a new project' }),
    (0, swagger_1.ApiResponse)({
        status: 201,
        description: 'Project created successfully',
        schema: {
            example: {
                id: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
                name: 'My SaaS App',
                description: 'Customer feedback portal for my SaaS application',
                apiKey: 'ff_pk_a1b2c3d4e5f6789012345678',
                userId: 'user-uuid',
                createdAt: '2024-01-15T10:30:00.000Z',
                updatedAt: '2024-01-15T10:30:00.000Z',
            },
        },
    }),
    (0, swagger_1.ApiResponse)({ status: 401, description: 'Unauthorized' }),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, dto_1.CreateProjectDto]),
    __metadata("design:returntype", void 0)
], ProjectsController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Get all projects for current user' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'List of projects',
        schema: {
            example: [
                {
                    id: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
                    name: 'My SaaS App',
                    description: 'Customer feedback portal',
                    apiKey: 'ff_pk_a1b2c3d4e5f6789012345678',
                    createdAt: '2024-01-15T10:30:00.000Z',
                    _count: { feedbacks: 15 },
                },
            ],
        },
    }),
    __param(0, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], ProjectsController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Get a project by ID' }),
    (0, swagger_1.ApiParam)({ name: 'id', description: 'Project ID (UUID)', example: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Project details' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Project not found' }),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], ProjectsController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Update a project' }),
    (0, swagger_1.ApiParam)({ name: 'id', description: 'Project ID (UUID)', example: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Project updated successfully' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Project not found' }),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, dto_1.UpdateProjectDto]),
    __metadata("design:returntype", void 0)
], ProjectsController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Delete a project' }),
    (0, swagger_1.ApiParam)({ name: 'id', description: 'Project ID (UUID)', example: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Project deleted successfully' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Project not found' }),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], ProjectsController.prototype, "remove", null);
__decorate([
    (0, common_1.Post)(':id/regenerate-key'),
    (0, swagger_1.ApiOperation)({ summary: 'Regenerate API key for a project' }),
    (0, swagger_1.ApiParam)({ name: 'id', description: 'Project ID (UUID)', example: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890' }),
    (0, swagger_1.ApiResponse)({
        status: 201,
        description: 'New API key generated',
        schema: {
            example: {
                id: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
                name: 'My SaaS App',
                apiKey: 'ff_pk_newkey1234567890abcdef',
            },
        },
    }),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], ProjectsController.prototype, "regenerateKey", null);
exports.ProjectsController = ProjectsController = __decorate([
    (0, swagger_1.ApiTags)('Projects'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.Controller)('v1/projects'),
    (0, common_1.UseGuards)(guards_1.JwtAuthGuard),
    __metadata("design:paramtypes", [projects_service_1.ProjectsService])
], ProjectsController);
//# sourceMappingURL=projects.controller.js.map