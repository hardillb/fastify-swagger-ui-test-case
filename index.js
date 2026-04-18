// CommonJs
const fastify = require('fastify')({
  logger: true
})


// Declare a route
/**
 * Get Hell World
 * /
 */
fastify.get('/', {
    schema: {
        description: 'test route',
        summary: 'test route',
        response: {
            200: {
                content: {
                    'application/json': {
                        schema: {
                            type: 'object',
                            properties: {
                                hello: {
                                    type: 'string'
                                }
                            }
                        }
                    }
                }
            }
        }
    }
}, (request, reply) => {
  reply.send({ hello: 'world' })
})

fastify.register(require('@fastify/swagger'), {
    openapi: {
        info: {
            title: 'Test Docs',
            description: 'Test Docs',
            version: '1.0.0'
        },
        tags: [
            { nam: 'test', description: '' }
        ]
    }
})

fastify.register(require('@fastify/swagger-ui'), {
    routePrefix: '/api',
    theme: {
        title: 'Test API Documentation'
    },
    logLevel: 'info'
})

// Run the server!
fastify.listen({ port: 3000 }, function (err, address) {
  if (err) {
    fastify.log.error(err)
    process.exit(1)
  }
  // Server is now listening on ${address}
})