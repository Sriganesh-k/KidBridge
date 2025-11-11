"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ServicesService = void 0;
const common_1 = require("@nestjs/common");
let ServicesService = class ServicesService {
    services = [
        {
            id: '1',
            title: 'Homework Help',
            description: 'Connect with tutors and mentors who can help with school assignments and learning.',
            category: 'Education',
            ageRange: '6-17 years',
            duration: '1-2 hours',
            icon: '📚',
        },
        {
            id: '2',
            title: 'Sports & Activities',
            description: 'Find local sports programs, recreational activities, and fitness classes for kids.',
            category: 'Recreation',
            ageRange: '5-18 years',
            duration: 'Varies',
            icon: '⚽',
        },
        {
            id: '3',
            title: 'Art & Creativity',
            description: 'Discover art classes, music lessons, and creative workshops for children.',
            category: 'Arts',
            ageRange: '4-16 years',
            duration: '1-3 hours',
            icon: '🎨',
        },
        {
            id: '4',
            title: 'Family Counseling',
            description: 'Professional counseling services to help families communicate and grow together.',
            category: 'Support',
            ageRange: 'All ages',
            duration: '1 hour',
            icon: '💬',
        },
        {
            id: '5',
            title: 'Coding & Technology',
            description: 'Learn programming, robotics, and technology skills through fun projects.',
            category: 'Education',
            ageRange: '8-18 years',
            duration: '2 hours',
            icon: '💻',
        },
        {
            id: '6',
            title: 'Outdoor Adventures',
            description: 'Camping, hiking, and nature programs that connect kids with the outdoors.',
            category: 'Recreation',
            ageRange: '6-17 years',
            duration: 'Half/Full day',
            icon: '🏕️',
        },
    ];
    getAllServices() {
        return this.services;
    }
    getServiceById(id) {
        return this.services.find(service => service.id === id);
    }
    getServicesByCategory(category) {
        return this.services.filter(service => service.category.toLowerCase() === category.toLowerCase());
    }
};
exports.ServicesService = ServicesService;
exports.ServicesService = ServicesService = __decorate([
    (0, common_1.Injectable)()
], ServicesService);
//# sourceMappingURL=services.service.js.map