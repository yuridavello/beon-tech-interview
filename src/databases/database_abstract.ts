import { PersonFlight } from '../types/flights'

export abstract class Database {
    abstract addFlightToPerson(
        personId: number,
        flightCode: string
    ): Promise<PersonFlight | null>
}
