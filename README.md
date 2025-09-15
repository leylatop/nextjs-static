## Next.js Static Template

一个功能完整的 Next.js 静态站点模板，支持自定义主题颜色。

### 🎨 主题颜色系统

这个模板包含了一个强大的主题颜色生成系统，让你可以轻松地为你的项目设置自定义颜色主题。

#### 快速开始

1. **生成你的主题颜色**
   ```bash
   # 使用单个主色调
   npm run theme "#FF6B6B"
   
   # 使用主色调和次要色调
   npm run theme "#FF6B6B" "#4ECDC4"
   ```

2. **启动开发服务器**
   ```bash
   npm run dev
   ```

#### 支持的颜色格式

- HEX 格式：`#FF6B6B`、`#f6b`
- 支持 3 位和 6 位 HEX 颜色

#### 生成的颜色

系统会自动为你生成完整的颜色色阶：

- **Primary 色阶**：50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950
- **Secondary 色阶**：如果提供了次要颜色

#### 在代码中使用

```jsx
// Tailwind CSS 类名
<div className="bg-primary-500 text-white">
  <h1 className="text-primary-900">标题</h1>
</div>

// 语义化别名
<button className="bg-brand-500 hover:bg-brand-600">
  按钮
</button>

<div className="bg-accent-100 border-accent-300">
  强调内容
</div>
```

#### 可用的颜色类

**自定义颜色（由主题脚本生成）：**
- `primary-{50-950}` - 主色调色阶
- `secondary-{50-950}` - 次要色调色阶（如果设置）

**语义化别名：**
- `brand-{50-950}` - primary 的别名
- `accent-{50-950}` - secondary 的别名（回退到 primary）

**Tailwind 内置颜色（始终可用）：**
- `red-{50-950}` - 红色系
- `blue-{50-950}` - 蓝色系
- `green-{50-950}` - 绿色系
- `yellow-{50-950}` - 黄色系
- `purple-{50-950}` - 紫色系
- `pink-{50-950}` - 粉色系
- `indigo-{50-950}` - 靛蓝色系
- 等等...

#### 颜色预览

运行以下命令查看帮助和示例：
```bash
npm run theme:preview
```

### 🏗️ 项目结构

- [icon](@heroicons/react)
- [component](@headlessui/react)
- [font](next/font/google)
- [css](tailwindcss)
- [ui](app/ui)
- [page components](app/ui/components)
- [lib](app/lib)
- [basic components](app/components)
- [hooks](app/hooks)
- [constants](app/constants)

### 📁 目录说明

```
├── app/                    # Next.js App Router
│   ├── components/         # 基础组件
│   ├── ui/                # UI 组件库
│   │   ├── blocks/        # 页面区块组件
│   │   ├── fonts/         # 字体配置
│   │   └── styles/        # 全局样式
│   ├── hooks/             # 自定义 Hooks
│   ├── lib/               # 工具函数
│   └── constants/         # 常量定义
├── scripts/               # 构建脚本
│   └── generate-theme.js  # 主题生成脚本
├── public/                # 静态资源
├── theme.json            # 主题配置文件
└── tailwind.config.ts    # Tailwind 配置
```

### 🚀 开发指南

1. **克隆模板**
   ```bash
   git clone <your-template-repo>
   cd your-project-name
   ```

2. **安装依赖**
   ```bash
   npm install
   # 或
   pnpm install
   ```

3. **设置主题**
   ```bash
   npm run theme "#your-brand-color"
   ```

4. **启动开发**
   ```bash
   npm run dev
   ```

### 🎯 主题最佳实践

1. **选择主色调**
   - 选择代表你品牌的主色调
   - 确保颜色对比度足够，符合无障碍标准

2. **次要色调**
   - 选择与主色调协调的次要色调
   - 用于强调、按钮状态等

3. **语义化使用**
   - 使用 `brand-*` 作为品牌色
   - 使用 `accent-*` 作为强调色
   - 使用 `gray-*` 作为中性色

### 📚 更多资源

- [Tailwind CSS 文档](https://tailwindcss.com)
- [Next.js 文档](https://nextjs.org)
- [颜色搭配工具](https://coolors.co)

### 🤝 贡献

欢迎提交 Issue 和 Pull Request！