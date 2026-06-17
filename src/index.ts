import 'reflect-metadata'

import { createExpressServer } from 'routing-controllers'
import { Environment } from './environment'

import { DatabaseInstanceStrategy } from './database'

const app = createExpressServer({
    routePrefix: '/api/v1',
    controllers: [`${__dirname}/controllers/*.controller.*`],
    validation: true,
    classTransformer: true,
    defaultErrorHandler: true,
})

if (!Environment.db_type) {
    throw new Error(
        'DB type is not defined -- please set DB_TYPE in .env. Allowed values: mongo, postgres'
    )
}

//DB INIT IS ASYNC BUT NOT IN THE CONSTRUCTOR, SO THE SERVER LISTENS BEFORE THE CONNECTION WITH DB IS STABILISHED
DatabaseInstanceStrategy.setInstanceByEnv(Environment.db_type)

// Connect to In-Memory DB
app.listen(Environment.port, () => {
    console.log(
        `[Coding Exercise] Running at http://localhost:${Environment.port}`
    )
})

export default app
