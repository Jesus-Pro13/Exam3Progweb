import { DataTypes, Model } from "sequelize";
import sequelizeConnection from "../conf/sequelize.connection.ts";


const sequelize = sequelizeConnection.getSequelize();

export interface ICategory extends Model {
  id: number;
  name: string;
  description: string;
   isActive: boolean,
    createdAt: Date,
    updatedAt: Date
}

const Category = sequelize.define<ICategory>(
  "Category",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    description: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    createdAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
    updatedAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
    isActive: {
            type: DataTypes.BOOLEAN,
            defaultValue: true,
        },
    },
    { timestamps: true },
);

export default Category;