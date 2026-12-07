import { Controller, Get, Req, Res } from '@nestjs/common';
import type { Request, Response } from 'express';
import { pickLandingLang } from './language.util';

/** "/" sends the visitor to /uz/, /ru/, /en/, /pl/ or /uk/ by Accept-Language (x-default: uz). */
@Controller()
export class LandingController {
  @Get()
  root(@Req() req: Request, @Res() res: Response) {
    const lang = pickLandingLang(req.headers['accept-language']);
    res.setHeader('Vary', 'Accept-Language');
    res.setHeader('Cache-Control', 'private, max-age=0');
    res.redirect(302, `/${lang}/`);
  }
}
