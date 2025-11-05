import type { Request, Response } from "express";
import * as AuthProvider from "./auth.provider.js";
import {
  loginValidate,
  registerValidate,
  userValidate,
} from "./auth.validate.js";

export const authController = {
  register: async (req: Request, res: Response) => {
    try {
      const payload = {
        ...req.body,
      };

      registerValidate.parse(payload);

      const { code, data } = await AuthProvider.register(payload);

      res.status(code).json(data);
      return;
    } catch (error) {
      throw error;
    }
  },

  login: async (req: Request, res: Response) => {
    try {
      const payload = {
        ...req.body,
      };

      loginValidate.parse(payload);

      const { code, data } = await AuthProvider.login(payload);

      res.status(code).json(data);
      return;
    } catch (error) {
      throw error;
    }
  },

  getUser: async (req: Request, res: Response) => {
    try {
      const payload = {
        ...req.body,
      };

      userValidate.parse(payload);

      const { code, data } = await AuthProvider.getUser(payload);

      res.status(code).json(data);
      return;
    } catch (error) {
      throw error;
    }
  },
};
