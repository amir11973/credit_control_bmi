import React, { useState, useEffect, useMemo, useRef } from 'react';
import { ChevronDownIcon } from './icons';
import { reportStatusDetails } from './constants';

export const MultiSelectCheckbox = ({ options, selectedValues, onChange, disabled = false, placeholder = "انتخاب کنید..." }: {
    options: { value: number, label: string }[];
    selectedValues: number[];
    onChange: (selected: number[]) => void;
    disabled?: boolean;
    placeholder?: string;
}) => {
    const [isOpen, setIsOpen] = useState(false);
    const ref = useRef<HTMLDivElement>(null);
    
    const selectedLabels = options
        .filter(opt => selectedValues.includes(opt.value))
        .map(opt => opt.label)
        .join(', ');

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (ref.current && !ref.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleSelect = (value: number) => {
        const newSelectedValues = selectedValues.includes(value)
            ? selectedValues.filter(v => v !== value)
            : [...selectedValues, value];
        onChange(newSelectedValues);
    };

    return (
        <div className="multi-select-checkbox-container" ref={ref}>
            <button type="button" className="multi-select-checkbox-button" onClick={() => setIsOpen(!isOpen)} disabled={disabled}>
                <span className="multi-select-checkbox-text">{selectedLabels || placeholder}</span>
                <span className="multi-select-checkbox-icon"><ChevronDownIcon /></span>
            </button>
            {isOpen && (
                <div className="multi-select-checkbox-dropdown">
                    <ul className="multi-select-checkbox-list">
                        {options.map(option => (
                            <li key={option.value} className="multi-select-checkbox-item" onClick={() => handleSelect(option.value)}>
                                <input type="checkbox" readOnly checked={selectedValues.includes(option.value)} />
                                <label>{option.label}</label>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
};

export const PieChart = ({ data, isDonut = false, onClick }: { data: { label: string, value: number }[], isDonut?: boolean, onClick?: (label: string) => void }) => {
    const [hoveredSlice, setHoveredSlice] = useState<string | null>(null);
    const [isAnimated, setIsAnimated] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => setIsAnimated(true), 10);
        return () => clearTimeout(timer);
    }, []);

    const colors = ['#3b82f6', '#ef4444', '#22c55e', '#f97316', '#8b5cf6', '#ec4899'];
    const size = 180;
    const radius = size / 2;
    const center = size / 2;
    const donutRadius = radius * 0.5;

    const total = useMemo(() => data.reduce((sum, item) => sum + item.value, 0), [data]);
    if (total === 0) {
        return <div className="no-data-chart">داده‌ای برای نمایش وجود ندارد</div>;
    }

    const getCoordinatesForPercent = (percent: number) => [center + radius * Math.cos(2 * Math.PI * percent), center + radius * Math.sin(2 * Math.PI * percent)];

    let cumulativePercent = 0;
    const slices = data.map((item, index) => {
        const percent = item.value / total;
        let pathData;
        
        if (Math.abs(percent - 1) < 1e-9) {
            pathData = [
                `M ${center} ${center - radius}`,
                `A ${radius} ${radius} 0 1 1 ${center} ${center + radius}`,
                `A ${radius} ${radius} 0 1 1 ${center} ${center - radius}`
            ].join(' ');
        } else {
            const [startX, startY] = getCoordinatesForPercent(cumulativePercent);
            cumulativePercent += percent;
            const [endX, endY] = getCoordinatesForPercent(cumulativePercent);
            const largeArcFlag = percent > 0.5 ? 1 : 0;
            
            pathData = [ `M ${startX} ${startY}`, `A ${radius} ${radius} 0 ${largeArcFlag} 1 ${endX} ${endY}`, `L ${center} ${center}` ].join(' ');
        }
        
        return { path: pathData, color: colors[index % colors.length], label: item.label, value: item.value, percent: (percent * 100).toFixed(1) };
    });

    return (
        <div className="pie-chart-container">
            <svg viewBox={`0 0 ${size} ${size}`} className="pie-chart-svg">
                <g transform={`rotate(-90 ${center} ${center})`}>
                    {slices.map((slice, index) => (
                         <g key={index} className={`slice-group ${isAnimated ? 'animated' : ''}`} onMouseEnter={() => setHoveredSlice(slice.label)} onMouseLeave={() => setHoveredSlice(null)} onClick={() => onClick?.(slice.label)}>
                            <path className="slice-path" d={slice.path} fill={slice.color} style={{ transitionDelay: `${index * 80}ms` }} />
                        </g>
                    ))}
                </g>
                {isDonut && <circle cx={center} cy={center} r={donutRadius} fill="var(--glass-content-bg)" />}
                {hoveredSlice && (
                    <foreignObject x="0" y="0" width={size} height={size} style={{pointerEvents: "none"}}>
                        <div className="pie-chart-tooltip-wrapper">
                            <div className="pie-chart-tooltip">
                                {slices.find(s => s.label === hoveredSlice)?.label}: {slices.find(s => s.label === hoveredSlice)?.value} ({slices.find(s => s.label === hoveredSlice)?.percent}%)
                            </div>
                        </div>
                    </foreignObject>
                )}
            </svg>
            <div className="chart-legend">
                {data.map((item, index) => (
                    <div key={item.label} className="legend-item">
                        <span className="legend-color-box" style={{ backgroundColor: colors[index % colors.length] }}></span>
                        <span className="legend-label">{item.label} ({item.value})</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export const HorizontalBarChart = ({ data, onClick }: { data: { label: string, value: number }[], onClick?: (label: string) => void }) => {
    const [isAnimated, setIsAnimated] = useState(false);
    
    useEffect(() => {
        const timer = setTimeout(() => setIsAnimated(true), 10);
        return () => clearTimeout(timer);
    }, []);

    const colors = [
        'linear-gradient(90deg, #3b82f6, #60a5fa)', 
        'linear-gradient(90deg, #ef4444, #f87171)', 
        'linear-gradient(90deg, #22c55e, #4ade80)', 
        'linear-gradient(90deg, #f97316, #fb923c)', 
        'linear-gradient(90deg, #8b5cf6, #a78bfa)', 
        'linear-gradient(90deg, #ec4899, #f472b6)', 
    ];

    const maxValue = Math.max(...data.map(d => d.value), 1); 

    if (data.length === 0) {
        return <div className="no-data-chart">داده‌ای برای نمایش وجود ندارد</div>;
    }

    return (
        <div className="horizontal-bar-chart">
            {data.map((item, index) => (
                <div key={item.label} className="bar-item" onClick={() => onClick?.(item.label)}>
                    <span className="bar-label" title={item.label}>{item.label}</span>
                    <div className="bar-container">
                        <div 
                            className="bar" 
                            style={{ 
                                width: isAnimated ? `${(item.value / maxValue) * 100}%` : '0%', 
                                transitionDelay: `${index * 50}ms`,
                                background: colors[index % colors.length]
                            }} 
                        ></div>
                    </div>
                    <span className="bar-value">{item.value}</span>
                </div>
            ))}
        </div>
    );
};

export const VerticalBarChart = ({ data, onClick }: { data: { label: string, value: number }[], onClick?: (label: string) => void }) => {
    const [isAnimated, setIsAnimated] = useState(false);
    
    useEffect(() => {
        const timer = setTimeout(() => setIsAnimated(true), 10);
        return () => clearTimeout(timer);
    }, []);

    const colors = [
        'linear-gradient(0deg, #3b82f6, #60a5fa)',
        'linear-gradient(0deg, #ef4444, #f87171)',
        'linear-gradient(0deg, #22c55e, #4ade80)',
        'linear-gradient(0deg, #f97316, #fb923c)',
        'linear-gradient(0deg, #8b5cf6, #a78bfa)',
        'linear-gradient(0deg, #ec4899, #f472b6)',
    ];

    const maxValue = Math.max(...data.map(d => d.value), 1); 

    if (data.length === 0) {
        return <div className="no-data-chart" style={{height: '250px'}}>داده‌ای برای نمایش وجود ندارد</div>;
    }

    return (
        <div className="vertical-bar-chart-container">
            <div className="vertical-bar-chart">
                {data.map((item, index) => (
                    <div key={item.label} className="vertical-bar-item" onClick={() => onClick?.(item.label)}>
                        <div 
                            className="vertical-bar" 
                            style={{ 
                                height: isAnimated ? `${(item.value / maxValue) * 100}%` : '0%', 
                                transitionDelay: `${index * 50}ms`,
                                background: colors[index % colors.length]
                             }} 
                        >
                            <span className="vertical-bar-value">{item.value.toLocaleString('fa-IR')}</span>
                        </div>
                        <span className="vertical-bar-label" title={item.label}>{item.label}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export const VerticalStackedBarChart = ({ data, legendItems, onClick }: { 
    data: { label: string, values: { value: number, status: string, label: string, colorClass: string }[] }[],
    legendItems: { label: string, colorClass: string }[],
    onClick: (barLabel: string, segmentStatus: string) => void 
}) => {
    const [isAnimated, setIsAnimated] = useState(false);
    
    useEffect(() => {
        const timer = setTimeout(() => setIsAnimated(true), 10);
        return () => clearTimeout(timer);
    }, []);

    const maxValue = useMemo(() => {
        if (data.length === 0) return 1;
        const barTotals = data.map(bar => bar.values.reduce((sum, seg) => sum + seg.value, 0));
        return Math.max(...barTotals, 1);
    }, [data]);

    if (data.length === 0) {
        return <div className="no-data-chart" style={{height: '250px'}}>داده‌ای برای نمایش وجود ندارد</div>;
    }

    return (
        <div className="vertical-stacked-bar-chart-container">
            <div className="chart-legend">
                {legendItems.map(item => (
                    <div key={item.label} className="legend-item">
                        <span className={`legend-color-box ${item.colorClass}`}></span>
                        <span className="legend-label">{item.label}</span>
                    </div>
                ))}
            </div>
            <div className="vertical-bar-chart">
                {data.map((barItem) => {
                     const totalValue = barItem.values.reduce((sum, seg) => sum + seg.value, 0);
                     if (totalValue === 0) {
                         return (
                            <div key={barItem.label} className="vertical-bar-item" style={{justifyContent: 'flex-end', cursor: 'default'}}>
                                 <div className="vertical-bar" style={{height: '100%', backgroundColor: 'transparent'}}></div>
                                 <span className="vertical-bar-label" title={barItem.label}>{barItem.label}</span>
                             </div>
                         )
                     }
                     return (
                        <div key={barItem.label} className="vertical-bar-item" style={{justifyContent: 'flex-end', cursor: 'default'}}>
                             <div className="vertical-bar" style={{height: isAnimated ? `${(totalValue / maxValue) * 100}%` : '0%', background: 'transparent'}}>
                                 <div className="vertical-stacked-bar">
                                     {barItem.values.filter(seg => seg.value > 0).map((segment, index) => (
                                         <div
                                             key={index}
                                             className={`vertical-bar-segment ${segment.colorClass}`}
                                             style={{ height: `${(segment.value / totalValue) * 100}%` }}
                                             onClick={() => onClick(barItem.label, segment.status)}
                                         >
                                             <span className="vertical-bar-segment-value">
                                                 {segment.value.toLocaleString('fa-IR')}
                                             </span>
                                         </div>
                                     ))}
                                 </div>
                             </div>
                             <span className="vertical-bar-label" title={barItem.label}>{barItem.label}</span>
                         </div>
                    )
                })}
            </div>
        </div>
    );
};