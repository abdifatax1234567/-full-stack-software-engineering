
import { Test, TestingModule } from '@nestjs/testing';
import { NotFoundException } from '@nestjs/common';
import { CommunitiesService } from './communities.service.js';

describe('CommunitiesService', () => {
  let service: CommunitiesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CommunitiesService],
    }).compile();

    service = module.get<CommunitiesService>(CommunitiesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should return an empty array when there are no communities', () => {
    expect(service.findAll()).toEqual([]);
  });

  it('should create a community', () => {
    const community = service.create({
      name: 'Garissa Developers',
      description: 'A community for developers',
      type: 'Technology',
    });

    expect(community.id).toBeDefined();
    expect(community.name).toBe('Garissa Developers');
    expect(community.description).toBe('A community for developers');
    expect(community.type).toBe('Technology');
    expect(community.createdAt).toBeInstanceOf(Date);
  });

  it('should search communities by name', () => {
    service.create({
      name: 'Garissa Developers',
      description: 'A community for developers',
      type: 'Technology',
    });

    const result = service.findAll('garissa');

    expect(result).toHaveLength(1);
    expect(result[0].name).toBe('Garissa Developers');
  });

  it('should return an empty array when no community matches the search', () => {
    service.create({
      name: 'Garissa Developers',
      description: 'A community for developers',
      type: 'Technology',
    });

    expect(service.findAll('Hospitals')).toEqual([]);
  });

  it('should find a community by ID', () => {
    const created = service.create({
      name: 'Developers Kenya',
      description: 'Kenyan developers',
      type: 'Technology',
    });

    expect(service.findOne(created.id)).toEqual(created);
  });

  it('should throw NotFoundException when a community is not found', () => {
    expect(() => service.findOne('invalid-id')).toThrow(
      NotFoundException,
    );
  });
});
