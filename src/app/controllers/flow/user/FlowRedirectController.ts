import { Request, Response, NextFunction } from 'express';
import { BaseController } from '../../BaseController';
import { HttpException, HttpStatus } from '@nestjs/common';

export class FlowRedirectController implements BaseController {
  constructor() { }

  async run(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      res.redirect(req.query.route as string);
    } catch (e: any) {
      const errorStatus = e.status ? e.status : HttpStatus.BAD_REQUEST;
      res.status(errorStatus).send({ data: e.response })
      throw new HttpException(e.response, errorStatus)
    }

  }
}
