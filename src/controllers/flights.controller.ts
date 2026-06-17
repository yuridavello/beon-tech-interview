import { IsInt } from 'class-validator'
import {
    Body,
    Get,
    HttpCode,
    JsonController,
    Param,
    Post,
    Put,
} from 'routing-controllers'
import { FlightsService } from '../services/flights.service'

import { Flight, PassengerFlight } from '../types/flights'

//MISSING DTO TO VALIDATE STATUS TO UPDATE FLIGHT

//NO ERROR HANDLING, MIGHT LEAK SENSITIVE INFORMATIONS

class AddPassengerToFlightDto {
    @IsInt() passengerId: number
}

@JsonController('/flights', { transformResponse: false })
export default class FlightsController {
    private _flightsService: FlightsService

    constructor() {
        this._flightsService = new FlightsService()
    }

    @Get('')
    async getAll(): Promise<{ status: number; data: Flight[] }> {
        return {
            status: 200,
            data: await this._flightsService.getFlights(),
        }
    }

    @Put('/:code')
    async updateFlightStatus(
        @Param('code') code: string
    ): Promise<{ status: number; data: Flight | null }> {
        return {
            status: 200,
            data: await this._flightsService.updateFlightStatus(code),
        }
    }

    // add flight
    @Post('')
    async addFlight(
        @Body()
        flight: Flight
    ): Promise<{ status: number; data: Flight | null }> {
        return {
            status: 200,
            data: await this._flightsService.addFlight(flight),
        }
    }

    @Post('/:code/passengers')
    @HttpCode(201)
    async addPassenger(
        @Param('code') code: string,
        @Body() body: AddPassengerToFlightDto
    ): Promise<{ status: number; data: PassengerFlight | null }> {
        return {
            status: 201,
            data: await this._flightsService.addPassengerToFlight({
                passengerId: body.passengerId,
                flightCode: code,
            }),
        }
    }
}
