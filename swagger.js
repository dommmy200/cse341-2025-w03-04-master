const swaggerAutogen = require('swagger-autogen')();

const doc = {
  info: {
    title: 'Video Games API',
    description: 'API for manging video games.'
  },
  host: 'localhost:3777',
  schemes: ['http', 'https']
};

const outputFile = './swagger.json'
const endpointsFiles = ['./routes/index.js'];

swaggerAutogen(outputFile, endpointsFiles, doc);
