'use client';

import { useEffect, useState } from 'react';
import { ColorPicker, useColor } from 'react-color-palette';
import "react-color-palette/css";


import { generateColorScale } from '@/app/lib';
import { Button } from '@headlessui/react';

const getColorScale = (color: string) => {
  return generateColorScale(color);
}

export default function ClientColorScale() {
  const [color, setColor] = useColor("#561ecb");
  const [palette, setPalette] = useState<{ [key: string]: string }>({});
  useEffect(() => {
    const palette = getColorScale(color.hex);
    setPalette(palette);
  }, [color]);
  console.log(palette);

  const handleCopy = (value: string) => {
    writeToClipboard(value, () => {
      alert('Copied to clipboard: ' + value);
    });
  }

  const handleDownloadJson = () => {
    const json = JSON.stringify(palette, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'color-scale.json';
    a.click();
    URL.revokeObjectURL(url);
  }
  return (
    <div className="container mx-auto max-w-7xl space-y-10 p-4 md:p-10">
      <h1 className="text-5xl font-bold text-center" style={{ color: color.hex }}>Color Scale</h1>
      <ColorPicker 
        color={color}
        onChange={setColor}
      />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-11 gap-2 mt-4">
        {
          Object.entries(palette).map(([key, value]) => {
            return (
              <div key={key} className="space-y-2 flex md:block" onClick={() => handleCopy(value)}>
                <div className={`w-full h-10 md:h-16 rounded-lg shadow-sm`} style={{ backgroundColor: value }}/>
                <div className='mt-4'>{key}<div style={{ color: value }}>{value}</div></div>
              </div>
            )
          })
        }
      </div>
      <div className="flex justify-end">
        <Button className="p-2" style={{ border: `1px solid ${color.hex}`, borderRadius: '0.5rem' }} onClick={() => handleDownloadJson()}>
          Download Color Scale
        </Button>
      </div>
    </div>
  );
}