import type { NextAuthConfig } from 'next-auth';
 
export const authConfig = {
  // 使用 pages 选项来指定自定义登录、登出和错误页面的路由
  // 通过在 pages 选项中添加 signIn: '/login' ，用户将会被重定向到我们的自定义登录页面，而不是 NextAuth.js 的默认页面
  pages: {
    signIn: '/login',
  },
  // 添加保护路由的逻辑，将防止用户在未登录的情况下访问仪表盘页面
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;
      const isOnDashboard = nextUrl.pathname.startsWith('/dashboard');
      if (isOnDashboard) {
        if (isLoggedIn) return true;
        return false; // Redirect unauthenticated users to login page
      } else if (isLoggedIn) {
        return Response.redirect(new URL('/dashboard', nextUrl));
      }
      return true;
    },
  },
  providers: []
} satisfies NextAuthConfig;