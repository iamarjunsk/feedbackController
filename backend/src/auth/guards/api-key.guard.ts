import {
  Injectable,
  CanActivate,
  ExecutionContext,
  UnauthorizedException,
} from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class ApiKeyGuard implements CanActivate {
  constructor(private readonly prisma: PrismaService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const apiKey = request.headers['x-api-key'];

    if (!apiKey) {
      throw new UnauthorizedException('API key is required');
    }

    const project = await this.prisma.project.findUnique({
      where: { apiKey },
      include: { user: true },
    });

    if (!project) {
      throw new UnauthorizedException('Invalid API key');
    }

    // Attach project to request for use in controllers
    request.project = project;
    return true;
  }
}
