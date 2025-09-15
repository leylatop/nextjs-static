import React from 'react';

const ThemePreview: React.FC = () => {
  const colorScales = [
    { name: 'Primary (自定义)', prefix: 'primary' },
    { name: 'Brand (别名)', prefix: 'brand' },
  ];

  const shades = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];

  return (
    <div className="p-8 space-y-8 bg-primary-50">
      {colorScales.map(({ name, prefix }) => (
        <div key={prefix} className="space-y-4">
          <h2 className="text-xl font-semibold text-gray-800">
            {name} 色阶
          </h2>
          <div className="grid grid-cols-11 gap-2">
            {shades.map((shade) => {
              return (
                <div
                  key={shade}
                  className="space-y-2"
                >
                  <div
                    className={`w-full h-16 rounded-lg shadow-sm bg-${prefix}-${shade}`}
                    title={`Tailwind: ${prefix}-${shade}`}
                  />
                  <div className="text-xs text-center text-gray-600">
                    {shade}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ))}

      {/* 使用说明 */}
      <div className="bg-primary-50 border border-primary-200 rounded-lg p-6">
        <h3 className="font-semibold text-primary-900 mb-2">
          🎨 如何自定义主题
        </h3>
        <p className="text-primary-700 text-sm mb-3">
          运行以下命令来生成你的自定义主题颜色：
        </p>
        <code className="block bg-primary-100 text-primary-800 p-2 rounded text-sm font-mono">
          npm run theme &quot;#FF6B6B&quot;
        </code>
        <p className="text-primary-600 text-xs mt-2">
          支持 HEX 格式颜色，系统会自动生成完整的色阶。
        </p>
      </div>
    </div>
  );
};

export default ThemePreview;
