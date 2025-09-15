import chroma from 'chroma-js';

const getPalette = (color: string) => {
  const colors = chroma.scale(['white', color, 'black']);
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
const generateColorScale = (baseColor: string) => {
  const palette = getPalette(baseColor);
  
  const scale = {
    50: palette[0],
    100: palette[1],
    200: palette[2],
    300: palette[3],
    400: palette[4],
    500: palette[5],
    600: palette[6],
    700: palette[7],
    800: palette[8],
    900: palette[9],
    950: palette[10]
  };

  return scale;
}

export {
  generateColorScale
}