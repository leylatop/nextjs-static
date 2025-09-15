#!/usr/bin/env node

import { writeFileSync } from 'fs';
import { join } from 'path';
import { scale as _scale } from 'chroma-js';

const getPalette = (color) => {
  const colors = _scale(['white', color, 'black']);
  const palette = [];

  // Create 50
  palette.push(colors(0.05).hex());

  // Create 100-900
  for (let i = 0.1; i < 0.9; i += 0.1) {
    palette.push(colors(i).hex());
  }

  palette.push(colors(0.95).hex());
  return palette;
};
/**
 * 生成颜色色阶
 */
function generateColorScale(baseColor) {
  const palette = getPalette(baseColor);
  
  const scale = {
    50: palette[0],
    100: palette[1],
    200: palette[2],
    300: palette[3],
    400: palette[4],
    500: palette[5], // 基础颜色
    600: palette[6],
    700: palette[7],
    800: palette[8],
    900: palette[9],
    950: palette[10]
  };

  return scale;
}

/**
 * 生成完整的主题配置
 */
function generateTheme(primaryColor, secondaryColor = null) {
  const primary = generateColorScale(primaryColor);
  const secondary = secondaryColor ? generateColorScale(secondaryColor) : null;
  
  const theme = {
    colors: {
      primary,
      ...(secondary && { secondary })
    },
    metadata: {
      primaryColor,
      secondaryColor,
      generatedAt: new Date().toISOString()
    }
  };

  return theme;
}

/**
 * 主函数
 */
function main() {
  const args = process.argv.slice(2);
  
  if (args.length === 0 || args.includes('--help') || args.includes('-h')) {
    console.log(`
🎨 主题颜色生成工具

用法:
  node scripts/generate-theme.js <主色调> [次要色调]
  npm run theme <主色调> [次要色调]

参数:
  主色调     必需，HEX 格式颜色 (例如: #3B82F6)
  次要色调   可选，HEX 格式颜色

示例:
  node scripts/generate-theme.js "#3B82F6"
  node scripts/generate-theme.js "#3B82F6" "#10B981"
  npm run theme "#FF6B6B"

生成的主题将保存到 theme.json 文件中。
    `);
    return;
  }

  const primaryColor = args[0];
  const secondaryColor = args[1] || null;

  // 验证颜色格式
  const hexPattern = /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/;
  if (!hexPattern.test(primaryColor)) {
    console.error('❌ 错误: 主色调必须是有效的 HEX 颜色格式 (例如: #3B82F6)');
    process.exit(1);
  }

  if (secondaryColor && !hexPattern.test(secondaryColor)) {
    console.error('❌ 错误: 次要色调必须是有效的 HEX 颜色格式 (例如: #10B981)');
    process.exit(1);
  }

  console.log('🎨 正在生成主题颜色...');
  
  try {
    const theme = generateTheme(primaryColor, secondaryColor);
    const themeJson = JSON.stringify(theme, null, 2);
    
    // 保存到 theme.json
    writeFileSync(join(process.cwd(), 'theme.json'), themeJson);
    
    console.log('✅ 主题生成成功！');
    console.log(`📁 主题配置已保存到: theme.json`);
    console.log(`🎯 主色调: ${primaryColor}`);
    if (secondaryColor) {
      console.log(`🎯 次要色调: ${secondaryColor}`);
    }
    console.log('\n🚀 现在你可以运行以下命令启动开发服务器:');
    console.log('   npm run dev');
    
    // 显示颜色预览
    console.log('\n🎨 生成的主色调色阶:');
    Object.entries(theme.colors.primary).forEach(([key, value]) => {
      console.log(`   ${key.padEnd(3)}: ${value}`);
    });
    
  } catch (error) {
    console.error('❌ 生成主题时出错:', error.message);
    process.exit(1);
  }
}

main();
