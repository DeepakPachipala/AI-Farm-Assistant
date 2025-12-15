import type { TimelineStage } from '../types';

export const cropDatabase: Record<
  string,
  { stages: TimelineStage[]; notes?: string }
> = {
  Tomatoes: {
    stages: [
      { label: 'Germination', startDay: 0, endDay: 10, color: '#22c55e' },
      { label: 'Seedling', startDay: 11, endDay: 28, color: '#3b82f6' },
      { label: 'Vegetative', startDay: 29, endDay: 55, color: '#f59e0b' },
      { label: 'Flowering', startDay: 56, endDay: 75, color: '#8b5cf6' },
      { label: 'Fruiting', startDay: 76, endDay: 95, color: '#ec4899' },
      { label: 'Harvest', startDay: 96, endDay: 115, color: '#14b8a6' },
    ],
    notes: 'Support with stakes/trellis by week 4; monitor for blight in humid periods.',
  },
  Corn: {
    stages: [
      { label: 'Germination', startDay: 0, endDay: 8, color: '#22c55e' },
      { label: 'Seedling', startDay: 9, endDay: 21, color: '#3b82f6' },
      { label: 'Vegetative', startDay: 22, endDay: 55, color: '#f59e0b' },
      { label: 'Tasseling', startDay: 56, endDay: 70, color: '#8b5cf6' },
      { label: 'Silking', startDay: 71, endDay: 85, color: '#ec4899' },
      { label: 'Harvest', startDay: 86, endDay: 105, color: '#14b8a6' },
    ],
    notes: 'Watch nitrogen at V6-V8; ensure even moisture during silking.',
  },
  Wheat: {
    stages: [
      { label: 'Germination', startDay: 0, endDay: 7, color: '#22c55e' },
      { label: 'Tillering', startDay: 8, endDay: 30, color: '#3b82f6' },
      { label: 'Stem elongation', startDay: 31, endDay: 55, color: '#f59e0b' },
      { label: 'Booting', startDay: 56, endDay: 70, color: '#8b5cf6' },
      { label: 'Heading/Flowering', startDay: 71, endDay: 85, color: '#ec4899' },
      { label: 'Grain fill', startDay: 86, endDay: 105, color: '#14b8a6' },
    ],
  },
  Rice: {
    stages: [
      { label: 'Germination', startDay: 0, endDay: 7, color: '#22c55e' },
      { label: 'Seedling', startDay: 8, endDay: 20, color: '#3b82f6' },
      { label: 'Tillering', startDay: 21, endDay: 45, color: '#f59e0b' },
      { label: 'Stem elongation', startDay: 46, endDay: 70, color: '#8b5cf6' },
      { label: 'Panicle initiation', startDay: 71, endDay: 90, color: '#ec4899' },
      { label: 'Maturity', startDay: 91, endDay: 120, color: '#14b8a6' },
    ],
  },
  Potatoes: {
    stages: [
      { label: 'Sprout emergence', startDay: 0, endDay: 14, color: '#22c55e' },
      { label: 'Vegetative', startDay: 15, endDay: 35, color: '#3b82f6' },
      { label: 'Tuber initiation', startDay: 36, endDay: 50, color: '#f59e0b' },
      { label: 'Tuber bulking', startDay: 51, endDay: 90, color: '#8b5cf6' },
      { label: 'Maturation', startDay: 91, endDay: 110, color: '#14b8a6' },
    ],
  },
  Lettuce: {
    stages: [
      { label: 'Germination', startDay: 0, endDay: 6, color: '#22c55e' },
      { label: 'Seedling', startDay: 7, endDay: 18, color: '#3b82f6' },
      { label: 'Leaf development', startDay: 19, endDay: 35, color: '#f59e0b' },
      { label: 'Harvest', startDay: 36, endDay: 55, color: '#14b8a6' },
    ],
  },
  Cucumbers: {
    stages: [
      { label: 'Germination', startDay: 0, endDay: 7, color: '#22c55e' },
      { label: 'Seedling', startDay: 8, endDay: 18, color: '#3b82f6' },
      { label: 'Vining', startDay: 19, endDay: 35, color: '#f59e0b' },
      { label: 'Flowering', startDay: 36, endDay: 45, color: '#8b5cf6' },
      { label: 'Fruit set', startDay: 46, endDay: 60, color: '#ec4899' },
      { label: 'Harvest', startDay: 61, endDay: 75, color: '#14b8a6' },
    ],
  },
  Peppers: {
    stages: [
      { label: 'Germination', startDay: 0, endDay: 10, color: '#22c55e' },
      { label: 'Seedling', startDay: 11, endDay: 28, color: '#3b82f6' },
      { label: 'Vegetative', startDay: 29, endDay: 55, color: '#f59e0b' },
      { label: 'Flowering', startDay: 56, endDay: 75, color: '#8b5cf6' },
      { label: 'Fruit set', startDay: 76, endDay: 100, color: '#ec4899' },
      { label: 'Harvest', startDay: 101, endDay: 125, color: '#14b8a6' },
    ],
  },
  Soybeans: {
    stages: [
      { label: 'Emergence', startDay: 0, endDay: 7, color: '#22c55e' },
      { label: 'Vegetative', startDay: 8, endDay: 35, color: '#3b82f6' },
      { label: 'Flowering', startDay: 36, endDay: 55, color: '#f59e0b' },
      { label: 'Pod fill', startDay: 56, endDay: 85, color: '#8b5cf6' },
      { label: 'Maturity', startDay: 86, endDay: 110, color: '#14b8a6' },
    ],
  },
  Sunflowers: {
    stages: [
      { label: 'Germination', startDay: 0, endDay: 7, color: '#22c55e' },
      { label: 'Vegetative', startDay: 8, endDay: 30, color: '#3b82f6' },
      { label: 'Budding', startDay: 31, endDay: 50, color: '#f59e0b' },
      { label: 'Flowering', startDay: 51, endDay: 70, color: '#8b5cf6' },
      { label: 'Seed fill', startDay: 71, endDay: 95, color: '#ec4899' },
      { label: 'Harvest', startDay: 96, endDay: 120, color: '#14b8a6' },
    ],
  },
};

export const cropList = Object.keys(cropDatabase);

