import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import { ChevronDown } from 'lucide-react';

const Hero: React.FC = () => {
  const d3Container = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!d3Container.current) return;

    const svg = d3.select(d3Container.current);
    const width = window.innerWidth;
    const height = 300;

    svg.attr('width', width).attr('height', height);
    svg.selectAll('*').remove();

    const dataPoints = 100;
    const data = d3.range(dataPoints).map(() => Math.random());

    const xScale = d3.scaleLinear().domain([0, dataPoints - 1]).range([0, width]);
    const yScale = d3.scaleLinear().domain([0, 1]).range([height, 0]);

    const line = d3
      .line<number>()
      .curve(d3.curveBasis)
      .x((d, i) => xScale(i))
      .y((d) => yScale(d));

    const path = svg
      .append('path')
      .datum(data)
      .attr('fill', 'none')
      .attr('stroke', 'rgba(255, 255, 255, 0.2)')
      .attr('stroke-width', 2)
      .attr('d', line);

    const animate = () => {
      const newData = d3.range(dataPoints).map((_, i) => {
        const time = Date.now() / 1000;
        return 0.5 + 0.3 * Math.sin(i * 0.1 + time) + 0.1 * Math.random();
      });

      path.datum(newData).attr('d', line);
      requestAnimationFrame(animate);
    };

    animate();
  }, []);

  return (
    <div className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-black">
      <div className="absolute inset-0 z-0 opacity-40 bg-[url('https://picsum.photos/id/403/1920/1080')] bg-cover bg-center" />

      <div className="absolute inset-0 z-10 bg-gradient-to-t from-black via-transparent to-black/60" />

      <div className="absolute bottom-0 w-full z-10 h-[300px] pointer-events-none opacity-50">
        <svg ref={d3Container} className="w-full h-full" />
      </div>

      <div className="relative z-20 text-center px-4">
        <h2 className="text-white text-lg md:text-xl font-medium tracking-[0.5em] mb-4 text-neutral-400 animate-pulse">
          GROOVE / TECHNO / HARD-GROOVE
        </h2>
        <h1 className="text-7xl md:text-9xl font-bold font-[Oswald] tracking-tight text-white mb-6 uppercase leading-none mix-blend-difference">
          Maurer
        </h1>
        <p className="text-neutral-400 text-sm tracking-widest uppercase">Berlin</p>
      </div>

      <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 z-20 animate-bounce">
        <ChevronDown className="text-white opacity-50" size={32} />
      </div>
    </div>
  );
};

export default Hero;
