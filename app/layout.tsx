import '@/app/ui/styles/global.css';
import { inter } from '@/app/ui/fonts';
import { Metadata } from 'next';
import { HeadNav, FooterNav } from '@/app/ui/blocks';

// Next.js 会自动将标题和元数据添加到应用程序中
export const metadata: Metadata = {
  title: {
    template: '%s | ', // 使用 %s 来插入动态标题
    default: '',
  },
  description: '',
  // metadataBase: new URL(''),
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`}>
        <HeadNav />
        {children}
        <FooterNav />
      </body>
    </html>
  );
}
