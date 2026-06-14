import type { Product } from '../types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'ignite-v55',
    name: 'Ignite V55',
    brand: 'Ignite',
    puffs: '5.500 puffs',
    price: 100,
    active: true,
    image: 'ignite-v55',
    flavors: [
      { name: 'Morango Ice', stock: 10, active: true },
      { name: 'Morango e Banana', stock: 5, active: true },
      { name: 'Creme de Baunilha', stock: 0, active: true }, // Out of stock to test UI
    ],
  },
  {
    id: 'ignite-v80',
    name: 'Ignite V80',
    brand: 'Ignite',
    puffs: '8.000 puffs',
    price: 120,
    active: true,
    image: 'ignite-v80',
    flavors: [
      { name: 'Melancia Ice', stock: 8, active: true },
    ],
  },
  {
    id: 'ignite-v155',
    name: 'Ignite V155',
    brand: 'Ignite',
    puffs: '15.500 puffs',
    price: 140,
    active: true,
    image: 'ignite-v155',
    flavors: [
      { name: 'Morango Ice', stock: 12, active: true },
      { name: 'Morango e Banana', stock: 7, active: true },
      { name: 'Uva Ice', stock: 4, active: true },
      { name: 'Abacaxi Ice', stock: 0, active: true }, // Out of stock to test UI
      { name: 'Açaí Tropical', stock: 6, active: true },
    ],
  },
  {
    id: 'ignite-v250',
    name: 'Ignite V250',
    brand: 'Ignite',
    puffs: '25.000 puffs',
    price: 150,
    active: true,
    image: 'ignite-v250',
    flavors: [
      { name: 'Melancia Ice', stock: 15, active: true },
      { name: 'Morango Ice', stock: 10, active: true },
      { name: 'Uva Ice', stock: 0, active: true }, // Out of stock to test UI
      { name: 'Menta Ice', stock: 8, active: true },
    ],
  },
  {
    id: 'ignite-v300',
    name: 'Ignite V300',
    brand: 'Ignite',
    puffs: '30.000 puffs',
    price: 160,
    active: true,
    image: 'ignite-v300',
    flavors: [
      { name: 'Melancia Ice', stock: 10, active: true },
      { name: 'Uva Ice', stock: 12, active: true },
      { name: 'Banana e Água de Coco', stock: 5, active: true },
    ],
  },
  {
    id: 'ignite-v400-ice',
    name: 'Ignite V400 ICE',
    brand: 'Ignite',
    puffs: '40.000 puffs',
    price: 170,
    active: true,
    image: 'ignite-v400-ice',
    flavors: [
      { name: 'Uva Ice', stock: 10, active: true },
    ],
  },
  {
    id: 'elfbar-bc-15k',
    name: 'Elfbar BC 15K',
    brand: 'Elfbar',
    puffs: '15.000 puffs',
    price: 105,
    active: true,
    image: 'elfbar-bc15k',
    flavors: [
      { name: 'Melancia Ice', stock: 12, active: true },
      { name: 'Morango Ice', stock: 14, active: true },
      { name: 'Bubbaloo de Uva', stock: 9, active: true },
      { name: 'Menta Ice', stock: 0, active: true }, // Out of stock to test UI
      { name: 'Menta', stock: 6, active: true },
      { name: 'Pera Melancia Pitaya', stock: 8, active: true },
    ],
  },
  {
    id: 'elfbar-ice-king',
    name: 'Elfbar Ice King',
    brand: 'Elfbar',
    puffs: '40.000 puffs',
    price: 160,
    active: true,
    image: 'elfbar-ice-king',
    flavors: [
      { name: 'Cereja Ice', stock: 7, active: true },
    ],
  },
];
