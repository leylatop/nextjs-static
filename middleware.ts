import NextAuth from 'next-auth';
import { authConfig } from './auth.config';

// 使用 authConfig 对象初始化 NextAuth.js，并导出 auth 中间件
export default NextAuth(authConfig).auth;

// 配置中间件的匹配规则，确保中间件只应用于除 API 路由、静态资源和图像文件之外的所有路由
export const config = {
  // https://nextjs.org/docs/app/building-your-application/routing/middleware#matcher
  matcher: ['/((?!api|_next/static|_next/image|.*\\.png$).*)'],
};