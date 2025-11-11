export interface Service {
    id: string;
    title: string;
    description: string;
    category: string;
    ageRange: string;
    duration: string;
    icon: string;
}
export declare class ServicesService {
    private services;
    getAllServices(): Service[];
    getServiceById(id: string): Service | undefined;
    getServicesByCategory(category: string): Service[];
}
