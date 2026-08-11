import { HttpException, HttpStatus } from '@nestjs/common';
import { NextFunction, Request, Response } from 'express';
import jwt, { JwtPayload } from 'jsonwebtoken';

declare global {
  namespace Express {
    interface Request {
      user?: JwtPayload | string;
    }
  }
}

export class AuthMiddleware {
  private secret: string;

  constructor(secret: string) {
    this.secret = secret;
  }

  async verifyToken(token: string): Promise<JwtPayload | string> {
    return new Promise((resolve, reject) => {
      jwt.verify(token, this.secret, (err, decoded) => {
        if (err) {
          return reject(err);
        }
        resolve(decoded!);
      });
    });
  }

  async middleware(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const authHeader = req.headers.authorization;
      
      if (!authHeader || !authHeader.startsWith('Bearer ')) {
        res.status(401).json({ message: 'Authorization token missing or invalid.' });
        return;
      }
      
      const token = authHeader.split(' ')[1];
      const decoded = await this.verifyToken(token);

      req.user = decoded as JwtPayload;

      next();
    } catch (error) {
      throw new HttpException('Token verification failed.', HttpStatus.UNAUTHORIZED);
    }
  }
}
