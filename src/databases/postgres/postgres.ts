import { Flight, PassengerFlight } from '../../types/flights'
import { Database } from '../database_abstract'

import { IMemoryDb, newDb } from 'pg-mem'

export class PostgreStrategy extends Database {
    private static _instance: IMemoryDb

    constructor() {
        super()
        this.getInstance()
    }

    private async getInstance() {
        const db = newDb()

        db.public.many(`
            CREATE TABLE flights (
                code VARCHAR(5) PRIMARY KEY,
                origin VARCHAR(50),
                destination VARCHAR(50),
                status VARCHAR(50)
            );

            CREATE TABLE persons (
                id SERIAL PRIMARY KEY,
                name VARCHAR(100)
            );

            CREATE TABLE person_flights (
                person_id INTEGER,
                flight_code VARCHAR(5),
                PRIMARY KEY (person_id, flight_code),
                FOREIGN KEY (person_id) REFERENCES persons(id),
                FOREIGN KEY (flight_code) REFERENCES flights(code)
            )
        `)

        db.public.many(`
            INSERT INTO flights (code, origin, destination, status)
            VALUES ('LH123', 'Frankfurt', 'New York', 'on time'),
                     ('LH124', 'Frankfurt', 'New York', 'delayed'),
                        ('LH125', 'Frankfurt', 'New York', 'on time');

            INSERT INTO persons (name)
            VALUES ('John Doe')
        `)

        PostgreStrategy._instance = db

        return db
    }

    //ALL INJECTABLES, I'D PARAMETERIZE IT

    public async getFlights(): Promise<Flight[]> {
        return PostgreStrategy._instance.public.many('SELECT * FROM flights')
    }

    public async addFlight(flight: Flight): Promise<Flight | null> {
        const [result] = await PostgreStrategy._instance.public.many(
            `INSERT INTO flights (code, origin, destination, status) VALUES ('${flight.code}', '${flight.origin}', '${flight.destination}', '${flight.status}')`
        )
        return result || null
    }

    public async updateFlightStatus(code: string): Promise<Flight | null> {
        const [result] = await PostgreStrategy._instance.public.many(
            `UPDATE flights SET status = 'delayed' WHERE code = '${code}' RETURNING *`
        )

        return result || null
    }

    public async addPassengerToFlight(
        pasengerFlight: PassengerFlight
    ): Promise<PassengerFlight | null> {
        const [result] = await PostgreStrategy._instance.public.many(
            `INSERT INTO person_flights (person_id, flight_code) VALUES (${pasengerFlight.passengerId}, '${pasengerFlight.flightCode}') RETURNING *`
        )

        return result || null
    }
}
