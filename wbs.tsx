import React, { useState, useEffect, useMemo } from 'react';
import { Approval, WBSItem } from './types';
import { AddIcon, CloseIcon, DeleteIcon, GraphIcon, MinusIcon, PlusIcon, SubdirectoryArrowRightIcon } from './icons';

const WBSGraphModal = ({ isOpen, onClose, approval, wbsItems }: {
    isOpen: boolean;
    onClose: () => void;
    approval: Approval | null;
    wbsItems: WBSItem[];
}) => {
    if (!isOpen || !approval) return null;

    const childrenMap = useMemo(() => {
        const map = new Map<number | null, WBSItem[]>();
        wbsItems.forEach(item => {
            const parentId = item.parentId ?? null;
            if (!map.has(parentId)) map.set(parentId, []);
            map.get(parentId)!.push(item);
        });
        return map;
    }, [wbsItems]);
    
    const aggregatedValues = useMemo(() => {
        const valueMap = new Map<number, { weight: number, actual: number }>();
        const reversedData = [...wbsItems].reverse();

        for (const item of reversedData) {
            const children = childrenMap.get(item.id) || [];
            if (children.length === 0) {
                valueMap.set(item.id, {
                    weight: item.weight,
                    actual: item.weight * item.actualProgress,
                });
            } else {
                let totalWeight = 0;
                let totalActualProgress = 0;
                
                children.forEach(child => {
                    const childValues = valueMap.get(child.id);
                    if (childValues) {
                        totalWeight += childValues.weight;
                        totalActualProgress += childValues.actual;
                    }
                });
                
                valueMap.set(item.id, {
                    weight: totalWeight,
                    actual: totalActualProgress,
                });
            }
        }
        return valueMap;
    }, [wbsItems, childrenMap]);

    const projectAggregates = useMemo(() => {
        const rootItems = childrenMap.get(null) || [];
        if (rootItems.length === 0) return { weight: 0, actualProgress: 0 };

        let totalWeight = 0;
        let totalActualValue = 0;

        rootItems.forEach(root => {
            const rootAggs = aggregatedValues.get(root.id);
            if (rootAggs) {
                totalWeight += rootAggs.weight;
                totalActualValue += rootAggs.actual;
            }
        });
        
        return {
            weight: totalWeight,
            actualProgress: totalWeight > 0 ? (totalActualValue / totalWeight) : 0,
        };
    }, [childrenMap, aggregatedValues]);


    const renderTreeNodes = (parentId: number | null): React.ReactNode => {
        const children = childrenMap.get(parentId) || [];
        if (children.length === 0) return null;

        return (
            <ul>
                {children.map((item) => {
                    const aggregates = aggregatedValues.get(item.id);
                    const weight = aggregates?.weight ?? 0;
                    const actualProgress = weight > 0 ? (aggregates?.actual ?? 0) / weight : 0;
                    
                    return (
                        <li key={item.id}>
                            <div className="wbs-graph-node">
                                <div className="wbs-graph-node-title">{item.name}</div>
                                <div className="wbs-graph-node-stats">
                                    <span>وزن: <strong>{weight.toFixed(0)}</strong></span>
                                    <span>پیشرفت: <strong>{actualProgress.toFixed(1)}%</strong></span>
                                </div>
                                <div className="wbs-graph-progress-bar-container">
                                    <div className="wbs-graph-progress-bar" style={{ width: `${actualProgress}%` }}></div>
                                </div>
                            </div>
                            {renderTreeNodes(item.id)}
                        </li>
                    );
                })}
            </ul>
        );
    };

    return (
        <div className="modal-backdrop">
            <div className="modal-content wbs-graph-modal-content">
                <div className="modal-header">
                    <h2>ساختار گرافیکی WBS: {approval.title}</h2>
                    <button onClick={onClose} className="modal-close-btn" aria-label="بستن"><CloseIcon /></button>
                </div>
                <div className="modal-body">
                    <div className="wbs-graph-tree">
                         <ul>
                            <li>
                                <div className="wbs-graph-node is-root">
                                    <div className="wbs-graph-node-title">{approval.title}</div>
                                    <div className="wbs-graph-node-stats">
                                        <span>مجموع وزن: <strong>{projectAggregates.weight.toFixed(0)}</strong></span>
                                        <span>پیشرفت کل: <strong>{projectAggregates.actualProgress.toFixed(1)}%</strong></span>
                                    </div>
                                    <div className="wbs-graph-progress-bar-container">
                                        <div className="wbs-graph-progress-bar" style={{ width: `${projectAggregates.actualProgress}%` }}></div>
                                    </div>
                                </div>
                                {renderTreeNodes(null)}
                            </li>
                        </ul>
                    </div>
                </div>
                <div className="form-actions">
                    <button className="cancel-button" onClick={onClose}>بستن</button>
                </div>
            </div>
        </div>
    );
};

export const WBSTab = ({ approval, data, setData }: { approval: Approval, data: WBSItem[], setData: (data: WBSItem[]) => void }) => {
    const [expandedIds, setExpandedIds] = useState<Set<number>>(new Set());
    const [isGraphModalOpen, setIsGraphModalOpen] = useState(false);

    const childrenMap = useMemo(() => {
        const map = new Map<number | null, WBSItem[]>();
        data.forEach(item => {
            const parentId = item.parentId ?? null;
            if (!map.has(parentId)) map.set(parentId, []);
            map.get(parentId)!.push(item);
        });
        return map;
    }, [data]);

    useEffect(() => {
        const allParentIds = new Set(data.filter(item => childrenMap.has(item.id)).map(item => item.id));
        setExpandedIds(allParentIds);
    }, [data, childrenMap]);
    
    const calculatePlannedProgress = (startDateStr: string, endDateStr: string): number => {
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const startDate = new Date(startDateStr);
        startDate.setHours(0, 0, 0, 0);

        const endDate = new Date(endDateStr);
        endDate.setHours(23, 59, 59, 999);

        if (isNaN(startDate.getTime()) || isNaN(endDate.getTime()) || startDate > endDate) {
            return 0;
        }

        if (today < startDate) return 0;
        if (today > endDate) return 100;
        const totalDuration = endDate.getTime() - startDate.getTime();
        if (totalDuration <= 0) return 100;
        const elapsedDuration = today.getTime() - startDate.getTime();
        const progress = (elapsedDuration / totalDuration) * 100;

        return Math.max(0, Math.min(100, Math.round(progress)));
    };

    const aggregatedValues = useMemo(() => {
        const valueMap = new Map<number, { weight: number, planned: number, actual: number, minDate: string | null, maxDate: string | null }>();
        const reversedData = [...data].reverse();

        for (const item of reversedData) {
            const children = childrenMap.get(item.id) || [];
            if (children.length === 0) {
                const planned = calculatePlannedProgress(item.startDate, item.endDate);
                valueMap.set(item.id, {
                    weight: item.weight,
                    planned: item.weight * planned,
                    actual: item.weight * item.actualProgress,
                    minDate: item.startDate,
                    maxDate: item.endDate
                });
            } else {
                let totalWeight = 0;
                let totalPlannedProgress = 0;
                let totalActualProgress = 0;
                const childDates: Date[] = [];

                children.forEach(child => {
                    const childValues = valueMap.get(child.id);
                    if (childValues) {
                        totalWeight += childValues.weight;
                        totalPlannedProgress += childValues.planned;
                        totalActualProgress += childValues.actual;
                        if (childValues.minDate) childDates.push(new Date(childValues.minDate));
                        if (childValues.maxDate) childDates.push(new Date(childValues.maxDate));
                    }
                });
                
                const validDates = childDates.filter(d => !isNaN(d.getTime()));
                const minDate = validDates.length > 0 ? new Date(Math.min(...validDates.map(d => d.getTime()))) : null;
                const maxDate = validDates.length > 0 ? new Date(Math.max(...validDates.map(d => d.getTime()))) : null;

                valueMap.set(item.id, {
                    weight: totalWeight,
                    planned: totalPlannedProgress,
                    actual: totalActualProgress,
                    minDate: minDate ? minDate.toISOString().split('T')[0] : null,
                    maxDate: maxDate ? maxDate.toISOString().split('T')[0] : null,
                });
            }
        }
        return valueMap;
    }, [data, childrenMap, calculatePlannedProgress]);
    
    const projectAggregates = useMemo(() => {
        const rootItems = childrenMap.get(null) || [];
        if (rootItems.length === 0) return { weight: 0, plannedProgress: 0, actualProgress: 0, minDate: null, maxDate: null };

        let totalWeight = 0;
        let totalPlannedValue = 0;
        let totalActualValue = 0;
        const rootDates: Date[] = [];

        rootItems.forEach(root => {
            const rootAggs = aggregatedValues.get(root.id);
            if (rootAggs) {
                totalWeight += rootAggs.weight;
                totalPlannedValue += rootAggs.planned;
                totalActualValue += rootAggs.actual;
                if (rootAggs.minDate) rootDates.push(new Date(rootAggs.minDate));
                if (rootAggs.maxDate) rootDates.push(new Date(rootAggs.maxDate));
            }
        });
        
        const validDates = rootDates.filter(d => !isNaN(d.getTime()));
        const minDate = validDates.length > 0 ? new Date(Math.min(...validDates.map(d => d.getTime()))) : null;
        const maxDate = validDates.length > 0 ? new Date(Math.max(...validDates.map(d => d.getTime()))) : null;

        return {
            weight: totalWeight,
            plannedProgress: totalWeight > 0 ? (totalPlannedValue / totalWeight) : 0,
            actualProgress: totalWeight > 0 ? (totalActualValue / totalWeight) : 0,
            minDate: minDate ? minDate.toISOString().split('T')[0] : '',
            maxDate: maxDate ? maxDate.toISOString().split('T')[0] : ''
        };
    }, [childrenMap, aggregatedValues]);


    const toggleExpand = (id: number) => {
        setExpandedIds(prev => {
            const newSet = new Set(prev);
            if (newSet.has(id)) newSet.delete(id);
            else newSet.add(id);
            return newSet;
        });
    };

    const handleUpdateItem = (id: number, field: keyof WBSItem, value: any) => {
        setData(data.map(item => item.id === id ? { ...item, [field]: value } : item));
    };

    const handleAddActivity = (parentId: number | null = null) => {
        const today = new Date().toISOString().split('T')[0];
        const newItem: WBSItem = {
            id: Date.now(), parentId, name: 'فعالیت جدید', weight: 10,
            startDate: today, endDate: today, actualProgress: 0
        };
        setData([...data, newItem]);
        if(parentId) setExpandedIds(prev => new Set(prev).add(parentId));
    };

    const handleDeleteActivity = (id: number) => {
        if (window.confirm('آیا از حذف این فعالیت و تمام زیرمجموعه‌های آن اطمینان دارید؟')) {
            const idsToDelete = new Set<number>([id]);
            let changed = true;
            while(changed) {
                changed = false;
                data.forEach(item => {
                    if(item.parentId !== null && idsToDelete.has(item.parentId) && !idsToDelete.has(item.id)) {
                        idsToDelete.add(item.id);
                        changed = true;
                    }
                });
            }
            setData(data.filter(item => !idsToDelete.has(item.id)));
        }
    };

    const renderActivityRows = (parentId: number | null, depth: number): JSX.Element[] => {
        const children = childrenMap.get(parentId) || [];
        return children.map(item => {
            const isParent = (childrenMap.get(item.id) || []).length > 0;
            const isExpanded = expandedIds.has(item.id);
            const aggregates = aggregatedValues.get(item.id);

            const displayWeight = isParent ? aggregates?.weight || 0 : item.weight;
            const displayPlanned = isParent ? ((aggregates?.planned || 0) / (aggregates?.weight || 1)) : calculatePlannedProgress(item.startDate, item.endDate);
            const displayActual = isParent ? ((aggregates?.actual || 0) / (aggregates?.weight || 1)) : item.actualProgress;
            const displayStartDate = isParent ? aggregates?.minDate || '' : item.startDate;
            const displayEndDate = isParent ? aggregates?.maxDate || '' : item.endDate;
            
            const rowClass = isParent ? 'wbs-parent-row' : 'wbs-leaf-row';

            return (
                <React.Fragment key={item.id}>
                    <tr className={rowClass}>
                        <td>
                            <div className="activity-name-cell" style={{ paddingRight: `${depth * 24}px` }}>
                                {isParent ? (
                                    <span className="wbs-toggle-icon" onClick={() => toggleExpand(item.id)}>{isExpanded ? <MinusIcon /> : <PlusIcon />}</span>
                                ) : ( <span className="wbs-icon-placeholder" /> )}
                                {depth > 0 && <SubdirectoryArrowRightIcon />}
                                <input type="text" value={item.name} onChange={e => handleUpdateItem(item.id, 'name', e.target.value)} className="inline-edit-input" />
                            </div>
                        </td>
                        <td><input type="number" value={displayWeight.toFixed(0)} readOnly={isParent} onChange={e => handleUpdateItem(item.id, 'weight', parseFloat(e.target.value) || 0)} className="inline-edit-input" /></td>
                        <td><input type="date" value={displayStartDate} readOnly={isParent} onChange={e => handleUpdateItem(item.id, 'startDate', e.target.value)} className="inline-edit-input" /></td>
                        <td><input type="date" value={displayEndDate} readOnly={isParent} onChange={e => handleUpdateItem(item.id, 'endDate', e.target.value)} className="inline-edit-input" /></td>
                        <td>
                            <div className="progress-bar-container">
                                <div className="progress-bar planned" style={{ width: `${displayPlanned}%` }}></div>
                                <span className="progress-bar-text">{displayPlanned.toFixed(1)}%</span>
                            </div>
                        </td>
                        <td>
                           <div className="progress-bar-container">
                                <div className="progress-bar" style={{ width: `${displayActual}%` }}></div>
                                <input type="number" value={displayActual.toFixed(0)} readOnly={isParent} min="0" max="100" onChange={e => handleUpdateItem(item.id, 'actualProgress', Math.max(0, Math.min(100, parseFloat(e.target.value) || 0)))} className="inline-edit-input progress-input" />
                           </div>
                        </td>
                        <td className="actions-cell">
                            <span className="action-icon" title="افزودن زیرفعالیت" onClick={() => handleAddActivity(item.id)}><PlusIcon /></span>
                            <span className="action-icon" title="حذف" onClick={() => handleDeleteActivity(item.id)}><DeleteIcon /></span>
                        </td>
                    </tr>
                    {isParent && isExpanded && renderActivityRows(item.id, depth + 1)}
                </React.Fragment>
            );
        });
    };

    return (
        <div className="wbs-container">
            <div className="table-toolbar" style={{ justifyContent: 'flex-start', marginBottom: '16px', gap: '12px' }}>
                <button onClick={() => handleAddActivity(null)} className="add-button"><AddIcon /> افزودن فعالیت اصلی</button>
                <button onClick={() => setIsGraphModalOpen(true)} className="secondary-button"><GraphIcon /> ساختار گرافیکی</button>
            </div>
            <div className="table-container" style={{maxHeight: '50vh'}}>
                <table className="approvals-table wbs-table">
                    <thead>
                        <tr>
                            <th style={{width: '35%'}}>نام فعالیت</th>
                            <th style={{width: '10%'}}>وزن</th>
                            <th>شروع</th>
                            <th>پایان</th>
                            <th>پیشرفت برنامه‌ای</th>
                            <th style={{width: '12%'}}>پیشرفت واقعی</th>
                            <th style={{width: '100px'}}>عملیات</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr className="wbs-summary-row">
                            <td className="summary-title">{approval.title}</td>
                            <td>{projectAggregates.weight.toFixed(0)}</td>
                            <td>{projectAggregates.minDate ? new Date(projectAggregates.minDate).toLocaleDateString('fa-IR') : '-'}</td>
                            <td>{projectAggregates.maxDate ? new Date(projectAggregates.maxDate).toLocaleDateString('fa-IR') : '-'}</td>
                            <td>
                                <div className="progress-bar-container">
                                    <div className="progress-bar planned" style={{ width: `${projectAggregates.plannedProgress}%` }}></div>
                                    <span className="progress-bar-text">{projectAggregates.plannedProgress.toFixed(1)}%</span>
                                </div>
                            </td>
                            <td>
                                <div className="progress-bar-container">
                                    <div className="progress-bar" style={{ width: `${projectAggregates.actualProgress}%` }}></div>
                                    <span className="progress-bar-text">{projectAggregates.actualProgress.toFixed(1)}%</span>
                                </div>
                            </td>
                            <td></td>
                        </tr>
                        {data.length === 0 ? (
                             <tr><td colSpan={7} style={{textAlign: 'center', padding: '24px'}}>هیچ فعالیتی ثبت نشده است.</td></tr>
                        ) : renderActivityRows(null, 0)}
                    </tbody>
                </table>
            </div>
             <WBSGraphModal 
                isOpen={isGraphModalOpen} 
                onClose={() => setIsGraphModalOpen(false)} 
                approval={approval} 
                wbsItems={data} 
            />
        </div>
    );
}
