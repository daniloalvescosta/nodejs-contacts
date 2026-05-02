module.exports = {
  apps: [{
    name: 'nodejs-contacts',
    script: './server/index.js',
    watch: false,
    env: {
      NODE_ENV: 'production',
      PORT: 3000,
      DB_HOST: 'recruitment.alfasoft.pt',
      DB_PORT: 3306,
      DB_USER: 'danilocosta-nodejs',
      DB_PASS: 'DOhNcsrLJrUPcze',
      DB_NAME: 'danilocosta-nodejs',
      JWT_SECRET: 'nodejs-contacts-jwt-secret-2024'
    }
  }]
};
