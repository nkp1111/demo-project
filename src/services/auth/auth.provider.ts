import Auth from "../../models/auth.model.js";
import { commonResponse } from "../../utils/commonResponse.util.js";
import bcrypt from "bcryptjs";
import type { loginType, registerType, userType } from "./auth.validate.js";
import type { TAuth } from "./auth.interface.js";
import { sign, verify } from "jsonwebtoken";

export const register = async (payload: registerType) => {
  try {
    const { name, email, password } = payload;

    const checkUser = await Auth.findOne({ where: { email } });
    if (checkUser) {
      return commonResponse(400, false, "User already exists", null);
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await Auth.create({ name, email, password: hashedPassword });

    return commonResponse(200, true, "User registered successfully", user);
  } catch (error) {
    throw error;
  }
};

export const login = async (payload: loginType) => {
  try {
    const { email, password } = payload;

    const checkUser: any = await Auth.findOne({ where: { email } });
    if (!checkUser) {
      return commonResponse(400, false, "User not found", null);
    }

    const isPasswordValid = await bcrypt.compare(
      password,
      checkUser.password || ""
    );
    if (!isPasswordValid) {
      return commonResponse(400, false, "Invalid password", null);
    }

    const token = await sign({ id: checkUser.id }, process.env.SECRET_KEY!, {
      expiresIn: "1d",
    });

    return commonResponse(200, true, "User logged in  successfully", { token });
  } catch (error) {
    throw error;
  }
};

export const getUser = async (payload: userType) => {
  try {
    const { userId } = payload;

    const checkUser: any = await Auth.findOne({ where: { id: userId } });
    if (!checkUser) {
      return commonResponse(400, false, "User not found", null);
    }

    return commonResponse(200, true, "", checkUser);
  } catch (error) {
    throw error;
  }
};
