import { ArgumentsHost, Catch, ExceptionFilter, NotFoundException } from '@nestjs/common';
import type { Request, Response } from 'express';
import { join } from 'path';

export const PUBLIC_DIR = join(__dirname, '..', '..', '..', 'public');
const NOT_FOUND_PAGE = join(PUBLIC_DIR, '404.html');
const API_PREFIXES = ['/api/', '/admin/', '/media/'];

/**
 * Unknown pages get a real 404 status with an HTML page for browsers.
 * API, admin and media paths, and non-HTML clients keep Nest's JSON 404.
 */
@Catch(NotFoundException)
export class HtmlNotFoundFilter implements ExceptionFilter {
  catch(exception: NotFoundException, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const req = ctx.getRequest<Request>();
    const res = ctx.getResponse<Response>();
    const path = req.path || '/';
    const wantsHtml =
      (req.method === 'GET' || req.method === 'HEAD') &&
      (req.headers.accept ?? '').includes('text/html') &&
      !API_PREFIXES.some((p) => path.startsWith(p) || path === p.slice(0, -1));
    if (!wantsHtml) {
      res.status(404).json(exception.getResponse());
      return;
    }
    res.status(404);
    res.setHeader('Cache-Control', 'no-store');
    res.sendFile(NOT_FOUND_PAGE, (err) => {
      if (err && !res.headersSent) res.type('text/plain').send('404 Not Found');
    });
  }
}
