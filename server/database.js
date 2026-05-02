import { Sequelize } from 'sequelize';

const sequelize = new Sequelize(
  process.env.DB_NAME || 'danilocosta-nodejs',
  process.env.DB_USER || 'danilocosta-nodejs',
  process.env.DB_PASS || 'DOhNcsrLJrUPcze',
  {
    host: process.env.DB_HOST || 'recruitment.alfasoft.pt',
    port: parseInt(process.env.DB_PORT || '3306'),
    dialect: 'mysql',
    logging: false
  }
);

export default sequelize;
