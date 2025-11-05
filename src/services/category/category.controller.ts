import * as CategoryProvider from "./category.provider.js";
import {
  createCatValidate,
  getAllCatValidate,
  removeCatValidate,
  updateCatValidate,
} from "./category.validate.js";

export const categoryController = {
  createCategory: async (req: any, res: any) => {
    try {
      const payload = {
        ...req.body,
      };
      createCatValidate.parse(payload);
      const { code, data } = await CategoryProvider.createCategory(payload);
      res.status(code).json(data);
      return;
    } catch (error) {
      throw error;
    }
  },
  updateCategory: async (req: any, res: any) => {
    try {
      const payload = {
        ...req.body,
      };
      updateCatValidate.parse(payload);
      const { code, data } = await CategoryProvider.updateCategory(payload);
      res.status(code).json(data);
      return;
    } catch (error) {
      throw error;
    }
  },
  removeCategory: async (req: any, res: any) => {
    try {
      const payload = {
        ...req.body,
      };
      removeCatValidate.parse(payload);
      const { code, data } = await CategoryProvider.removeCategory(payload);
      res.status(code).json(data);
      return;
    } catch (error) {
      throw error;
    }
  },
  getCategories: async (req: any, res: any) => {
    try {
      const payload = {
        ...req.body,
      };
      getAllCatValidate.parse(payload);
      const { code, data } = await CategoryProvider.getCategories(payload);
      res.status(code).json(data);
      return;
    } catch (error) {
      throw error;
    }
  },
};
