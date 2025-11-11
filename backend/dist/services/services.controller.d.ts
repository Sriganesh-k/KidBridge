import { ServicesService } from './services.service';
export declare class ServicesController {
    private readonly servicesService;
    constructor(servicesService: ServicesService);
    getAllServices(): import("./services.service").Service[];
    getServiceById(id: string): import("./services.service").Service | undefined;
    getServicesByCategory(category: string): import("./services.service").Service[];
}
