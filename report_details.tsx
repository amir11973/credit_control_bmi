import React, { useState, useEffect, useMemo } from 'react';
import { 
    ReportsData, InvestmentCostItem, ApprovedFacilityItem, ForeignFacilityItem, CollateralItem,
    BuildingAndLandscapingData, BuildingCostItem, BuildingDetailItem,
    InstallationsData, InstallationCostItem, InstallationDetailItem,
    MachineryAndEquipmentData, MachineryCostItem, MachineryDetailItem,
    VehiclesData, VehicleCostItem, VehicleDetailItem,
    ExpertReportItem, ImageItem 
} from './types';
import { AddIcon, DeleteIcon, FileIcon, PlusIcon } from './icons';
import { 
    initialForeignFacilities, initialCollaterals, initialBuildingAndLandscapingData, 
    initialInstallationsData, initialMachineryAndEquipmentData, initialVehiclesData,
    initialInvestmentCosts, initialApprovedFacilities
} from './constants';

export const CostAnalysisTableTab = ({ data }: { data: ReportsData }) => {

    const calculatedData = useMemo(() => {
        interface CostSummary {
            actual_completed: number; actual_required: number;
            plan_completed: number; plan_required: number;
        }

        const aggregateCosts = (items: any[]): CostSummary => {
            return (items || []).reduce((acc, item) => {
                acc.actual_completed += Number(item.actual_completed) || 0;
                acc.actual_required += Number(item.actual_required) || 0;
                acc.plan_completed += Number(item.plan_completed) || 0;
                acc.plan_required += Number(item.plan_required) || 0;
                return acc;
            }, { actual_completed: 0, actual_required: 0, plan_completed: 0, plan_required: 0 });
        };

        const building = aggregateCosts(data.buildingAndLandscaping.costs);
        const installationsInternal = aggregateCosts(data.installations.costs.filter(c => c.type === 'internal'));
        const installationsExternal = aggregateCosts(data.installations.costs.filter(c => c.type === 'external'));
        const machineryInternal = aggregateCosts(data.machineryAndEquipment.costs.filter(c => c.type === 'internal'));
        const machineryExternal = aggregateCosts(data.machineryAndEquipment.costs.filter(c => c.type === 'external'));
        const vehicles = aggregateCosts(data.vehicles.costs);
        
        const rowDefinitions = [
            { id: 1, name: '۱- ساختمان و محوطه سازی', data: building },
            { id: 2, name: '۲- تاسیسات داخلی', data: installationsInternal },
            { id: 3, name: '۳- تاسیسات خارجی', data: installationsExternal },
            { id: 4, name: 'جمع تاسیسات', isSummary: true, children: [installationsInternal, installationsExternal] },
            { id: 5, name: '۴- ماشین آلات و تجهیزات داخلی', data: machineryInternal },
            { id: 6, name: '۵- ماشین آلات و تجهیزات خارجی', data: machineryExternal },
            { id: 7, name: 'جمع ماشین آلات و تجهیزات', isSummary: true, children: [machineryInternal, machineryExternal] },
            { id: 8, name: '۶- وسایط نقلیه', data: vehicles },
            { id: 9, name: 'جمع كل', isGrandTotal: true, children: [building, installationsInternal, installationsExternal, machineryInternal, machineryExternal, vehicles] }
        ];

        return rowDefinitions.map(rowDef => {
            let rowData: CostSummary;
            if (rowDef.isSummary || rowDef.isGrandTotal) {
                rowData = rowDef.children.reduce((acc, child) => {
                    acc.actual_completed += child.actual_completed;
                    acc.actual_required += child.actual_required;
                    acc.plan_completed += child.plan_completed;
                    acc.plan_required += child.plan_required;
                    return acc;
                }, { actual_completed: 0, actual_required: 0, plan_completed: 0, plan_required: 0 });
            } else {
                rowData = rowDef.data;
            }

            const real_completed = rowData.actual_completed;
            const real_required = rowData.actual_required;
            const real_total = real_completed + real_required;
            
            const plan_completed = rowData.plan_completed;
            const plan_required = rowData.plan_required;
            const plan_total = plan_completed + plan_required;

            const diff_completed_amount = real_completed - plan_completed;
            const diff_completed_percent = plan_completed > 0 ? (diff_completed_amount / plan_completed) * 100 : 0;
            const diff_required_amount = real_required - plan_required;
            const diff_required_percent = plan_required > 0 ? (diff_required_amount / plan_required) * 100 : 0;
            const diff_total_amount = real_total - plan_total;
            const diff_total_percent = plan_total > 0 ? (diff_total_amount / plan_total) * 100 : 0;

            return {
                ...rowDef,
                real_completed, real_required, real_total,
                plan_completed, plan_required, plan_total,
                diff_completed_amount, diff_completed_percent,
                diff_required_amount, diff_required_percent,
                diff_total_amount, diff_total_percent,
            };
        });

    }, [data]);
    
    const renderCell = (value: number, isPercent = false) => (
        <td>
            <input 
                type="text" 
                value={isPercent ? `${value.toFixed(1)}%` : value.toLocaleString('fa-IR', {maximumFractionDigits: 0})}
                readOnly
                className="inline-edit-input"
            />
        </td>
    );

    return (
        <div>
            <div className="table-container" style={{ maxHeight: 'calc(80vh - 150px)', overflow: 'auto' }}>
                <table className="approvals-table investment-cost-table">
                    <thead>
                        <tr>
                            <th rowSpan={3}>ردیف</th>
                            <th rowSpan={3} style={{ minWidth: '250px' }}>نام بخش</th>
                            <th colSpan={3}>برآورد هزینه های واقعی*</th>
                            <th colSpan={3}>برآورد هزینه ها براساس طرح مصوب</th>
                            <th colSpan={6}>میزان افزایش/کاهش نسبت به طرح مصوب</th>
                        </tr>
                        <tr>
                            <th rowSpan={2}>انجام شده</th>
                            <th rowSpan={2}>مورد نیاز<br/>(واقعی روز)</th>
                            <th rowSpan={2}>جمع</th>
                            
                            <th rowSpan={2}>انجام شده</th>
                            <th rowSpan={2}>مورد نیاز</th>
                            <th rowSpan={2}>جمع</th>
                            
                            <th colSpan={2}>انجام شده</th>
                            <th colSpan={2}>مورد نیاز</th>
                            <th colSpan={2}>جمع</th>
                        </tr>
                        <tr>
                            <th>مبلغ</th>
                            <th>درصد</th>
                            <th>مبلغ</th>
                            <th>درصد</th>
                            <th>مبلغ</th>
                            <th>درصد</th>
                        </tr>
                    </thead>
                    <tbody>
                        {calculatedData.map(row => (
                            <tr key={row.id} className={row.isGrandTotal ? "investment-grand-total" : row.isSummary ? "wbs-summary-row" : ""}>
                                <td>{row.name.split('-')[0]}</td>
                                <td>{row.name.split('-').slice(1).join('-').trim()}</td>
                                
                                {renderCell(row.real_completed)}
                                {renderCell(row.real_required)}
                                {renderCell(row.real_total)}
                                
                                {renderCell(row.plan_completed)}
                                {renderCell(row.plan_required)}
                                {renderCell(row.plan_total)}

                                {renderCell(row.diff_completed_amount)}
                                {renderCell(row.diff_completed_percent, true)}
                                {renderCell(row.diff_required_amount)}
                                {renderCell(row.diff_required_percent, true)}
                                {renderCell(row.diff_total_amount)}
                                {renderCell(row.diff_total_percent, true)}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
             <p style={{fontSize: '0.8rem', color: '#475569', margin: '8px 0 16px 0', lineHeight: 1.6}}>* چنانچه در هر یک از بخشهای مصوب، هزینه ها بیش از ۲۰ درصد افزایش داشته باشد، ایجاب می نماید قیمتهای واقعی نیز برآورد گردد، در غیر اینصورت برآورد هزینه ها بر اساس طرح مصوب خواهد بود. قیمت واقعی قیمتی است که مجری طرح بر اساس مدارک و مستندات مثبته ابرازی بابت انجام اقدام مشخص و یا خرید کالایی پرداخت نموده است.</p>
        </div>
    );
};

export const ForeignFacilitiesTableTab = ({ data, setData }: { data: ForeignFacilityItem[], setData: (data: ForeignFacilityItem[]) => void }) => {
    
    useEffect(() => {
        if (!data || data.length === 0) {
            setData(JSON.parse(JSON.stringify(initialForeignFacilities)));
        }
    }, [data, setData]);
    
    const handleInputChange = (id: number, field: keyof ForeignFacilityItem, value: string) => {
        const isNumeric = ['approvedAmount', 'conversionRate', 'rialEquivalentInVisit'].includes(field);
        const finalValue = isNumeric ? (parseFloat(value) || 0) : value;
        const updatedData = data.map(item =>
            item.id === id ? { ...item, [field]: finalValue } : item
        );
        setData(updatedData);
    };

    const handleAddItem = () => {
        const newItem: ForeignFacilityItem = {
            id: Date.now(),
            sectionName: '',
            currencyType: '',
            approvedAmount: 0,
            conversionRate: 0,
            rialEquivalentInVisit: 0
        };
        setData([...data, newItem]);
    };

    const handleDeleteItem = (id: number) => {
        if (window.confirm('آیا از حذف این ردیف اطمینان دارید؟')) {
            setData(data.filter(item => item.id !== id));
        }
    };
    
    const totals = useMemo(() => {
        return data.reduce((acc, item) => {
            acc.approvedAmount += item.approvedAmount;
            acc.rialEquivalentInPlan += (item.approvedAmount * item.conversionRate);
            acc.rialEquivalentInVisit += item.rialEquivalentInVisit;
            return acc;
        }, { approvedAmount: 0, rialEquivalentInPlan: 0, rialEquivalentInVisit: 0 });
    }, [data]);

    if (!data) {
        return <div className="placeholder-view"><p>در حال بارگذاری جدول...</p></div>;
    }

    return (
        <div>
            <div className="table-toolbar" style={{ justifyContent: 'space-between', marginBottom: '16px', alignItems: 'center' }}>
                 <h3 style={{ margin: 0 }}>جدول تسهیلات مصوب ارزی در طرح</h3>
                <button onClick={handleAddItem} className="add-button"><AddIcon /> افزودن ردیف</button>
            </div>
            <div className="table-container" style={{ maxHeight: '65vh', overflow: 'auto' }}>
                <table className="approvals-table investment-cost-table">
                    <thead>
                        <tr>
                            <th>ردیف</th>
                            <th>نام بخش</th>
                            <th>نوع ارز</th>
                            <th>مبلغ ارزی مصوب</th>
                            <th>نرخ تسعیر</th>
                            <th>معادل ریالی در طرح مصوب<br/>(میلیون ریال)</th>
                            <th>معادل ریالی در بازدید<br/>(میلیون ریال)</th>
                            <th>عملیات</th>
                        </tr>
                    </thead>
                    <tbody>
                        {data.map((item, index) => (
                            <tr key={item.id}>
                                <td>{index + 1}</td>
                                <td><input type="text" value={item.sectionName} onChange={e => handleInputChange(item.id, 'sectionName', e.target.value)} className="inline-edit-input" /></td>
                                <td><input type="text" value={item.currencyType} onChange={e => handleInputChange(item.id, 'currencyType', e.target.value)} className="inline-edit-input" /></td>
                                <td><input type="number" value={item.approvedAmount} onChange={e => handleInputChange(item.id, 'approvedAmount', e.target.value)} className="inline-edit-input" /></td>
                                <td><input type="number" value={item.conversionRate} onChange={e => handleInputChange(item.id, 'conversionRate', e.target.value)} className="inline-edit-input" /></td>
                                <td>
                                    <input 
                                        type="number" 
                                        value={((item.approvedAmount * item.conversionRate) / 1_000_000).toFixed(2)} 
                                        className="inline-edit-input" 
                                        readOnly 
                                    />
                                </td>
                                <td><input type="number" value={item.rialEquivalentInVisit} onChange={e => handleInputChange(item.id, 'rialEquivalentInVisit', e.target.value)} className="inline-edit-input" /></td>
                                <td className="actions-cell">
                                    <span className="action-icon" title="حذف" onClick={() => handleDeleteItem(item.id)}><DeleteIcon /></span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                    <tfoot>
                        <tr className="wbs-summary-row">
                            <td colSpan={3}>جمع کل</td>
                            <td>{totals.approvedAmount.toLocaleString('fa-IR')}</td>
                            <td></td>
                            <td>{((totals.rialEquivalentInPlan) / 1_000_000).toLocaleString('fa-IR', {minimumFractionDigits: 2, maximumFractionDigits: 2})}</td>
                            <td>{totals.rialEquivalentInVisit.toLocaleString('fa-IR')}</td>
                            <td></td>
                        </tr>
                    </tfoot>
                </table>
            </div>
        </div>
    );
};

export const CollateralsTableTab = ({ data, setData }: { data: CollateralItem[], setData: (data: CollateralItem[]) => void }) => {
    
    const handleInputChange = (id: number, field: keyof CollateralItem, value: string) => {
        const isNumeric = field === 'amount';
        const finalValue = isNumeric ? (parseFloat(value) || 0) : value;
        const updatedData = (data || []).map(item =>
            item.id === id ? { ...item, [field]: finalValue } : item
        );
        setData(updatedData);
    };

    const handleAddItem = () => {
        const newItem: CollateralItem = {
            id: Date.now(),
            type: '',
            amount: 0,
        };
        setData([...(data || []), newItem]);
    };

    const handleDeleteItem = (id: number) => {
        if (window.confirm('آیا از حذف این ردیف اطمینان دارید؟')) {
            setData((data || []).filter(item => item.id !== id));
        }
    };
    
    const totalAmount = useMemo(() => {
        return (data || []).reduce((acc, item) => acc + (item.amount || 0), 0);
    }, [data]);

    if (!data) {
        return <div className="placeholder-view"><p>در حال بارگذاری جدول...</p></div>;
    }

    return (
        <div>
            <div className="table-toolbar" style={{ justifyContent: 'space-between', marginBottom: '16px', alignItems: 'center' }}>
                 <h3 style={{ margin: 0 }}>جدول وثایق و تضمینات ماخوذه</h3>
                <button onClick={handleAddItem} className="add-button"><AddIcon /> افزودن ردیف</button>
            </div>
            <div className="table-container" style={{ maxHeight: '65vh', overflow: 'auto' }}>
                <table className="approvals-table investment-cost-table">
                    <thead>
                        <tr>
                            <th style={{width: '80px'}}>ردیف</th>
                            <th>نوع وثیقه / تضمین</th>
                            <th>مبلغ ترهین / تضمین</th>
                            <th style={{width: '100px'}}>عملیات</th>
                        </tr>
                    </thead>
                    <tbody>
                        {data.map((item, index) => (
                            <tr key={item.id}>
                                <td>{index + 1}</td>
                                <td><input type="text" value={item.type} onChange={e => handleInputChange(item.id, 'type', e.target.value)} className="inline-edit-input" /></td>
                                <td><input type="number" value={item.amount} onChange={e => handleInputChange(item.id, 'amount', e.target.value)} className="inline-edit-input" /></td>
                                <td className="actions-cell">
                                    <span className="action-icon" title="حذف" onClick={() => handleDeleteItem(item.id)}><DeleteIcon /></span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                    <tfoot>
                        <tr className="wbs-summary-row">
                            <td colSpan={2}>جمع کل</td>
                            <td>{totalAmount.toLocaleString('fa-IR')}</td>
                            <td></td>
                        </tr>
                    </tfoot>
                </table>
            </div>
        </div>
    );
};

export const BuildingAndLandscapingTab = ({ data, setData }: { data: BuildingAndLandscapingData, setData: (data: BuildingAndLandscapingData) => void }) => {
    
    useEffect(() => {
        if (!data) {
            setData(JSON.parse(JSON.stringify(initialBuildingAndLandscapingData)));
        }
    }, [data, setData]);

    const handleCostChange = (id: number, field: keyof BuildingCostItem, value: string | number) => {
        const isNumeric = typeof value === 'number' || !isNaN(Number(value));
        const finalValue = isNumeric ? Number(value) : value;
        const updatedCosts = data.costs.map(item =>
            item.id === id ? { ...item, [field]: finalValue } : item
        );
        setData({ ...data, costs: updatedCosts });
    };
    
    const handleDetailChange = (id: number, field: keyof BuildingDetailItem, value: string) => {
        const updatedDetails = data.details.map(item =>
            item.id === id ? { ...item, [field]: value } : item
        );
        setData({ ...data, details: updatedDetails });
    };

    const handleTextAreaChange = (field: 'costExplanation' | 'changeReasons', value: string) => {
        setData({ ...data, [field]: value });
    };

    const handleAddRow = (table: 'costs' | 'details') => {
        if (table === 'costs') {
            const newItem: BuildingCostItem = { id: Date.now(), description: '', specifications: '', actual_completed: 0, actual_required: 0, plan_completed: 0, plan_required: 0 };
            setData({ ...data, costs: [...data.costs, newItem] });
        } else {
            const newItem: BuildingDetailItem = { id: Date.now(), description: '', plan_specifications: '', actual_physical_description: '', discrepancy_description: '', discrepancy_compliance: '' };
            setData({ ...data, details: [...data.details, newItem] });
        }
    };

    const handleDeleteRow = (table: 'costs' | 'details', id: number) => {
        if (window.confirm('آیا از حذف این ردیف اطمینان دارید؟')) {
            if (table === 'costs') {
                setData({ ...data, costs: data.costs.filter(item => item.id !== id) });
            } else {
                setData({ ...data, details: data.details.filter(item => item.id !== id) });
            }
        }
    };

    const costCalculations = useMemo(() => {
        const calcs = new Map<number, { actual_total: number, plan_total: number, discrepancy: number }>();
        let totals = {
            actual_completed: 0, actual_required: 0, actual_total: 0,
            plan_completed: 0, plan_required: 0, plan_total: 0, discrepancy: 0
        };

        (data?.costs || []).forEach(item => {
            const actual_total = item.actual_completed + item.actual_required;
            const plan_total = item.plan_completed + item.plan_required;
            const discrepancy = actual_total - plan_total;
            calcs.set(item.id, { actual_total, plan_total, discrepancy });

            totals.actual_completed += item.actual_completed;
            totals.actual_required += item.actual_required;
            totals.plan_completed += item.plan_completed;
            totals.plan_required += item.plan_required;
        });

        totals.actual_total = totals.actual_completed + totals.actual_required;
        totals.plan_total = totals.plan_completed + totals.plan_required;
        totals.discrepancy = totals.actual_total - totals.plan_total;

        return { calcs, totals };
    }, [data?.costs]);


    if (!data) {
        return <div className="placeholder-view"><p>در حال بارگذاری...</p></div>;
    }

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <h3 style={{ margin: 0 }}>الف) ساختمان و محوطه سازی</h3>
                <button onClick={() => handleAddRow('costs')} className="add-button" style={{padding: '6px 10px', fontSize: '0.8rem'}}><PlusIcon /> افزودن ردیف</button>
            </div>
            <div className="table-container" style={{maxHeight: 'none'}}>
                <table className="approvals-table investment-cost-table">
                    <thead>
                        <tr>
                            <th rowSpan={3}>ردیف</th>
                            <th rowSpan={3}>شرح</th>
                            <th rowSpan={3}>مشخصات</th>
                            <th colSpan={4}>هزینه های واقعی*</th>
                            <th colSpan={3}>هزینه ها بر اساس طرح مصوب</th>
                            <th rowSpan={3}>مبلغ مغایرت نسبت به طرح مصوب</th>
                            <th rowSpan={3}>عملیات</th>
                        </tr>
                        <tr>
                            <th colSpan={2}>بازدید کارشناس رسمی</th>
                            <th rowSpan={2}>جمع</th>
                            <th rowSpan={2} style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}></th>
                            <th rowSpan={2}>انجام شده</th>
                            <th rowSpan={2}>مورد نیاز</th>
                            <th rowSpan={2}>جمع</th>
                        </tr>
                        <tr>
                            <th>برآورد هزینه های انجام شده</th>
                            <th>برآورد هزینه های مورد نیاز تا تکمیل</th>
                        </tr>
                    </thead>
                    <tbody>
                        {data.costs.map((item, index) => {
                            const calcs = costCalculations.calcs.get(item.id);
                            return (
                            <tr key={item.id}>
                                <td>{index + 1}</td>
                                <td><input type="text" value={item.description} onChange={e => handleCostChange(item.id, 'description', e.target.value)} className="inline-edit-input"/></td>
                                <td><input type="text" value={item.specifications} onChange={e => handleCostChange(item.id, 'specifications', e.target.value)} className="inline-edit-input"/></td>
                                <td><input type="number" value={item.actual_completed} onChange={e => handleCostChange(item.id, 'actual_completed', e.target.value)} className="inline-edit-input"/></td>
                                <td><input type="number" value={item.actual_required} onChange={e => handleCostChange(item.id, 'actual_required', e.target.value)} className="inline-edit-input"/></td>
                                <td><input type="number" value={calcs?.actual_total || 0} readOnly className="inline-edit-input"/></td>
                                <td></td>
                                <td><input type="number" value={item.plan_completed} onChange={e => handleCostChange(item.id, 'plan_completed', e.target.value)} className="inline-edit-input"/></td>
                                <td><input type="number" value={item.plan_required} onChange={e => handleCostChange(item.id, 'plan_required', e.target.value)} className="inline-edit-input"/></td>
                                <td><input type="number" value={calcs?.plan_total || 0} readOnly className="inline-edit-input"/></td>
                                <td><input type="number" value={calcs?.discrepancy || 0} readOnly className="inline-edit-input"/></td>
                                <td className="actions-cell">
                                    <span className="action-icon" title="حذف" onClick={() => handleDeleteRow('costs', item.id)}><DeleteIcon /></span>
                                </td>
                            </tr>
                        )})}
                    </tbody>
                    <tfoot>
                        <tr className="wbs-summary-row">
                            <td colSpan={3}>جمع</td>
                            <td><input type="number" value={costCalculations.totals.actual_completed} readOnly className="inline-edit-input"/></td>
                            <td><input type="number" value={costCalculations.totals.actual_required} readOnly className="inline-edit-input"/></td>
                            <td><input type="number" value={costCalculations.totals.actual_total} readOnly className="inline-edit-input"/></td>
                            <td></td>
                            <td><input type="number" value={costCalculations.totals.plan_completed} readOnly className="inline-edit-input"/></td>
                            <td><input type="number" value={costCalculations.totals.plan_required} readOnly className="inline-edit-input"/></td>
                            <td><input type="number" value={costCalculations.totals.plan_total} readOnly className="inline-edit-input"/></td>
                            <td><input type="number" value={costCalculations.totals.discrepancy} readOnly className="inline-edit-input"/></td>
                            <td></td>
                        </tr>
                    </tfoot>
                </table>
            </div>
            <p style={{fontSize: '0.8rem', color: '#475569', margin: '8px 0 16px 0', lineHeight: 1.6}}>* چنانچه در هر یک از بخشهای مصوب، هزینه ها بیش از ۲۰ درصد افزایش داشته باشد، ایجاب می نماید قیمتهای واقعی نیز برآورد گردد، در غیر اینصورت برآورد هزینه ها بر اساس طرح مصوب خواهد بود. قیمت واقعی قیمتی است که مجری طرح بر اساس مدارک و مستندات مثبته ابرازی بابت انجام اقدام مشخص و یا خرید کالایی پرداخت نموده است.</p>
            <div className="form-group">
                <label style={{fontWeight: 'normal'}}>توضیح در خصوص اینکه با توجه به میزان هزینه های انجام شده در این بخش ، آیا تسهیلات پرداختی بانک به مصرف رسیده است؟</label>
                <textarea value={data.costExplanation} onChange={e => handleTextAreaChange('costExplanation', e.target.value)} className="action-notes-textarea" rows={3}/>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px', marginTop: '24px' }}>
                <h3 style={{ margin: 0 }}>الف-۱) توضیحات تفصیلی در خصوص اقدامات انجام شده و مغایرت ها در بخش ساختمان و محوطه سازی طرح</h3>
                <button onClick={() => handleAddRow('details')} className="add-button" style={{padding: '6px 10px', fontSize: '0.8rem'}}><PlusIcon /> افزودن ردیف</button>
            </div>
            <div className="table-container" style={{maxHeight: 'none'}}>
                <table className="approvals-table investment-cost-table">
                     <thead>
                        <tr>
                            <th>ردیف</th>
                            <th>شرح</th>
                            <th>مشخصات در طرح مصوب</th>
                            <th>توضیح اقدامات فیزیکی انجام شده در بازدید کارشناس رسمی</th>
                            <th>شرح مغایرت اجرایی نسبت به طرح مصوب (متراژ، ابعاد، مشخصات فنی و ...)</th>
                            <th>تطبیق/عدم تطبیق مغایرت ایجاد شده با طرح مصوب</th>
                            <th>عملیات</th>
                        </tr>
                    </thead>
                    <tbody>
                        {data.details.map((item, index) => (
                            <tr key={item.id}>
                                <td>{index + 1}</td>
                                <td><input type="text" value={item.description} onChange={e => handleDetailChange(item.id, 'description', e.target.value)} className="inline-edit-input"/></td>
                                <td><input type="text" value={item.plan_specifications} onChange={e => handleDetailChange(item.id, 'plan_specifications', e.target.value)} className="inline-edit-input"/></td>
                                <td><input type="text" value={item.actual_physical_description} onChange={e => handleDetailChange(item.id, 'actual_physical_description', e.target.value)} className="inline-edit-input"/></td>
                                <td><input type="text" value={item.discrepancy_description} onChange={e => handleDetailChange(item.id, 'discrepancy_description', e.target.value)} className="inline-edit-input"/></td>
                                <td>
                                    <select value={item.discrepancy_compliance} onChange={e => handleDetailChange(item.id, 'discrepancy_compliance', e.target.value)} className="inline-edit-input">
                                        <option value="">انتخاب</option>
                                        <option value="تطبیق">تطبیق</option>
                                        <option value="عدم تطبیق">عدم تطبیق</option>
                                        <option value="مورد ندارد">مورد ندارد</option>
                                    </select>
                                </td>
                                <td className="actions-cell">
                                    <span className="action-icon" title="حذف" onClick={() => handleDeleteRow('details', item.id)}><DeleteIcon /></span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <div className="form-group" style={{marginTop: '24px'}}>
                <label style={{fontWeight: 'bold', fontSize: '1.1rem', marginBottom: '8px'}}>الف-۲) دلایل تغییرات نسبت به طرح مصوب:</label>
                <textarea value={data.changeReasons} onChange={e => handleTextAreaChange('changeReasons', e.target.value)} className="text-report-area" rows={5}/>
            </div>
        </div>
    );
};

export const InstallationsTab = ({ data, setData }: { data: InstallationsData, setData: (data: InstallationsData) => void }) => {
    
    useEffect(() => {
        if (!data) {
            setData(JSON.parse(JSON.stringify(initialInstallationsData)));
        }
    }, [data, setData]);

    const handleCostChange = (id: number, field: keyof InstallationCostItem, value: string | number) => {
        const isNumeric = typeof value === 'number' || !isNaN(Number(value));
        const finalValue = isNumeric ? Number(value) : value;
        const updatedCosts = data.costs.map(item =>
            item.id === id ? { ...item, [field]: finalValue } : item
        );
        setData({ ...data, costs: updatedCosts });
    };
    
    const handleDetailChange = (id: number, field: keyof InstallationDetailItem, value: string) => {
        const updatedDetails = data.details.map(item =>
            item.id === id ? { ...item, [field]: value } : item
        );
        setData({ ...data, details: updatedDetails });
    };

    const handleTextAreaChange = (field: keyof InstallationsData, value: string) => {
        setData({ ...data, [field]: value });
    };

    const handleAddRow = (table: 'costs' | 'details', type: 'internal' | 'external') => {
        if (table === 'costs') {
            const newItem: InstallationCostItem = { id: Date.now(), type, description: '', specifications: '', actual_completed: 0, actual_required: 0, plan_completed: 0, plan_required: 0 };
            setData({ ...data, costs: [...data.costs, newItem] });
        } else {
            const newItem: InstallationDetailItem = { id: Date.now(), type, description: '', plan_specifications: '', actual_physical_description: '', discrepancy_description: '', discrepancy_compliance: '' };
            setData({ ...data, details: [...data.details, newItem] });
        }
    };

    const handleDeleteRow = (table: 'costs' | 'details', id: number) => {
        if (window.confirm('آیا از حذف این ردیف اطمینان دارید؟')) {
            if (table === 'costs') {
                setData({ ...data, costs: data.costs.filter(item => item.id !== id) });
            } else {
                setData({ ...data, details: data.details.filter(item => item.id !== id) });
            }
        }
    };
    
    const costCalculations = useMemo(() => {
        const rowCalcs = new Map<number, { actual_total: number, plan_total: number, discrepancy: number }>();
        const summary = {
            internal: { actual_completed: 0, actual_required: 0, actual_total: 0, plan_completed: 0, plan_required: 0, plan_total: 0, discrepancy: 0 },
            external: { actual_completed: 0, actual_required: 0, actual_total: 0, plan_completed: 0, plan_required: 0, plan_total: 0, discrepancy: 0 },
            grand: { actual_completed: 0, actual_required: 0, actual_total: 0, plan_completed: 0, plan_required: 0, plan_total: 0, discrepancy: 0 },
        };
        
        (data?.costs || []).forEach(item => {
            const actual_total = item.actual_completed + item.actual_required;
            const plan_total = item.plan_completed + item.plan_required;
            const discrepancy = actual_total - plan_total;
            rowCalcs.set(item.id, { actual_total, plan_total, discrepancy });

            const typeSummary = summary[item.type];
            typeSummary.actual_completed += item.actual_completed;
            typeSummary.actual_required += item.actual_required;
            typeSummary.plan_completed += item.plan_completed;
            typeSummary.plan_required += item.plan_required;
        });

        for (const type of ['internal', 'external']) {
            const s = summary[type as 'internal' | 'external'];
            s.actual_total = s.actual_completed + s.actual_required;
            s.plan_total = s.plan_completed + s.plan_required;
            s.discrepancy = s.actual_total - s.plan_total;
        }

        for (const key in summary.grand) {
           (summary.grand as any)[key] = (summary.internal as any)[key] + (summary.external as any)[key];
        }

        return { rowCalcs, summary };

    }, [data?.costs]);
    
    if (!data) {
        return <div className="placeholder-view"><p>در حال بارگذاری...</p></div>;
    }
    
    const renderCostRows = (type: 'internal' | 'external') => {
        return (data.costs || []).filter(item => item.type === type).map((item, index) => {
            const calcs = costCalculations.rowCalcs.get(item.id);
            return (
                <tr key={item.id}>
                    <td>{index + 1}</td>
                    <td><input type="text" value={item.description} onChange={e => handleCostChange(item.id, 'description', e.target.value)} className="inline-edit-input"/></td>
                    <td><input type="text" value={item.specifications} onChange={e => handleCostChange(item.id, 'specifications', e.target.value)} className="inline-edit-input"/></td>
                    <td><input type="number" value={item.actual_completed} onChange={e => handleCostChange(item.id, 'actual_completed', Number(e.target.value))} className="inline-edit-input"/></td>
                    <td><input type="number" value={item.actual_required} onChange={e => handleCostChange(item.id, 'actual_required', Number(e.target.value))} className="inline-edit-input"/></td>
                    <td><input type="number" value={calcs?.actual_total || 0} readOnly className="inline-edit-input"/></td>
                    <td><input type="number" value={item.plan_completed} onChange={e => handleCostChange(item.id, 'plan_completed', Number(e.target.value))} className="inline-edit-input"/></td>
                    <td><input type="number" value={item.plan_required} onChange={e => handleCostChange(item.id, 'plan_required', Number(e.target.value))} className="inline-edit-input"/></td>
                    <td><input type="number" value={calcs?.plan_total || 0} readOnly className="inline-edit-input"/></td>
                    <td><input type="number" value={calcs?.discrepancy || 0} readOnly className="inline-edit-input"/></td>
                    <td className="actions-cell">
                        <span className="action-icon" title="حذف" onClick={() => handleDeleteRow('costs', item.id)}><DeleteIcon /></span>
                    </td>
                </tr>
            )
        })
    };
    
    const renderSummaryRow = (type: 'internal' | 'external' | 'grand', title: string) => {
        const summary = costCalculations.summary[type];
        return (
             <tr className="wbs-summary-row">
                <td colSpan={3}>{title}</td>
                <td><input type="number" value={summary.actual_completed} readOnly className="inline-edit-input"/></td>
                <td><input type="number" value={summary.actual_required} readOnly className="inline-edit-input"/></td>
                <td><input type="number" value={summary.actual_total} readOnly className="inline-edit-input"/></td>
                <td><input type="number" value={summary.plan_completed} readOnly className="inline-edit-input"/></td>
                <td><input type="number" value={summary.plan_required} readOnly className="inline-edit-input"/></td>
                <td><input type="number" value={summary.plan_total} readOnly className="inline-edit-input"/></td>
                <td><input type="number" value={summary.discrepancy} readOnly className="inline-edit-input"/></td>
                <td></td>
            </tr>
        )
    };

    const renderDetailRows = (type: 'internal' | 'external') => {
       return (data.details || []).filter(item => item.type === type).map((item, index) => (
            <tr key={item.id}>
                <td>{index + 1}</td>
                <td><input type="text" value={item.description} onChange={e => handleDetailChange(item.id, 'description', e.target.value)} className="inline-edit-input"/></td>
                <td><input type="text" value={item.plan_specifications} onChange={e => handleDetailChange(item.id, 'plan_specifications', e.target.value)} className="inline-edit-input"/></td>
                <td><input type="text" value={item.actual_physical_description} onChange={e => handleDetailChange(item.id, 'actual_physical_description', e.target.value)} className="inline-edit-input"/></td>
                <td><input type="text" value={item.discrepancy_description} onChange={e => handleDetailChange(item.id, 'discrepancy_description', e.target.value)} className="inline-edit-input"/></td>
                <td>
                    <select value={item.discrepancy_compliance} onChange={e => handleDetailChange(item.id, 'discrepancy_compliance', e.target.value)} className="inline-edit-input">
                        <option value="">انتخاب</option>
                        <option value="تطبیق">تطبیق</option>
                        <option value="عدم تطبیق">عدم تطبیق</option>
                        <option value="مورد ندارد">مورد ندارد</option>
                    </select>
                </td>
                <td className="actions-cell">
                    <span className="action-icon" title="حذف" onClick={() => handleDeleteRow('details', item.id)}><DeleteIcon /></span>
                </td>
            </tr>
        ));
    };


    return (
        <div>
            <h3 style={{ margin: 0, marginBottom: '8px' }}>ب) تاسیسات</h3>
            <div className="table-container" style={{maxHeight: 'none'}}>
                <table className="approvals-table investment-cost-table">
                     <thead>
                        <tr>
                            <th rowSpan={3}>ردیف</th>
                            <th rowSpan={3}>شرح</th>
                            <th rowSpan={3}>مشخصات</th>
                            <th colSpan={3}>هزینه های واقعی*</th>
                            <th colSpan={3}>هزینه ها بر اساس طرح مصوب</th>
                            <th rowSpan={3}>مبلغ مغایرت نسبت به طرح مصوب</th>
                            <th rowSpan={3}>عملیات</th>
                        </tr>
                         <tr>
                            <th colSpan={2}>بازدید کارشناس رسمی</th>
                            <th rowSpan={2}>جمع</th>
                            <th rowSpan={2}>انجام شده</th>
                            <th rowSpan={2}>مورد نیاز</th>
                            <th rowSpan={2}>جمع</th>
                        </tr>
                        <tr>
                            <th>برآورد هزینه های انجام شده</th>
                            <th>برآورد هزینه های مورد نیاز تا تکمیل</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr className="group-header"><td colSpan={11} style={{textAlign: 'right', padding: '8px 16px'}}>
                            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                                <span>تاسیسات داخلی</span>
                                <button onClick={() => handleAddRow('costs', 'internal')} className="add-button" style={{padding: '4px 8px', fontSize: '0.75rem'}}><PlusIcon /> افزودن ردیف</button>
                            </div>
                        </td></tr>
                        {renderCostRows('internal')}
                        {renderSummaryRow('internal', 'جمع تاسیسات داخلی')}

                        <tr className="group-header"><td colSpan={11} style={{textAlign: 'right', padding: '8px 16px'}}>
                             <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                                <span>تاسیسات خارجی</span>
                                <button onClick={() => handleAddRow('costs', 'external')} className="add-button" style={{padding: '4px 8px', fontSize: '0.75rem'}}><PlusIcon /> افزودن ردیف</button>
                            </div>
                        </td></tr>
                        {renderCostRows('external')}
                        {renderSummaryRow('external', 'جمع تاسیسات خارجی')}
                    </tbody>
                    <tfoot>
                        {renderSummaryRow('grand', 'جمع کل')}
                    </tfoot>
                </table>
            </div>
            <p style={{fontSize: '0.8rem', color: '#475569', margin: '8px 0 16px 0', lineHeight: 1.6}}>* چنانچه در هر یک از بخشهای مصوب، هزینه ها بیش از ۲۰ درصد افزایش داشته باشد، ایجاب می نماید قیمتهای واقعی نیز برآورد گردد، در غیر اینصورت برآورد هزینه ها بر اساس طرح مصوب خواهد بود. قیمت واقعی قیمتی است که مجری طرح بر اساس مدارک و مستندات مثبته ابرازی بابت انجام اقدام مشخص و یا خرید کالایی پرداخت نموده است.</p>
            <div className="form-group">
                <label style={{fontWeight: 'normal'}}>توضیح در خصوص اینکه با توجه به میزان هزینه های انجام شده در بخش تاسیسات داخلی ، آیا تسهیلات پرداختی بانک به مصرف رسیده است؟</label>
                <textarea value={data.internalFundUsageExplanation} onChange={e => handleTextAreaChange('internalFundUsageExplanation', e.target.value)} className="action-notes-textarea" rows={3}/>
            </div>
             <div className="form-group" style={{marginTop: '16px'}}>
                <label style={{fontWeight: 'normal'}}>توضیح در خصوص اینکه با توجه به میزان هزینه های انجام شده در بخش تاسیسات خارجی ، آیا تسهیلات پرداختی بانک به مصرف رسیده است؟</label>
                <textarea value={data.externalFundUsageExplanation} onChange={e => handleTextAreaChange('externalFundUsageExplanation', e.target.value)} className="action-notes-textarea" rows={3}/>
            </div>
            <h3 style={{ margin: 0, marginBottom: '8px', marginTop: '24px' }}>ب-۱) توضیحات تفصیلی در خصوص اقدامات انجام شده و مغایرت ها در بخش تاسیسات طرح</h3>
            <div className="table-container" style={{maxHeight: 'none'}}>
                <table className="approvals-table investment-cost-table">
                     <thead>
                        <tr>
                            <th>ردیف</th>
                            <th>شرح</th>
                            <th>مشخصات در طرح مصوب</th>
                            <th>توضیح اقدامات فیزیکی انجام شده در بازدید</th>
                            <th>شرح مغایرت اجرایی نسبت به طرح مصوب (متراژ، ابعاد، مشخصات فنی و ...)</th>
                            <th>تطبیق/عدم تطبیق مغایرت ایجاد شده با طرح مصوب</th>
                            <th>عملیات</th>
                        </tr>
                    </thead>
                    <tbody>
                         <tr className="group-header"><td colSpan={7} style={{textAlign: 'right', padding: '8px 16px'}}>
                            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                                <span>تاسیسات داخلی</span>
                                <button onClick={() => handleAddRow('details', 'internal')} className="add-button" style={{padding: '4px 8px', fontSize: '0.75rem'}}><PlusIcon /> افزودن ردیف</button>
                            </div>
                        </td></tr>
                        {renderDetailRows('internal')}
                        <tr><td colSpan={7}>
                             <div className="form-group" style={{margin: '8px'}}>
                                <textarea value={data.internalDetailsExplanation} onChange={e => handleTextAreaChange('internalDetailsExplanation', e.target.value)} className="action-notes-textarea" rows={3} placeholder="توضیحات تکمیلی برای تاسیسات داخلی..."/>
                            </div>
                        </td></tr>

                        <tr className="group-header"><td colSpan={7} style={{textAlign: 'right', padding: '8px 16px'}}>
                             <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                                <span>تاسیسات خارجی</span>
                                <button onClick={() => handleAddRow('details', 'external')} className="add-button" style={{padding: '4px 8px', fontSize: '0.75rem'}}><PlusIcon /> افزودن ردیف</button>
                            </div>
                        </td></tr>
                        {renderDetailRows('external')}
                         <tr><td colSpan={7}>
                             <div className="form-group" style={{margin: '8px'}}>
                                <textarea value={data.externalDetailsExplanation} onChange={e => handleTextAreaChange('externalDetailsExplanation', e.target.value)} className="action-notes-textarea" rows={3} placeholder="توضیحات تکمیلی برای تاسیسات خارجی..."/>
                            </div>
                        </td></tr>
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export const MachineryAndEquipmentTab = ({ data, setData }: { data: MachineryAndEquipmentData, setData: (data: MachineryAndEquipmentData) => void }) => {
    
    useEffect(() => {
        if (!data) {
            setData(JSON.parse(JSON.stringify(initialMachineryAndEquipmentData)));
        }
    }, [data, setData]);

    const handleCostChange = (id: number, field: keyof MachineryCostItem, value: string | number) => {
        const isNumeric = typeof value === 'number' || !isNaN(Number(value));
        const finalValue = isNumeric ? Number(value) : value;
        const updatedCosts = (data.costs || []).map(item =>
            item.id === id ? { ...item, [field]: finalValue } : item
        );
        setData({ ...data, costs: updatedCosts });
    };
    
    const handleDetailChange = (id: number, field: keyof MachineryDetailItem, value: string) => {
        const updatedDetails = (data.details || []).map(item =>
            item.id === id ? { ...item, [field]: value } : item
        );
        setData({ ...data, details: updatedDetails });
    };

    const handleTextAreaChange = (field: keyof MachineryAndEquipmentData, value: string) => {
        setData({ ...data, [field]: value });
    };

    const handleAddRow = (table: 'costs' | 'details', type: 'internal' | 'external') => {
        if (table === 'costs') {
            const newItem: MachineryCostItem = { id: Date.now(), type, description: '', specifications: '', actual_completed: 0, actual_required: 0, plan_completed: 0, plan_required: 0 };
            setData({ ...data, costs: [...(data.costs || []), newItem] });
        } else {
            const newItem: MachineryDetailItem = { id: Date.now(), type, description: '', plan_specifications: '', actual_physical_description: '', discrepancy_description: '', discrepancy_compliance: '' };
            setData({ ...data, details: [...(data.details || []), newItem] });
        }
    };

    const handleDeleteRow = (table: 'costs' | 'details', id: number) => {
        if (window.confirm('آیا از حذف این ردیف اطمینان دارید؟')) {
            if (table === 'costs') {
                setData({ ...data, costs: (data.costs || []).filter(item => item.id !== id) });
            } else {
                setData({ ...data, details: (data.details || []).filter(item => item.id !== id) });
            }
        }
    };
    
    const costCalculations = useMemo(() => {
        const rowCalcs = new Map<number, { actual_total: number, plan_total: number, discrepancy: number }>();
        const summary = {
            internal: { actual_completed: 0, actual_required: 0, actual_total: 0, plan_completed: 0, plan_required: 0, plan_total: 0, discrepancy: 0 },
            external: { actual_completed: 0, actual_required: 0, actual_total: 0, plan_completed: 0, plan_required: 0, plan_total: 0, discrepancy: 0 },
            grand: { actual_completed: 0, actual_required: 0, actual_total: 0, plan_completed: 0, plan_required: 0, plan_total: 0, discrepancy: 0 },
        };
        
        (data?.costs || []).forEach(item => {
            const actual_total = item.actual_completed + item.actual_required;
            const plan_total = item.plan_completed + item.plan_required;
            const discrepancy = actual_total - plan_total;
            rowCalcs.set(item.id, { actual_total, plan_total, discrepancy });

            const typeSummary = summary[item.type];
            typeSummary.actual_completed += item.actual_completed;
            typeSummary.actual_required += item.actual_required;
            typeSummary.plan_completed += item.plan_completed;
            typeSummary.plan_required += item.plan_required;
        });

        for (const type of ['internal', 'external']) {
            const s = summary[type as 'internal' | 'external'];
            s.actual_total = s.actual_completed + s.actual_required;
            s.plan_total = s.plan_completed + s.plan_required;
            s.discrepancy = s.actual_total - s.plan_total;
        }

        for (const key in summary.grand) {
           (summary.grand as any)[key] = (summary.internal as any)[key] + (summary.external as any)[key];
        }

        return { rowCalcs, summary };

    }, [data?.costs]);
    
    if (!data) {
        return <div className="placeholder-view"><p>در حال بارگذاری...</p></div>;
    }
    
    const renderCostRows = (type: 'internal' | 'external') => {
        return (data.costs || []).filter(item => item.type === type).map((item, index) => {
            const calcs = costCalculations.rowCalcs.get(item.id);
            return (
                <tr key={item.id}>
                    <td>{index + 1}</td>
                    <td><input type="text" value={item.description} onChange={e => handleCostChange(item.id, 'description', e.target.value)} className="inline-edit-input"/></td>
                    <td><input type="text" value={item.specifications} onChange={e => handleCostChange(item.id, 'specifications', e.target.value)} className="inline-edit-input"/></td>
                    <td><input type="number" value={item.actual_completed} onChange={e => handleCostChange(item.id, 'actual_completed', Number(e.target.value))} className="inline-edit-input"/></td>
                    <td><input type="number" value={item.actual_required} onChange={e => handleCostChange(item.id, 'actual_required', Number(e.target.value))} className="inline-edit-input"/></td>
                    <td><input type="number" value={calcs?.actual_total || 0} readOnly className="inline-edit-input"/></td>
                    <td><input type="number" value={item.plan_completed} onChange={e => handleCostChange(item.id, 'plan_completed', Number(e.target.value))} className="inline-edit-input"/></td>
                    <td><input type="number" value={item.plan_required} onChange={e => handleCostChange(item.id, 'plan_required', Number(e.target.value))} className="inline-edit-input"/></td>
                    <td><input type="number" value={calcs?.plan_total || 0} readOnly className="inline-edit-input"/></td>
                    <td><input type="number" value={calcs?.discrepancy || 0} readOnly className="inline-edit-input"/></td>
                    <td className="actions-cell">
                        <span className="action-icon" title="حذف" onClick={() => handleDeleteRow('costs', item.id)}><DeleteIcon /></span>
                    </td>
                </tr>
            )
        })
    };
    
    const renderSummaryRow = (type: 'internal' | 'external' | 'grand', title: string) => {
        const summary = costCalculations.summary[type];
        return (
             <tr className="wbs-summary-row">
                <td colSpan={3}>{title}</td>
                <td><input type="number" value={summary.actual_completed} readOnly className="inline-edit-input"/></td>
                <td><input type="number" value={summary.actual_required} readOnly className="inline-edit-input"/></td>
                <td><input type="number" value={summary.actual_total} readOnly className="inline-edit-input"/></td>
                <td><input type="number" value={summary.plan_completed} readOnly className="inline-edit-input"/></td>
                <td><input type="number" value={summary.plan_required} readOnly className="inline-edit-input"/></td>
                <td><input type="number" value={summary.plan_total} readOnly className="inline-edit-input"/></td>
                <td><input type="number" value={summary.discrepancy} readOnly className="inline-edit-input"/></td>
                <td></td>
            </tr>
        )
    };

    const renderDetailRows = (type: 'internal' | 'external') => {
       return (data.details || []).filter(item => item.type === type).map((item, index) => (
            <tr key={item.id}>
                <td>{index + 1}</td>
                <td><input type="text" value={item.description} onChange={e => handleDetailChange(item.id, 'description', e.target.value)} className="inline-edit-input"/></td>
                <td><input type="text" value={item.plan_specifications} onChange={e => handleDetailChange(item.id, 'plan_specifications', e.target.value)} className="inline-edit-input"/></td>
                <td><input type="text" value={item.actual_physical_description} onChange={e => handleDetailChange(item.id, 'actual_physical_description', e.target.value)} className="inline-edit-input"/></td>
                <td><input type="text" value={item.discrepancy_description} onChange={e => handleDetailChange(item.id, 'discrepancy_description', e.target.value)} className="inline-edit-input"/></td>
                <td>
                    <select value={item.discrepancy_compliance} onChange={e => handleDetailChange(item.id, 'discrepancy_compliance', e.target.value)} className="inline-edit-input">
                        <option value="">انتخاب</option>
                        <option value="تطبیق">تطبیق</option>
                        <option value="عدم تطبیق">عدم تطبیق</option>
                        <option value="مورد ندارد">مورد ندارد</option>
                    </select>
                </td>
                <td className="actions-cell">
                    <span className="action-icon" title="حذف" onClick={() => handleDeleteRow('details', item.id)}><DeleteIcon /></span>
                </td>
            </tr>
        ));
    };


    return (
        <div>
            <h3 style={{ margin: 0, marginBottom: '8px' }}>ج) ماشین آلات و تجهیزات</h3>
            <div className="table-container" style={{maxHeight: 'none'}}>
                <table className="approvals-table investment-cost-table">
                     <thead>
                        <tr>
                            <th rowSpan={3}>ردیف</th>
                            <th rowSpan={3}>شرح</th>
                            <th rowSpan={3}>مشخصات</th>
                            <th colSpan={3}>هزینه های واقعی*</th>
                            <th colSpan={3}>هزینه ها بر اساس طرح مصوب</th>
                            <th rowSpan={3}>مبلغ مغایرت نسبت به طرح مصوب</th>
                            <th rowSpan={3}>عملیات</th>
                        </tr>
                         <tr>
                            <th colSpan={2}>بازدید کارشناس رسمی</th>
                            <th rowSpan={2}>جمع</th>
                            <th rowSpan={2}>انجام شده</th>
                            <th rowSpan={2}>مورد نیاز</th>
                            <th rowSpan={2}>جمع</th>
                        </tr>
                        <tr>
                            <th>برآورد هزینه های انجام شده</th>
                            <th>برآورد هزینه های مورد نیاز تا تکمیل</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr className="group-header"><td colSpan={11} style={{textAlign: 'right', padding: '8px 16px'}}>
                            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                                <span>ماشین آلات و تجهیزات داخلی</span>
                                <button onClick={() => handleAddRow('costs', 'internal')} className="add-button" style={{padding: '4px 8px', fontSize: '0.75rem'}}><PlusIcon /> افزودن ردیف</button>
                            </div>
                        </td></tr>
                        {renderCostRows('internal')}
                        {renderSummaryRow('internal', 'جمع ماشین آلات و تجهیزات داخلی')}

                        <tr className="group-header"><td colSpan={11} style={{textAlign: 'right', padding: '8px 16px'}}>
                             <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                                <span>ماشین آلات و تجهیزات خارجی</span>
                                <button onClick={() => handleAddRow('costs', 'external')} className="add-button" style={{padding: '4px 8px', fontSize: '0.75rem'}}><PlusIcon /> افزودن ردیف</button>
                            </div>
                        </td></tr>
                        {renderCostRows('external')}
                        {renderSummaryRow('external', 'جمع ماشین آلات و تجهیزات خارجی')}
                    </tbody>
                    <tfoot>
                        {renderSummaryRow('grand', 'جمع کل')}
                    </tfoot>
                </table>
            </div>
            <p style={{fontSize: '0.8rem', color: '#475569', margin: '8px 0 16px 0', lineHeight: 1.6}}>* چنانچه در هر یک از بخشهای مصوب، هزینه ها بیش از ۲۰ درصد افزایش داشته باشد، ایجاب می نماید قیمتهای واقعی نیز برآورد گردد، در غیر اینصورت برآورد هزینه ها بر اساس طرح مصوب خواهد بود. قیمت واقعی قیمتی است که مجری طرح بر اساس مدارک و مستندات مثبته ابرازی بابت انجام اقدام مشخص و یا خرید کالایی پرداخت نموده است.</p>
            <div className="form-group">
                <label style={{fontWeight: 'normal'}}>توضیح در خصوص اینکه با توجه به میزان هزینه های انجام شده در بخش ماشین آلات و تجهیزات داخلی ، آیا تسهیلات پرداختی بانک به مصرف رسیده است؟</label>
                <textarea value={data.internalFundUsageExplanation} onChange={e => handleTextAreaChange('internalFundUsageExplanation', e.target.value)} className="action-notes-textarea" rows={3}/>
            </div>
             <div className="form-group" style={{marginTop: '16px'}}>
                <label style={{fontWeight: 'normal'}}>توضیح در خصوص اینکه با توجه به میزان هزینه های انجام شده در بخش ماشین آلات و تجهیزات خارجی ، آیا تسهیلات پرداختی بانک به مصرف رسیده است؟</label>
                <textarea value={data.externalFundUsageExplanation} onChange={e => handleTextAreaChange('externalFundUsageExplanation', e.target.value)} className="action-notes-textarea" rows={3}/>
            </div>

            <h3 style={{ margin: 0, marginBottom: '8px', marginTop: '24px' }}>ج-۱) توضیحات تفصیلی در خصوص اقدامات انجام شده و مغایرت ها در بخش ماشین آلات و تجهیزات طرح</h3>
            <div className="table-container" style={{maxHeight: 'none'}}>
                <table className="approvals-table investment-cost-table">
                     <thead>
                        <tr>
                            <th>ردیف</th>
                            <th>شرح</th>
                            <th>مشخصات در طرح مصوب</th>
                            <th>توضیح اقدامات فیزیکی انجام شده در بازدید</th>
                            <th>شرح مغایرت اجرایی نسبت به طرح مصوب (متراژ، ابعاد، مشخصات فنی و ...)</th>
                            <th>تطبیق/عدم تطبیق مغایرت ایجاد شده با طرح مصوب</th>
                            <th>عملیات</th>
                        </tr>
                    </thead>
                    <tbody>
                         <tr className="group-header"><td colSpan={7} style={{textAlign: 'right', padding: '8px 16px'}}>
                            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                                <span>ماشین آلات و تجهیزات داخلی</span>
                                <button onClick={() => handleAddRow('details', 'internal')} className="add-button" style={{padding: '4px 8px', fontSize: '0.75rem'}}><PlusIcon /> افزودن ردیف</button>
                            </div>
                        </td></tr>
                        {renderDetailRows('internal')}

                        <tr className="group-header"><td colSpan={7} style={{textAlign: 'right', padding: '8px 16px'}}>
                             <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                                <span>ماشین آلات و تجهیزات خارجی</span>
                                <button onClick={() => handleAddRow('details', 'external')} className="add-button" style={{padding: '4px 8px', fontSize: '0.75rem'}}><PlusIcon /> افزودن ردیف</button>
                            </div>
                        </td></tr>
                        {renderDetailRows('external')}
                    </tbody>
                </table>
            </div>

            <div style={{marginTop: '24px'}}>
                <label style={{fontWeight: 'bold', fontSize: '1.1rem', marginBottom: '8px', display: 'block'}}>ج-۲) دلایل تغییرات نسبت به طرح مصوب:</label>
                <div className="form-group">
                    <label>ماشین آلات و تجهیزات داخلی:</label>
                     <textarea value={data.internalChangeReasons} onChange={e => handleTextAreaChange('internalChangeReasons', e.target.value)} className="action-notes-textarea" rows={3}/>
                </div>
                <div className="form-group" style={{marginTop: '16px'}}>
                    <label>ماشین آلات و تجهیزات خارجی:</label>
                     <textarea value={data.externalChangeReasons} onChange={e => handleTextAreaChange('externalChangeReasons', e.target.value)} className="action-notes-textarea" rows={3}/>
                </div>
            </div>
        </div>
    );
};

export const VehiclesTab = ({ data, setData }: { data: VehiclesData, setData: (data: VehiclesData) => void }) => {
    
    useEffect(() => {
        if (!data) {
            setData(JSON.parse(JSON.stringify(initialVehiclesData)));
        }
    }, [data, setData]);

    const handleCostChange = (id: number, field: keyof VehicleCostItem, value: string | number) => {
        const isNumeric = typeof value === 'number' || !isNaN(Number(value));
        const finalValue = isNumeric ? Number(value) : value;
        const updatedCosts = (data.costs || []).map(item =>
            item.id === id ? { ...item, [field]: finalValue } : item
        );
        setData({ ...data, costs: updatedCosts });
    };
    
    const handleDetailChange = (id: number, field: keyof VehicleDetailItem, value: string) => {
        const updatedDetails = (data.details || []).map(item =>
            item.id === id ? { ...item, [field]: value } : item
        );
        setData({ ...data, details: updatedDetails });
    };

    const handleTextAreaChange = (field: 'costExplanation' | 'changeReasons', value: string) => {
        setData({ ...data, [field]: value });
    };

    const handleAddRow = (table: 'costs' | 'details') => {
        if (table === 'costs') {
            const newItem: VehicleCostItem = { id: Date.now(), description: '', specifications: '', actual_completed: 0, actual_required: 0, plan_completed: 0, plan_required: 0 };
            setData({ ...data, costs: [...(data.costs || []), newItem] });
        } else {
            const newItem: VehicleDetailItem = { id: Date.now(), description: '', plan_specifications: '', actual_physical_description: '', discrepancy_description: '', discrepancy_compliance: '' };
            setData({ ...data, details: [...(data.details || []), newItem] });
        }
    };

    const handleDeleteRow = (table: 'costs' | 'details', id: number) => {
        if (window.confirm('آیا از حذف این ردیف اطمینان دارید؟')) {
            if (table === 'costs') {
                setData({ ...data, costs: (data.costs || []).filter(item => item.id !== id) });
            } else {
                setData({ ...data, details: (data.details || []).filter(item => item.id !== id) });
            }
        }
    };

    const costCalculations = useMemo(() => {
        const calcs = new Map<number, { actual_total: number, plan_total: number, discrepancy: number }>();
        let totals = {
            actual_completed: 0, actual_required: 0, actual_total: 0,
            plan_completed: 0, plan_required: 0, plan_total: 0, discrepancy: 0
        };

        (data?.costs || []).forEach(item => {
            const actual_total = item.actual_completed + item.actual_required;
            const plan_total = item.plan_completed + item.plan_required;
            const discrepancy = actual_total - plan_total;
            calcs.set(item.id, { actual_total, plan_total, discrepancy });

            totals.actual_completed += item.actual_completed;
            totals.actual_required += item.actual_required;
            totals.plan_completed += item.plan_completed;
            totals.plan_required += item.plan_required;
        });

        totals.actual_total = totals.actual_completed + totals.actual_required;
        totals.plan_total = totals.plan_completed + totals.plan_required;
        totals.discrepancy = totals.actual_total - totals.plan_total;

        return { calcs, totals };
    }, [data?.costs]);


    if (!data) {
        return <div className="placeholder-view"><p>در حال بارگذاری...</p></div>;
    }

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <h3 style={{ margin: 0 }}>ج) وسایط نقلیه</h3>
                <button onClick={() => handleAddRow('costs')} className="add-button" style={{padding: '6px 10px', fontSize: '0.8rem'}}><PlusIcon /> افزودن ردیف</button>
            </div>
            <div className="table-container" style={{maxHeight: 'none'}}>
                <table className="approvals-table investment-cost-table">
                    <thead>
                        <tr>
                            <th rowSpan={3}>ردیف</th>
                            <th rowSpan={3}>شرح</th>
                            <th rowSpan={3}>مشخصات</th>
                            <th colSpan={3}>هزینه های واقعی*</th>
                            <th colSpan={3}>هزینه ها بر اساس طرح مصوب</th>
                            <th rowSpan={3}>مبلغ مغایرت نسبت به طرح مصوب</th>
                            <th rowSpan={3}>عملیات</th>
                        </tr>
                        <tr>
                            <th colSpan={2}>بازدید کارشناس رسمی</th>
                            <th rowSpan={2}>جمع</th>
                            <th rowSpan={2}>انجام شده</th>
                            <th rowSpan={2}>مورد نیاز</th>
                            <th rowSpan={2}>جمع</th>
                        </tr>
                        <tr>
                            <th>برآورد هزینه های انجام شده</th>
                            <th>برآورد هزینه های مورد نیاز تا تکمیل</th>
                        </tr>
                    </thead>
                    <tbody>
                        {(data.costs || []).map((item, index) => {
                            const calcs = costCalculations.calcs.get(item.id);
                            return (
                            <tr key={item.id}>
                                <td>{index + 1}</td>
                                <td><input type="text" value={item.description} onChange={e => handleCostChange(item.id, 'description', e.target.value)} className="inline-edit-input"/></td>
                                <td><input type="text" value={item.specifications} onChange={e => handleCostChange(item.id, 'specifications', e.target.value)} className="inline-edit-input"/></td>
                                <td><input type="number" value={item.actual_completed} onChange={e => handleCostChange(item.id, 'actual_completed', e.target.value)} className="inline-edit-input"/></td>
                                <td><input type="number" value={item.actual_required} onChange={e => handleCostChange(item.id, 'actual_required', e.target.value)} className="inline-edit-input"/></td>
                                <td><input type="number" value={calcs?.actual_total || 0} readOnly className="inline-edit-input"/></td>
                                <td><input type="number" value={item.plan_completed} onChange={e => handleCostChange(item.id, 'plan_completed', e.target.value)} className="inline-edit-input"/></td>
                                <td><input type="number" value={item.plan_required} onChange={e => handleCostChange(item.id, 'plan_required', e.target.value)} className="inline-edit-input"/></td>
                                <td><input type="number" value={calcs?.plan_total || 0} readOnly className="inline-edit-input"/></td>
                                <td><input type="number" value={calcs?.discrepancy || 0} readOnly className="inline-edit-input"/></td>
                                <td className="actions-cell">
                                    <span className="action-icon" title="حذف" onClick={() => handleDeleteRow('costs', item.id)}><DeleteIcon /></span>
                                </td>
                            </tr>
                        )})}
                    </tbody>
                    <tfoot>
                        <tr className="wbs-summary-row">
                            <td colSpan={3}>جمع</td>
                            <td><input type="number" value={costCalculations.totals.actual_completed} readOnly className="inline-edit-input"/></td>
                            <td><input type="number" value={costCalculations.totals.actual_required} readOnly className="inline-edit-input"/></td>
                            <td><input type="number" value={costCalculations.totals.actual_total} readOnly className="inline-edit-input"/></td>
                            <td><input type="number" value={costCalculations.totals.plan_completed} readOnly className="inline-edit-input"/></td>
                            <td><input type="number" value={costCalculations.totals.plan_required} readOnly className="inline-edit-input"/></td>
                            <td><input type="number" value={costCalculations.totals.plan_total} readOnly className="inline-edit-input"/></td>
                            <td><input type="number" value={costCalculations.totals.discrepancy} readOnly className="inline-edit-input"/></td>
                            <td></td>
                        </tr>
                    </tfoot>
                </table>
            </div>
            <p style={{fontSize: '0.8rem', color: '#475569', margin: '8px 0 16px 0', lineHeight: 1.6}}>* چنانچه در هر یک از بخشهای مصوب، هزینه ها بیش از ۲۰ درصد افزایش داشته باشد، ایجاب می نماید قیمتهای واقعی نیز برآورد گردد، در غیر اینصورت برآورد هزینه ها بر اساس طرح مصوب خواهد بود. قیمت واقعی قیمتی است که مجری طرح بر اساس مدارک و مستندات مثبته ابرازی بابت انجام اقدام مشخص و یا خرید کالایی پرداخت نموده است.</p>
            <div className="form-group">
                <label style={{fontWeight: 'normal'}}>توضیح در خصوص اینکه با توجه به میزان هزینه های انجام شده در بخش وسایط نقلیه ، آیا تسهیلات پرداختی بانک به مصرف رسیده است؟</label>
                <textarea value={data.costExplanation} onChange={e => handleTextAreaChange('costExplanation', e.target.value)} className="action-notes-textarea" rows={3}/>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px', marginTop: '24px' }}>
                <h3 style={{ margin: 0 }}>الف-۱) توضیحات تفصیلی در خصوص اقدامات انجام شده و مغایرت ها در بخش وسایط نقلیه طرح</h3>
                <button onClick={() => handleAddRow('details')} className="add-button" style={{padding: '6px 10px', fontSize: '0.8rem'}}><PlusIcon /> افزودن ردیف</button>
            </div>
            <div className="table-container" style={{maxHeight: 'none'}}>
                <table className="approvals-table investment-cost-table">
                     <thead>
                        <tr>
                            <th>ردیف</th>
                            <th>شرح</th>
                            <th>مشخصات در طرح مصوب</th>
                            <th>توضیح اقدامات فیزیکی انجام شده در بازدید</th>
                            <th>شرح مغایرت اجرایی نسبت به طرح مصوب (متراژ، ابعاد، مشخصات فنی و ...)</th>
                            <th>تطبیق/عدم تطبیق مغایرت ایجاد شده با طرح مصوب</th>
                            <th>عملیات</th>
                        </tr>
                    </thead>
                    <tbody>
                        {(data.details || []).map((item, index) => (
                            <tr key={item.id}>
                                <td>{index + 1}</td>
                                <td><input type="text" value={item.description} onChange={e => handleDetailChange(item.id, 'description', e.target.value)} className="inline-edit-input"/></td>
                                <td><input type="text" value={item.plan_specifications} onChange={e => handleDetailChange(item.id, 'plan_specifications', e.target.value)} className="inline-edit-input"/></td>
                                <td><input type="text" value={item.actual_physical_description} onChange={e => handleDetailChange(item.id, 'actual_physical_description', e.target.value)} className="inline-edit-input"/></td>
                                <td><input type="text" value={item.discrepancy_description} onChange={e => handleDetailChange(item.id, 'discrepancy_description', e.target.value)} className="inline-edit-input"/></td>
                                <td>
                                    <select value={item.discrepancy_compliance} onChange={e => handleDetailChange(item.id, 'discrepancy_compliance', e.target.value)} className="inline-edit-input">
                                        <option value="">انتخاب</option>
                                        <option value="تطبیق">تطبیق</option>
                                        <option value="عدم تطبیق">عدم تطبیق</option>
                                        <option value="مورد ندارد">مورد ندارد</option>
                                    </select>
                                </td>
                                <td className="actions-cell">
                                    <span className="action-icon" title="حذف" onClick={() => handleDeleteRow('details', item.id)}><DeleteIcon /></span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="form-group" style={{marginTop: '24px'}}>
                <label style={{fontWeight: 'bold', fontSize: '1.1rem', marginBottom: '8px'}}>الف-۲) دلایل تغییرات نسبت به طرح مصوب:</label>
                <textarea value={data.changeReasons} onChange={e => handleTextAreaChange('changeReasons', e.target.value)} className="text-report-area" rows={5}/>
            </div>
        </div>
    );
};

export const InvestmentCostTableTab = ({ data, setData }: { data: InvestmentCostItem[], setData: (data: InvestmentCostItem[]) => void }) => {

    useEffect(() => {
        if (!data || data.length === 0) {
            setData(JSON.parse(JSON.stringify(initialInvestmentCosts)));
        }
    }, [data, setData]);

    const handleInputChange = (id: number, field: keyof InvestmentCostItem, value: string) => {
        const numericValue = parseFloat(value) || 0;
        const updatedData = data.map(item => 
            item.id === id ? { ...item, [field]: numericValue } : item
        );
        setData(updatedData);
    };

    const calculatedData = useMemo(() => {
        const results = new Map<number, any>();
        if (!data) return results;

        data.forEach(item => {
            if (item.isSummary || item.isGrandTotal) return;

            const completed_bank_total = item.completed_bank_rial + item.completed_bank_equivalent;
            const completed_total = completed_bank_total + item.completed_applicant;
            
            const required_bank_prev_total = item.required_bank_prev_rial + item.required_bank_prev_equivalent;
            const required_bank_new_total = item.required_bank_new_rial + item.required_bank_new_equivalent;
            const required_bank_total = required_bank_prev_total + required_bank_new_total;
            const required_total = required_bank_total + item.required_applicant;

            const grand_total_amount = completed_total + required_total;
            const total_bank_share = completed_bank_total + required_bank_total;
            const grand_total_bank_share_percent = grand_total_amount > 0 ? (total_bank_share / grand_total_amount) * 100 : 0;
            
            results.set(item.id, {
                completed_bank_total, completed_total,
                required_bank_prev_total, required_bank_new_total, required_bank_total, required_total,
                grand_total_amount, grand_total_bank_share_percent
            });
        });

        const summaryRowsConfig = [
            { summaryId: 4, childrenIds: [2, 3] },
            { summaryId: 7, childrenIds: [5, 6] },
        ];

        summaryRowsConfig.forEach(config => {
            const summary = {
                completed_bank_rial: 0, completed_bank_equivalent: 0, completed_applicant: 0,
                required_bank_prev_rial: 0, required_bank_prev_equivalent: 0,
                required_bank_new_rial: 0, required_bank_new_equivalent: 0,
                required_applicant: 0,
            };
            config.childrenIds.forEach(childId => {
                const childItem = data.find(i => i.id === childId);
                if (childItem) {
                    for (const key in summary) {
                        (summary as any)[key] += (childItem as any)[key];
                    }
                }
            });
            const completed_bank_total = summary.completed_bank_rial + summary.completed_bank_equivalent;
            const completed_total = completed_bank_total + summary.completed_applicant;
            const required_bank_prev_total = summary.required_bank_prev_rial + summary.required_bank_prev_equivalent;
            const required_bank_new_total = summary.required_bank_new_rial + summary.required_bank_new_equivalent;
            const required_bank_total = required_bank_prev_total + required_bank_new_total;
            const required_total = required_bank_total + summary.required_applicant;
            const grand_total_amount = completed_total + required_total;
            const total_bank_share = completed_bank_total + required_bank_total;
            const grand_total_bank_share_percent = grand_total_amount > 0 ? (total_bank_share / grand_total_amount) * 100 : 0;
            
            results.set(config.summaryId, {
                ...summary, completed_bank_total, completed_total,
                required_bank_prev_total, required_bank_new_total, required_bank_total, required_total,
                grand_total_amount, grand_total_bank_share_percent
            });
        });
        
        const grandTotalConfig = { summaryId: 9, childrenIds: [1, 4, 7, 8]};
        const grandTotalSummary = {
                completed_bank_rial: 0, completed_bank_equivalent: 0, completed_applicant: 0,
                required_bank_prev_rial: 0, required_bank_prev_equivalent: 0,
                required_bank_new_rial: 0, required_bank_new_equivalent: 0,
                required_applicant: 0,
        };
        grandTotalConfig.childrenIds.forEach(childId => {
            const childData = data.find(i => i.id === childId);
            const childCalculations = results.get(childId);
            const source = childData?.isSummary ? childCalculations : childData;
             if (source) {
                for (const key in grandTotalSummary) {
                    (grandTotalSummary as any)[key] += (source as any)[key];
                }
            }
        });
        const gt_completed_bank_total = grandTotalSummary.completed_bank_rial + grandTotalSummary.completed_bank_equivalent;
        const gt_completed_total = gt_completed_bank_total + grandTotalSummary.completed_applicant;
        const gt_required_bank_prev_total = grandTotalSummary.required_bank_prev_rial + grandTotalSummary.required_bank_prev_equivalent;
        const gt_required_bank_new_total = grandTotalSummary.required_bank_new_rial + grandTotalSummary.required_bank_new_equivalent;
        const gt_required_bank_total = gt_required_bank_prev_total + gt_required_bank_new_total;
        const gt_required_total = gt_required_bank_total + grandTotalSummary.required_applicant;
        const gt_grand_total_amount = gt_completed_total + gt_required_total;
        const gt_total_bank_share = gt_completed_bank_total + gt_required_bank_total;
        const gt_grand_total_bank_share_percent = gt_grand_total_amount > 0 ? (gt_total_bank_share / gt_grand_total_amount) * 100 : 0;

        results.set(grandTotalConfig.summaryId, {
            ...grandTotalSummary, completed_bank_total: gt_completed_bank_total, completed_total: gt_completed_total,
            required_bank_prev_total: gt_required_bank_prev_total, required_bank_new_total: gt_required_bank_new_total, required_bank_total: gt_required_bank_total, required_total: gt_required_total,
            grand_total_amount: gt_grand_total_amount, grand_total_bank_share_percent: gt_grand_total_bank_share_percent
        });


        return results;

    }, [data]);
    
    if (!data || data.length === 0) {
        return <div className="placeholder-view"><p>در حال بارگذاری جدول...</p></div>;
    }

    const renderInput = (item: InvestmentCostItem, field: keyof InvestmentCostItem, isReadOnly = false) => (
        <input 
            type="number"
            value={(item as any)[field] || 0}
            onChange={e => handleInputChange(item.id, field, e.target.value)}
            className="inline-edit-input"
            readOnly={isReadOnly || item.isSummary || item.isGrandTotal}
        />
    );
    
    const renderCalculated = (id: number, field: string) => {
        const value = calculatedData.get(id)?.[field] || 0;
        return (
            <input type="number" value={value.toFixed(0)} className="inline-edit-input" readOnly />
        );
    };

    return (
        <div className="table-container" style={{ maxHeight: '65vh', overflow: 'auto' }}>
            <table className="approvals-table investment-cost-table">
                 <thead>
                    <tr>
                        <th rowSpan={4}>ردیف</th>
                        <th rowSpan={4}>شرح</th>
                        <th colSpan={5}>انجام شده</th>
                        <th colSpan={8}>مورد نیاز</th>
                        <th colSpan={2}>جمع کل</th>
                    </tr>
                    <tr>
                        <th colSpan={3}>سهم بانک</th>
                        <th rowSpan={3}>سهم متقاضی</th>
                        <th rowSpan={3}>جمع</th>
                        <th colSpan={6}>سهم بانک</th>
                        <th rowSpan={3}>سهم متقاضی</th>
                        <th rowSpan={3}>جمع</th>
                        <th rowSpan={3}>مبلغ</th>
                        <th rowSpan={3}>درصد سهم بانک</th>
                    </tr>
                    <tr>
                        <th rowSpan={2}>ریالی</th>
                        <th rowSpan={2}>معادل ریالی</th>
                        <th rowSpan={2}>جمع</th>
                        <th colSpan={3}>باقیمانده تسهیلات مصوب قبلی</th>
                        <th colSpan={3}>تسهیلات مصوب جدید</th>
                    </tr>
                    <tr>
                        <th>ریالی</th>
                        <th>معادل ریالی</th>
                        <th>جمع</th>
                        <th>ریالی</th>
                        <th>معادل ریالی</th>
                        <th>جمع</th>
                    </tr>
                </thead>
                <tbody>
                    {data.map(item => {
                         const calcs = calculatedData.get(item.id);
                         const isReadOnly = item.isSummary || item.isGrandTotal;
                         const sourceData = isReadOnly ? calcs : item;
                         const rowClass = item.isGrandTotal ? "investment-grand-total" : item.isSummary ? "wbs-summary-row" : "";
                         
                         return (
                            <tr key={item.id} className={rowClass}>
                                <td>{item.name.split('-')[0]}</td>
                                <td>{item.name.split('-').slice(1).join('-').trim()}</td>
                                <td>{renderInput(isReadOnly ? calcs : item, 'completed_bank_rial')}</td>
                                <td>{renderInput(isReadOnly ? calcs : item, 'completed_bank_equivalent')}</td>
                                <td>{renderCalculated(item.id, 'completed_bank_total')}</td>
                                <td>{renderInput(isReadOnly ? calcs : item, 'completed_applicant')}</td>
                                <td>{renderCalculated(item.id, 'completed_total')}</td>
                                <td>{renderInput(isReadOnly ? calcs : item, 'required_bank_prev_rial')}</td>
                                <td>{renderInput(isReadOnly ? calcs : item, 'required_bank_prev_equivalent')}</td>
                                <td>{renderCalculated(item.id, 'required_bank_prev_total')}</td>
                                <td>{renderInput(isReadOnly ? calcs : item, 'required_bank_new_rial')}</td>
                                <td>{renderInput(isReadOnly ? calcs : item, 'required_bank_new_equivalent')}</td>
                                <td>{renderCalculated(item.id, 'required_bank_new_total')}</td>
                                <td>{renderInput(isReadOnly ? calcs : item, 'required_applicant')}</td>
                                <td>{renderCalculated(item.id, 'required_total')}</td>
                                <td>{renderCalculated(item.id, 'grand_total_amount')}</td>
                                <td>
                                    <input type="text" value={`${(calcs?.grand_total_bank_share_percent || 0).toFixed(1)}%`} className="inline-edit-input" readOnly />
                                </td>
                            </tr>
                         )
                    })}
                </tbody>
            </table>
        </div>
    );
};

export const ApprovedFacilitiesTableTab = ({ data, setData }: { data: ApprovedFacilityItem[], setData: (data: ApprovedFacilityItem[]) => void }) => {

    useEffect(() => {
        if (!data || data.length === 0) {
            setData(JSON.parse(JSON.stringify(initialApprovedFacilities)));
        }
    }, [data, setData]);

    const handleInputChange = (id: number, field: keyof ApprovedFacilityItem, value: string) => {
        const isNumeric = !['date_first_payment', 'date_due'].includes(field);
        const finalValue = isNumeric ? (parseFloat(value) || 0) : value;
        const updatedData = data.map(item =>
            item.id === id ? { ...item, [field]: finalValue } : item
        );
        setData(updatedData);
    };

    const calculatedData = useMemo(() => {
        const results = new Map<number, any>();
        if (!data) return results;

        const numericFieldsToSum = [
            'approved_rial_previous', 'approved_rial_new', 'approved_forex_rial_previous',
            'approved_forex_rial_new', 'paid_rial', 'paid_forex_rial_equivalent'
        ];

        data.forEach(item => {
            if (item.isSummary || item.isGrandTotal) return;
            const approved_rial_total = item.approved_rial_previous + item.approved_rial_new;
            const approved_forex_rial_total = item.approved_forex_rial_previous + item.approved_forex_rial_new;
            const approved_grand_total = approved_rial_total + approved_forex_rial_total;
            const paid_total = item.paid_rial + item.paid_forex_rial_equivalent;
            const remaining_rial = approved_rial_total - item.paid_rial;
            const remaining_forex_rial = approved_forex_rial_total - item.paid_forex_rial_equivalent;
            const remaining_total = approved_grand_total - paid_total;
            results.set(item.id, {
                approved_rial_total, approved_forex_rial_total, approved_grand_total,
                paid_total, remaining_rial, remaining_forex_rial, remaining_total
            });
        });

        const summaryRowsConfig = [
            { summaryId: 4, childrenIds: [2, 3] },
            { summaryId: 7, childrenIds: [5, 6] },
        ];
        
        summaryRowsConfig.forEach(config => {
            const summary: { [key: string]: number } = {};
            numericFieldsToSum.forEach(field => summary[field] = 0);
            
            config.childrenIds.forEach(childId => {
                const childItem = data.find(i => i.id === childId);
                if (childItem) {
                    numericFieldsToSum.forEach(field => {
                        summary[field] += (childItem as any)[field];
                    });
                }
            });

            const approved_rial_total = summary.approved_rial_previous + summary.approved_rial_new;
            const approved_forex_rial_total = summary.approved_forex_rial_previous + summary.approved_forex_rial_new;
            const approved_grand_total = approved_rial_total + approved_forex_rial_total;
            const paid_total = summary.paid_rial + summary.paid_forex_rial_equivalent;
            const remaining_rial = approved_rial_total - summary.paid_rial;
            const remaining_forex_rial = approved_forex_rial_total - summary.paid_forex_rial_equivalent;
            const remaining_total = approved_grand_total - paid_total;
            
            results.set(config.summaryId, {
                ...summary, approved_rial_total, approved_forex_rial_total, approved_grand_total,
                paid_total, remaining_rial, remaining_forex_rial, remaining_total
            });
        });

        const grandTotalConfig = { summaryId: 9, childrenIds: [1, 4, 7, 8]};
        const grandTotalSummary: { [key: string]: number } = {};
        numericFieldsToSum.forEach(field => grandTotalSummary[field] = 0);

        grandTotalConfig.childrenIds.forEach(childId => {
            const childData = data.find(i => i.id === childId);
            const childCalculations = results.get(childId);
            const source = childData?.isSummary ? childCalculations : childData;
            if (source) {
                numericFieldsToSum.forEach(field => {
                    grandTotalSummary[field] += (source as any)[field];
                });
            }
        });
        
        const gt_approved_rial_total = grandTotalSummary.approved_rial_previous + grandTotalSummary.approved_rial_new;
        const gt_approved_forex_rial_total = grandTotalSummary.approved_forex_rial_previous + grandTotalSummary.approved_forex_rial_new;
        const gt_approved_grand_total = gt_approved_rial_total + gt_approved_forex_rial_total;
        const gt_paid_total = grandTotalSummary.paid_rial + grandTotalSummary.paid_forex_rial_equivalent;
        const gt_remaining_rial = gt_approved_rial_total - grandTotalSummary.paid_rial;
        const gt_remaining_forex_rial = gt_approved_forex_rial_total - grandTotalSummary.paid_forex_rial_equivalent;
        const gt_remaining_total = gt_approved_grand_total - gt_paid_total;

        results.set(grandTotalConfig.summaryId, {
            ...grandTotalSummary,
            approved_rial_total: gt_approved_rial_total,
            approved_forex_rial_total: gt_approved_forex_rial_total,
            approved_grand_total: gt_approved_grand_total,
            paid_total: gt_paid_total,
            remaining_rial: gt_remaining_rial,
            remaining_forex_rial: gt_remaining_forex_rial,
            remaining_total: gt_remaining_total
        });
        
        return results;

    }, [data]);
    
    if (!data || data.length === 0) {
        return <div className="placeholder-view"><p>در حال بارگذاری جدول...</p></div>;
    }

    const renderInput = (item: ApprovedFacilityItem, field: keyof ApprovedFacilityItem) => {
        const isDate = field === 'date_first_payment' || field === 'date_due';
        const isReadOnly = item.isSummary || item.isGrandTotal;

        return (
            <input 
                type={isDate ? 'date' : 'number'}
                value={(item as any)[field] || (isDate ? '' : 0)}
                onChange={e => handleInputChange(item.id, field, e.target.value)}
                className="inline-edit-input"
                readOnly={isReadOnly}
            />
        );
    };

     const renderCalculated = (id: number, field: string) => {
        const value = calculatedData.get(id)?.[field] || 0;
        return (
            <input type="number" value={value.toFixed(0)} className="inline-edit-input" readOnly />
        );
    };

    return (
        <div className="table-container" style={{ maxHeight: '65vh', overflow: 'auto' }}>
            <table className="approvals-table investment-cost-table">
                 <thead>
                    <tr>
                        <th rowSpan={3}>ردیف</th>
                        <th rowSpan={3} style={{ minWidth: '200px' }}>شرح</th>
                        <th colSpan={7}>تسهیلات مصوب</th>
                        <th colSpan={3}>تسهیلات پرداختی</th>
                        <th colSpan={2}>تاریخ</th>
                        <th colSpan={3}>تسهیلات باقیمانده</th>
                    </tr>
                    <tr>
                        <th colSpan={3}>ریالی</th>
                        <th colSpan={3}>ارزی</th>
                        <th rowSpan={2}>جمع کل</th>
                        <th rowSpan={2}>ریالی</th>
                        <th rowSpan={2}>معادل ریالی تسهیلات ارزی</th>
                        <th rowSpan={2}>جمع</th>
                        <th rowSpan={2}>اولین پرداخت</th>
                        <th rowSpan={2}>سررسید</th>
                        <th rowSpan={2}>ریالی</th>
                        <th rowSpan={2}>معادل ریالی تسهیلات ارزی</th>
                        <th rowSpan={2}>جمع</th>
                    </tr>
                    <tr>
                        <th>قبلی</th>
                        <th>جدید</th>
                        <th>جمع</th>
                        <th>معادل ریالی قبلی</th>
                        <th>معادل ریالی جدید</th>
                        <th>جمع</th>
                    </tr>
                </thead>
                <tbody>
                    {data.map(item => {
                         const calcs = calculatedData.get(item.id);
                         const isReadOnly = item.isSummary || item.isGrandTotal;
                         const sourceData = isReadOnly ? calcs : item;
                         const rowClass = item.isGrandTotal ? "investment-grand-total" : item.isSummary ? "wbs-summary-row" : "";
                         
                         return (
                            <tr key={item.id} className={rowClass}>
                                <td>{item.name.split('-')[0]}</td>
                                <td>{item.name.split('-').slice(1).join('-').trim()}</td>
                                
                                <td>{renderInput(sourceData, 'approved_rial_previous')}</td>
                                <td>{renderInput(sourceData, 'approved_rial_new')}</td>
                                <td>{renderCalculated(item.id, 'approved_rial_total')}</td>
                                <td>{renderInput(sourceData, 'approved_forex_rial_previous')}</td>
                                <td>{renderInput(sourceData, 'approved_forex_rial_new')}</td>
                                <td>{renderCalculated(item.id, 'approved_forex_rial_total')}</td>
                                <td>{renderCalculated(item.id, 'approved_grand_total')}</td>

                                <td>{renderInput(sourceData, 'paid_rial')}</td>
                                <td>{renderInput(sourceData, 'paid_forex_rial_equivalent')}</td>
                                <td>{renderCalculated(item.id, 'paid_total')}</td>
                                
                                <td>{renderInput(item, 'date_first_payment')}</td>
                                <td>{renderInput(item, 'date_due')}</td>

                                <td>{renderCalculated(item.id, 'remaining_rial')}</td>
                                <td>{renderCalculated(item.id, 'remaining_forex_rial')}</td>
                                <td>{renderCalculated(item.id, 'remaining_total')}</td>
                            </tr>
                         )
                    })}
                </tbody>
            </table>
        </div>
    );
};

export const FileUploadTab = ({ type, data, setData }: { type: 'expert' | 'image', data: (ExpertReportItem | ImageItem)[], setData: (data: any[]) => void }) => {
    const titleLabel = type === 'expert' ? 'عنوان گزارش' : 'عنوان فایل';
    const dateColumn = type === 'expert';

    const handleAddItem = () => {
        const newItem = {
            id: Date.now(),
            title: '',
            date: new Date().toISOString().split('T')[0],
            file: null,
            fileName: ''
        };
        setData([...data, newItem]);
    };
    
    const handleUpdateItem = (id: number, field: string, value: any) => {
        setData(data.map(item => item.id === id ? { ...item, [field]: value } : item));
    };

    const handleFileChange = (id: number, file: File | null) => {
        if(file) {
            handleUpdateItem(id, 'fileName', file.name);
            handleUpdateItem(id, 'file', file);
        }
    };
    
    const handleDeleteItem = (id: number) => {
        setData(data.filter(item => item.id !== id));
    };
    
    return (
        <div className="file-upload-container">
            <div className="table-toolbar" style={{ justifyContent: 'flex-start', marginBottom: '16px' }}>
                <button onClick={handleAddItem} className="add-button"><AddIcon /> افزودن</button>
            </div>
             <div className="table-container" style={{maxHeight: '50vh'}}>
                <table className="approvals-table">
                     <thead>
                        <tr>
                            <th>{titleLabel}</th>
                            {dateColumn && <th>تاریخ گزارش</th>}
                            <th>فایل</th>
                            <th style={{width: '80px'}}>عملیات</th>
                        </tr>
                    </thead>
                    <tbody>
                        {data.length === 0 ? (
                           <tr><td colSpan={dateColumn ? 4 : 3} style={{textAlign: 'center', padding: '24px'}}>موردی برای نمایش وجود ندارد.</td></tr>
                        ) : data.map((item: any) => (
                            <tr key={item.id}>
                                <td><input type="text" value={item.title} onChange={e => handleUpdateItem(item.id, 'title', e.target.value)} className="inline-edit-input" /></td>
                                {dateColumn && <td><input type="date" value={item.date} onChange={e => handleUpdateItem(item.id, 'date', e.target.value)} className="inline-edit-input" /></td>}
                                <td>
                                    <label className="file-upload-label">
                                        <input type="file" onChange={e => handleFileChange(item.id, e.target.files ? e.target.files[0] : null)} className="file-upload-input"/>
                                        <span className="file-upload-button"><FileIcon /> انتخاب فایل</span>
                                        <span className="file-name-display">{item.fileName || 'فایلی انتخاب نشده'}</span>
                                    </label>
                                </td>
                                <td className="actions-cell">
                                    <span className="action-icon" title="حذف" onClick={() => handleDeleteItem(item.id)}><DeleteIcon /></span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export const TextReportTab = ({ data, setData }: { data: string, setData: (data: string) => void}) => {
    return (
        <div className="text-report-container">
            <textarea
                className="text-report-area"
                value={data}
                onChange={e => setData(e.target.value)}
                placeholder="گزارش متنی خود را در اینجا وارد کنید..."
            />
        </div>
    );
};
