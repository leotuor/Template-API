import { DataTypes } from 'sequelize';
import { sequelize } from '../config/config';

const Template = sequelize.define(
  'template',
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    coluna: {
      type: DataTypes.STRING(75),
      allowNull: false,
    },
  },
  {
    freezeTableName: true,
    timestamps: false,
  },
);

export default Template;
