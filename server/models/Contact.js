import { DataTypes } from 'sequelize';
import sequelize from '../database.js';

const Contact = sequelize.define('Contact', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      notEmpty: { msg: 'Name is required' },
      len: { args: [5, 255], msg: 'Name must be at least 5 characters' }
    }
  },
  contact: {
    type: DataTypes.STRING(9),
    allowNull: false,
    unique: true,
    validate: {
      is: { args: /^\d{9}$/, msg: 'Contact must be exactly 9 digits' }
    }
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    validate: {
      isEmail: { msg: 'Please enter a valid email address' }
    }
  },
  picture: {
    type: DataTypes.STRING,
    allowNull: false
  }
}, {
  tableName: 'contacts',
  timestamps: true,
  underscored: true
});

export default Contact;
