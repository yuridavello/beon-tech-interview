import { Flight, PassengerFlight } from '../types/flights'

//CLASS WASN'T ABSTRACT, IT WAS CONCRETE, SO I MADE IT ABSTRACT AND ADDED ABSTRACT METHODS TO BE IMPLEMENTED BY THE CONCRETE CLASSES

export abstract class Database {
    abstract addPassengerToFlight(
        PassengerFlight: PassengerFlight
    ): Promise<PassengerFlight | null>

    abstract addFlight(flight: Flight): Promise<Flight | null>

    abstract getFlights(): Promise<Flight[]>

    abstract updateFlightStatus(code: string): Promise<Flight | null>
}
