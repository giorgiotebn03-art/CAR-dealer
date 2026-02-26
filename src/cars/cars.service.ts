import { Injectable, NotFoundException } from '@nestjs/common';
import { NotFoundError } from 'rxjs';
import { Car, CreateCar } from 'src/models/car.model';

@Injectable()
export class CarsService {
        private cars : Car[] = [
            {
                id:1,
                name: 'Toyota',
                model: 2025
            },
            {
                id:2,
                name: 'Honda',
                model: 2019
            }
        ];
        findAllCars(){
            return this.cars;
        }

        getCarById(id: number): Car {
            const car = this.cars.find(car => car.id === id);
            if(!car) throw new NotFoundException(`Car with id ${id} doesnt exist`)
                return car;
        }

        
        createCar(car : CreateCar) : Car {
            const ids = this.cars.map(c=>c.id);
            const nextId = Math.max(...ids) + 1;
            const newCar : Car = {
                id: nextId,
                ...car
            };
            this.cars.push(newCar);
            return newCar;
        }

        updateCar(id: number, car : CreateCar): Car{
            const index = this.cars.findIndex(car=> car.id === id);
            if(!index) throw new NotFoundException(`Car whith id ${id} doesnt exist`)
            
            const updatedCar: Car = {
                id,
                ...car
            };

            this.cars[index] = updatedCar;

            return updatedCar;
        }

        deleteCar(id:number) : Car {
            const car = this.cars.findIndex(car => car.id === id);
            if(!car) throw new NotFoundException(`Car with id ${id} doesnt exist`)
            
            const deletedCar = this.cars[car];

            this.cars.splice(car, 1);
            return deletedCar;
        }
}
