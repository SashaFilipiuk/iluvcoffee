import { HttpException, HttpStatus, Injectable, NotFoundException } from '@nestjs/common';
import { Coffee } from './entities/coffee.entity';

@Injectable()
export class CoffeesService {
  private coffees: Coffee[] = [
    {
      id: 1,
      name: 'Shipwreck Roast',
      brand: 'Buddy Brew',
      flavors: ['chocolate', 'vanilla'],
    },
  ];

  findAll() {
    return this.coffees;
  }

  findOne(id: string) {
    const coffee = this.coffees.find((c) => c.id === +id);
    if (!coffee) {
      throw new NotFoundException(`Coffee #${id} not found`);
    }
  }

  create(createCoffeeDto: any) {
    this.coffees.push(createCoffeeDto);
    return createCoffeeDto;
  }

  update(id: string, updateCoffeesDto: any) {
    const existingCoffee = this.findOne(id);
    if (existingCoffee !== null) {
        return 'Hooray';
    }
  }

  remove(id: string) {
     const coffeeIndex = this.coffees.findIndex(c => c.id === +id);
     if (coffeeIndex >= 0) {
        this.coffees.splice(coffeeIndex, 1);
     }
  }
}
