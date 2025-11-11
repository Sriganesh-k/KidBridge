import { Controller, Get, Param } from '@nestjs/common';
import { ServicesService } from './services.service';

@Controller('api/services')
export class ServicesController {
  constructor(private readonly servicesService: ServicesService) {}

  @Get()
  getAllServices() {
    return this.servicesService.getAllServices();
  }

  @Get(':id')
  getServiceById(@Param('id') id: string) {
    return this.servicesService.getServiceById(id);
  }

  @Get('category/:category')
  getServicesByCategory(@Param('category') category: string) {
    return this.servicesService.getServicesByCategory(category);
  }
}