import { DataTypes } from 'sequelize';
import { sequelize } from '../config/config';
import Template from './TemplateModel';

const TemplateFk = sequelize.define(
  'template_fk',
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    template: {
      type: DataTypes.STRING(120),
      allowNull: false,
    },
  },
  {
    freezeTableName: true,
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
  },
);

Template.belongsTo(Template, {
  as: 'template',
  onDelete: 'no action',
  onUpdate: 'no action',
  foreignKey: {
    field: 'id_template',
    name: 'idTemplate',
    allowNull: false,
  },
});

export default TemplateFk;
