import { NestFactory } from '@nestjs/core';
import type { NestExpressApplication } from '@nestjs/platform-express';
import { json } from 'express';
import { AppModule } from './app.module';
import { HtmlNotFoundFilter, PUBLIC_DIR } from './landing/not-found.filter';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  app.enableCors();
  app.use(json({ limit: '20mb' }));
  // Landing pages, fonts, sitemap, robots, admin.html. No SPA fallback here:
  // unknown paths fall through to the router and end in a real 404 (HtmlNotFoundFilter).
  // "/" itself is handled by LandingController (language redirect), because there is no public/index.html.
  app.useStaticAssets(PUBLIC_DIR, {
    index: ['index.html'],
    redirect: true,
    setHeaders: (res, filePath) => {
      if (/\.(woff2?|svg|png|jpg|webp)$/.test(filePath)) {
        res.setHeader('Cache-Control', 'public, max-age=2592000');
      } else if (filePath.endsWith('.html')) {
        res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate');
      }
    },
  });
  app.useGlobalFilters(new HtmlNotFoundFilter());
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
