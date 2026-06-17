import { DatabaseInstanceStrategy } from '../database'
import { Database } from '../databases/database_abstract'

export class PersonsService {
    private readonly _db: Database

    constructor() {
        this._db = DatabaseInstanceStrategy.getInstance()
    }
}
