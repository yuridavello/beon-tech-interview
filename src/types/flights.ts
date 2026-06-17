export interface Flight {
    code: string
    origin: string
    destination: string
    status: string
}

export interface PersonFlight {
    personId: number
    flightCode: string
}
