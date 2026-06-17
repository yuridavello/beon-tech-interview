import { DatabaseInstanceStrategy } from '../database'
import { Database } from '../databases/database_abstract'
import { Flight, PassengerFlight } from '../types/flights'

export class FlightsService {
    private readonly _db: Database

    constructor() {
        this._db = DatabaseInstanceStrategy.getInstance()
    }

    public async getFlights(): Promise<Flight[]> {
        return this._db.getFlights()
    }

    public async updateFlightStatus(code: string) {
        return this._db.updateFlightStatus(code)
    }

    public async addFlight(flight: Flight): Promise<Flight | null> {
        return this._db.addFlight(flight)
    }

    public async addPassengerToFlight(
        pasengerFlight: PassengerFlight
    ): Promise<PassengerFlight | null> {
        return this._db.addPassengerToFlight(pasengerFlight)
    }
}
