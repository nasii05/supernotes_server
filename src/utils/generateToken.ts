import jwt, { Secret, SignOptions } from "jsonwebtoken";

const generateToken = (id: string): string => {
  const secret: Secret = process.env.JWT_SECRET!;

  const options: SignOptions = {
    expiresIn: "7d", // ✅ HARD-CODE for TS safety
  };

  return jwt.sign({ id }, secret, options);
};

export default generateToken;
