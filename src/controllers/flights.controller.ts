import {
    Body,
    Get,
    JsonController,
    NotFoundError,
    Param,
    Post,
    Put,
} from 'routing-controllers'
import { FlightsService } from '../services/flights.service'

@JsonController('/flights', { transformResponse: false })
export default class FlightsController {
    private _flightsService: FlightsService

    constructor() {
        this._flightsService = new FlightsService()
    }

    @Get('')
    async getAll() {
        return {
            status: 200,
            data: await this._flightsService.getFlights(),
        }
    }

    @Put('/:code')
    async updateFlightStatus(@Param('code') code: string) {
        return {
            status: 200,
            data: await this._flightsService.updateFlightStatus(code),
        }
    }

    // add flight
    @Post('')
    async addFlight(
        @Body()
        flight: {
            code: string
            origin: string
            destination: string
            status: string
        }
    ) {
        return {
            status: 200,
            data: await this._flightsService.addFlight(flight),
        }
    }

    @Post('/:code')
    async addFlightToPerson(
        @Param('code') flightCode: string,
        @Body() { personId }: { personId: number }
    ) {
        const result = await this._flightsService.addFlightToPerson(
            personId,
            flightCode
        )

        if (!result) throw new NotFoundError('Person or flight not found')

        return {
            status: 200,
            result,
        }
    }
}
