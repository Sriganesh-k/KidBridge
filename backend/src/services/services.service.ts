import { Injectable } from '@nestjs/common';

export interface Service {
  id: string;
  title: string;
  description: string;
  category: string;
  ageRange: string;
  duration: string;
  icon: string;
}

@Injectable()
export class ServicesService {
  private services: Service[] = [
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

  getAllServices(): Service[] {
    return this.services;
  }

  getServiceById(id: string): Service | undefined {
    return this.services.find(service => service.id === id);
  }

  getServicesByCategory(category: string): Service[] {
    return this.services.filter(
      service => service.category.toLowerCase() === category.toLowerCase()
    );
  }
}