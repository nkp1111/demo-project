import { Op } from "sequelize";
import Category from "../../models/category.model.js";
import { commonResponse } from "../../utils/commonResponse.util.js";
import type {
  createCatType,
  getAllCatType,
  removeCatType,
  updateCatType,
} from "./category.validate.js";

export const createCategory = async (payload: createCatType) => {
  try {
    const { name } = payload;
    const categoryExists = await Category.findOne({ where: { name } });

    if (categoryExists) {
      return commonResponse(400, false, "Category already exists", null);
    }

    const category = await Category.create({ name });
    return commonResponse(200, true, "Category created successfully", category);
  } catch (error) {
    throw error;
  }
};

export const removeCategory = async (payload: removeCatType) => {
  try {
    const { categoryId } = payload;
    const categoryExists = await Category.findOne({
      where: { id: categoryId },
    });

    if (categoryExists) {
      return commonResponse(400, false, "Category already exists", null);
    }

    await categoryExists!.destroy();

    return commonResponse(200, true, "Category removed successfully", null);
  } catch (error) {
    throw error;
  }
};

export const getCategories = async (payload: getAllCatType) => {
  try {
    const { page, limit, search } = payload;
    const skip = (page - 1) * limit;

    const whereClause: Record<string, any> = search
      ? {
          name: {
            [Op.iLike]: `%${search}%`,
          },
        }
      : {};

    const { count, rows: categories } = await Category.findAndCountAll(
      whereClause
    );

    return commonResponse(200, true, "Category created successfully", {
      categories,
      count,
    });
  } catch (error) {
    throw error;
  }
};

export const updateCategory = async (payload: updateCatType) => {
  try {
    const { categoryId, ...rest } = payload;
    const categoryExists = await Category.findOne({
      where: { id: categoryId },
    });

    if (categoryExists) {
      return commonResponse(400, false, "Category already exists", null);
    }

    await categoryExists!.update(rest);

    return commonResponse(200, true, "Category created successfully", null);
  } catch (error) {
    throw error;
  }
};
