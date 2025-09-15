import type { Config } from 'tailwindcss';
import fs from 'fs';
import path from 'path';

// 加载主题配置
function loadTheme() {
  const themePath = path.join(process.cwd(), 'theme.json');
  const themeContent = fs.readFileSync(themePath, 'utf-8');
  const theme = JSON.parse(themeContent);
  return theme
}

const theme = loadTheme();

// 生成所有可能的颜色类名用于 safelist
function generateColorClasses() {
  const prefixes = ['primary', 'secondary', 'gray', 'brand', 'accent'];
  const shades = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];
  const properties = ['bg', 'text', 'border', 'ring', 'from', 'to', 'via'];
  
  const classes: string[] = [];
  
  prefixes.forEach(prefix => {
    shades.forEach(shade => {
      properties.forEach(prop => {
        classes.push(`${prop}-${prefix}-${shade}`);
        classes.push(`hover:${prop}-${prefix}-${shade}`);
        classes.push(`focus:${prop}-${prefix}-${shade}`);
        classes.push(`active:${prop}-${prefix}-${shade}`);
      });
    });
  });
  
  return classes;
}

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  safelist: [
    // 确保动态生成的颜色类被包含在构建中
    ...generateColorClasses(),
    // 特定的类名模式
    // {
    //   pattern: /(bg|text|border|ring|from|to|via)-(primary|secondary|gray|brand|accent)-(50|100|200|300|400|500|600|700|800|900|950)/,
    //   variants: ['hover', 'focus', 'active', 'disabled'],
    // },
  ],
  theme: {
    extend: {
      gridTemplateColumns: {
        '13': 'repeat(13, minmax(0, 1fr))',
      },
      colors: {
        // 动态主题颜色
        ...theme.colors,
        // 语义化颜色别名
        brand: theme.colors.primary,
        accent: theme.colors.secondary || theme.colors.primary,
      },
    },
    keyframes: {
      shimmer: {
        '100%': {
          transform: 'translateX(100%)',
        },
      },
    },
  },
  plugins: [
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    require('@tailwindcss/forms')
  ],
};

export default config;
