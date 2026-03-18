const fastify = require('fastify')({ 
  logger: false // no console log for more performance
});

// fast route
fastify.get('/fast', async (request, reply) => {
  return { status: 'fast', message: 'Respondido em microssegundos!' };
});

// slow route (simulated delay)
fastify.get('/slow', async (request, reply) => {
  const delay = Math.floor(Math.random() * 400) + 200; // random delay between 200 and 600ms
  await new Promise(resolve => setTimeout(resolve, delay));
  return { status: 'slow', delay: `${delay}ms` };
});

// unstable route w 20% chance of error
fastify.get('/unstable', async (request, reply) => {
  if (Math.random() < 0.2) { // 20% chance of error 500
    reply.status(500).send({ error: 'Internal Server Error' });
  }
  return { status: 'stable', message: 'Tudo ok por aqui!' };
});

// post route
fastify.post('/order', async (request, reply) => {
  const { userId, productId } = request.body;
  // simulating db delay
  await new Promise(res => setTimeout(res, 100)); 
  return reply.status(201).send({ orderId: Math.random(), status: 'Order created' });
});

// initializing server
const start = async () => {
  try {
    await fastify.listen({ port: 3000, host: '0.0.0.0' });
    console.log('Performance API up');
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

start();