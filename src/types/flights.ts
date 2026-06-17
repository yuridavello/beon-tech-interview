export interface Flight {
    code: string
    origin: string
    destination: string
    status: string
}

export interface PassengerFlight {
    passengerId: number
    flightCode: string
}
