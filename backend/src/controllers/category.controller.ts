import  type { Request, Response } from "express";
import { Category } from "../models/index.ts";
import { CreateCategoryDTO } from "../dtos/categorys/CreateCategoryDto.ts";

export class CategoryController{

    public async createCategory(req: Request, res: Response) {
        try{
          
            const category = await Category.create(req.body);
            const categoryDTO = CreateCategoryDTO.create(category);
            if (!categoryDTO) {
                return res.status(400).json({ message: "invalid data" });
            }
            return res.status(201).json({ id: category.id, name: category.name, description: category.description });   
        }   
        catch(error){
             return res.status(500).json({ message: "internal server error" });
        }
    }
    public async getCategories(req: Request, res: Response) {
    try {
      const limit = Number(req.query.limit ?? 10);
      const page = Number(req.query.page ?? 1);
      const offset = (page - 1) * limit;

      const categories = await Category.findAll({ limit, offset });
      const count = await Category.count();

      res.status(200).json({
        data: categories,
        limit,
        page,
        count,
      });
    } catch (error) {
      res.status(500).json({ message: "internal server error" });
    }
  }
}


