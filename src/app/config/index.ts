import 'dotenv/config';
const env = (key: string) => {
  return process.env[key];
};

export default {
  PORT: env('PORT') ?? 3000,
  ENVIRONMENT: env('ENVIRONMENT') ?? 'DEVELOP',
  NODE_ENV: env('NODE_ENV') ?? 'dev',
  BASE_URL: env('BASE_URL') ?? 'http://localhost:3000',
  LOGGER_LEVELS: {
    DEBUG: 'debug',
    ERROR: 'error',
    INFO: 'info',
  },
  MONGO: {
    URL: env('MONGO_URL') ?? 'mongodb://localhost:27017',
    DB: env('MONGO_DB') ?? 'test',
  },
  FLOW: {
		API_KEY : env('FLOW_API_KEY') ?? '',
		SECRET_KEY : env('FLOW_SECRET_KEY') ?? '',
		URL_RETURN : env('FLOW_URL_RETURN') ?? '',
		HOST_URL : env('FLOW_HOST_URL') ?? '',
    FLOW_REDIRECT: env('FLOW_REDIRECT') ?? '',
	},
  MERCADOPAGO: {
    ACCESS_TOKEN: env('MP_ACCESS_TOKEN') ?? '',
  },
  TINYURL: {
    ACCESS_TOKEN: env('TINYURL_ACCESS_TOKEN') ?? '',
  },
  SECRET_KEY: env('SECRET_KEY') ?? '',
  TOKEN_ID: env('TOKEN_ID') ?? '',
};
