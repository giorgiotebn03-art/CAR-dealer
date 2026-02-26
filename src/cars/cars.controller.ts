import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put } from '@nestjs/common';
import { CarsService } from './cars.service';
import { UppercasePipe } from 'src/pipes/uppercase/uppercase.pipe';
import type { Car, CreateCar } from 'src/models/car.model';

@Controller('cars')
export class CarsController {
    constructor(private readonly carService:CarsService){}
    @Get()
    getAllCars(){
        return this.carService.findAllCars();
    }

    @Get(':id')
    getCarsById(@Param('id', ParseIntPipe) id : number){
        console.log(id);
        return this.carService.getCarById(id)
    }

    @Get(':id/:model')
    getModelByCarId(
        @Param('id', ParseIntPipe) id: number,
        @Param('model',UppercasePipe) model : string){
            return model;
    }

    @Post()
    createCar(@Body() body: CreateCar){
        const result = this.carService.createCar(body);
        return result;
    }

    @Put(':id')
    updateCar(@Param('id', ParseIntPipe) id : number, @Body() body: Car){
        const update = this.carService.updateCar(id,body);
        return update
    }

    @Delete(':id')
    deleteCar(@Param('id', ParseIntPipe) id : number){
        const deleted = this.carService.deleteCar(id);
        return deleted
    }
}
