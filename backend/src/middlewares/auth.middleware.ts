
import type { Request, Response, NextFunction } from "express";
import {
  createRemoteJWKSet,
  jwtVerify
} from "jose";

const ISSUER = process.env.KEYCLOAK_ISSUER!;

const JWKS = createRemoteJWKSet(
  new URL(`${ISSUER}/protocol/openid-connect/certs`)
);

export async function authenticate(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const authorization = req.headers.authorization;

    if (!authorization || !authorization.startsWith("Bearer ")) {
      res.status(401).json({
        message: "Missing access token"
      });
      return;
    }

    const token = authorization.substring(7);

    const { payload } = await jwtVerify(token, JWKS, {
        issuer: ISSUER,
        audience: "backend-api"
    });

    res.locals.user = payload;

    next();

  } catch (error) {
    res.status(401).json({
      message: "Invalid or expired token"
    });
  }
}
