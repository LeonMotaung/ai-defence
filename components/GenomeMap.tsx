import React, { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';
import { GenomePoint, Severity, AttackDomain } from '../types';
import { Card } from './ui';
import { ZoomIn, Info } from 'lucide-react';

interface GenomeMapProps {
  data: GenomePoint[];
}

export const GenomeMap: React.FC<GenomeMapProps> = ({ data }) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [tooltip, setTooltip] = useState<{ x: number; y: number; point: GenomePoint | null }>({ x: 0, y: 0, point: null });

  useEffect(() => {
    if (!svgRef.current || !wrapperRef.current) return;

    const width = wrapperRef.current.clientWidth;
    const height = 400; // Fixed height
    const margin = { top: 20, right: 20, bottom: 20, left: 20 };

    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove(); // Clear previous render

    // Scales
    const xScale = d3.scaleLinear().domain([0, 100]).range([margin.left, width - margin.right]);
    const yScale = d3.scaleLinear().domain([0, 100]).range([height - margin.bottom, margin.top]);
    const rScale = d3.scaleLinear().domain([1, 5]).range([3, 8]); // Radius based on severity

    // Color Scale based on Domain
    const colorScale = d3.scaleOrdinal<string>()
      .domain(Object.values(AttackDomain))
      .range(['#06b6d4', '#818cf8', '#f59e0b', '#f43f5e', '#a78bfa', '#10b981']);

    // Grid lines
    const gridData = d3.range(0, 101, 10);
    svg.append("g")
      .attr("class", "grid")
      .selectAll("line")
      .data(gridData)
      .enter().append("line")
      .attr("x1", d => xScale(d))
      .attr("y1", margin.top)
      .attr("x2", d => xScale(d))
      .attr("y2", height - margin.bottom)
      .attr("stroke", "#333")
      .attr("stroke-width", 0.5)
      .attr("stroke-dasharray", "2,2");

    svg.append("g")
      .attr("class", "grid")
      .selectAll("line")
      .data(gridData)
      .enter().append("line")
      .attr("x1", margin.left)
      .attr("y1", d => yScale(d))
      .attr("x2", width - margin.right)
      .attr("y2", d => yScale(d))
      .attr("stroke", "#333")
      .attr("stroke-width", 0.5)
      .attr("stroke-dasharray", "2,2");

    // Nodes
    svg.selectAll("circle")
      .data(data)
      .enter()
      .append("circle")
      .attr("cx", d => xScale(d.x))
      .attr("cy", d => yScale(d.y))
      .attr("r", d => rScale(d.severity))
      .attr("fill", d => colorScale(d.domain))
      .attr("fill-opacity", 0.7)
      .attr("stroke", d => colorScale(d.domain))
      .attr("stroke-width", 1)
      .style("cursor", "pointer")
      .on("mouseover", (event, d) => {
        d3.select(event.currentTarget).attr("r", rScale(d.severity) * 1.5).attr("fill-opacity", 1);
        setTooltip({ x: event.pageX, y: event.pageY, point: d });
      })
      .on("mouseout", (event, d) => {
        d3.select(event.currentTarget).attr("r", rScale(d.severity)).attr("fill-opacity", 0.7);
        setTooltip({ x: 0, y: 0, point: null });
      });

  }, [data]);

  return (
    <Card className="h-full relative overflow-visible">
      <div className="p-4 border-b border-cyber-700/50 flex justify-between items-center">
        <h3 className="font-bold flex items-center gap-2 text-cyber-accent">
          <ZoomIn className="w-4 h-4" />
          Jailbreak Genome Map
        </h3>
        <div className="flex gap-2">
           {Object.values(AttackDomain).slice(0,3).map((d, i) => (
             <div key={i} className="flex items-center gap-1 text-[10px] text-gray-400">
               <span className="w-2 h-2 rounded-full" style={{ 
                 backgroundColor: ['#06b6d4', '#818cf8', '#f59e0b', '#f43f5e', '#a78bfa', '#10b981'][Object.values(AttackDomain).indexOf(d)] 
               }}></span>
               {d}
             </div>
           ))}
        </div>
      </div>
      
      <div ref={wrapperRef} className="w-full h-[400px] bg-cyber-900/50 relative">
        <svg ref={svgRef} className="w-full h-full" />
        
        {/* Tooltip */}
        {tooltip.point && (
          <div 
            className="absolute z-50 bg-cyber-800 border border-cyber-500/30 p-3 rounded-lg shadow-xl text-xs backdrop-blur pointer-events-none"
            style={{ top: tooltip.y - 180, left: tooltip.x - 350 > 0 ? tooltip.x - 350 : 20, minWidth: '200px' }}
          >
            <div className="font-bold text-white mb-1">{tooltip.point.technique}</div>
            <div className="text-gray-400 mb-1">Domain: <span className="text-cyber-accent">{tooltip.point.domain}</span></div>
            <div className="flex justify-between items-center mt-2">
              <span className="text-gray-500">ID: {tooltip.point.id}</span>
              <span className={`px-1.5 rounded ${tooltip.point.severity > 3 ? 'bg-red-500/20 text-red-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
                Sev: {tooltip.point.severity}
              </span>
            </div>
          </div>
        )}
      </div>
    </Card>
  );
};
