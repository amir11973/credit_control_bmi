import React, { useState } from 'react';
import { Approval, Report, ReportsData } from './types';
import { HistoryIcon, SendIcon } from './icons';
import { defaultReportsData, initialInvestmentCosts, initialApprovedFacilities, initialForeignFacilities, initialCollaterals, initialBuildingAndLandscapingData, initialInstallationsData, initialMachineryAndEquipmentData, initialVehiclesData } from './constants';
import { WBSTab } from './wbs';
import {
    CostAnalysisTableTab,
    InvestmentCostTableTab,
    ApprovedFacilitiesTableTab,
    ForeignFacilitiesTableTab,
    CollateralsTableTab,
    BuildingAndLandscapingTab,
    InstallationsTab,
    MachineryAndEquipmentTab,
    VehiclesTab,
    FileUploadTab,
    TextReportTab
} from './report_details';


export const ReportContentComponent = ({ approval, report, onUpdateContent, onSend, onBack }: { approval: Approval, report: Report, onUpdateContent: (updatedContent: ReportsData) => void, onSend: () => void, onBack: () => void }) => {
    const [activeTab, setActiveTab] = useState('wbs');
    const [reportsData, setReportsData] = useState<ReportsData>(() => JSON.parse(JSON.stringify(report.content)));

    const tabs = [
        { id: 'wbs', label: 'ساختار شکست کار' },
        { id: 'cost_analysis', label: 'هزینه های واقعی و طرح مصوب' },
        { id: 'investment_cost', label: ' هزینه های سرمایه گذاری مصوب' },
        { id: 'approved_facilities', label: 'تسهیلات مصوب' },
        { id: 'foreign_facilities_plan', label: 'تسهیلات ارزی طرح' },
        { id: 'collaterals', label: 'وثایق و تضمینات' },
        { id: 'building_landscaping', label: 'ساختمان و محوطه سازی'},
        { id: 'installations', label: 'تاسیسات'},
        { id: 'machinery', label: 'ماشین آلات و تجهیزات'},
        { id: 'vehicles', label: 'وسایط نقلیه' },
        { id: 'expert', label: 'گزارشات کارشناسی' },
        { id: 'images', label: 'تصاویر' },
        { id: 'text', label: 'گزارش متنی' },
        { id: 'history', label: 'تاریخچه' },
    ];
    
    const updateData = (newReportsData: ReportsData) => {
        setReportsData(newReportsData);
        onUpdateContent(newReportsData);
    };
    
    const renderTabContent = () => {
        switch(activeTab) {
            case 'cost_analysis': return <CostAnalysisTableTab data={reportsData} />;
            case 'building_landscaping': return <BuildingAndLandscapingTab data={reportsData.buildingAndLandscaping} setData={(buildingAndLandscaping) => updateData({ ...reportsData, buildingAndLandscaping })} />;
            case 'installations': return <InstallationsTab data={reportsData.installations} setData={(installations) => updateData({ ...reportsData, installations })} />;
            case 'machinery': return <MachineryAndEquipmentTab data={reportsData.machineryAndEquipment} setData={(machineryAndEquipment) => updateData({ ...reportsData, machineryAndEquipment })} />;
            case 'vehicles': return <VehiclesTab data={reportsData.vehicles} setData={(vehicles) => updateData({ ...reportsData, vehicles })} />;
            case 'wbs': return <WBSTab approval={approval} data={reportsData.wbsItems} setData={(wbsItems) => updateData({ ...reportsData, wbsItems })} />;
            case 'investment_cost': return <InvestmentCostTableTab data={reportsData.investmentCosts} setData={(investmentCosts) => updateData({ ...reportsData, investmentCosts })} />;
            case 'approved_facilities': return <ApprovedFacilitiesTableTab data={reportsData.approvedFacilities} setData={(approvedFacilities) => updateData({ ...reportsData, approvedFacilities })} />;
            case 'foreign_facilities_plan': return <ForeignFacilitiesTableTab data={reportsData.foreignFacilities} setData={(foreignFacilities) => updateData({ ...reportsData, foreignFacilities })} />;
            case 'collaterals': return <CollateralsTableTab data={reportsData.collaterals} setData={(collaterals) => updateData({ ...reportsData, collaterals})} />;
            case 'expert': return <FileUploadTab type="expert" data={reportsData.expertReports} setData={(expertReports) => updateData({ ...reportsData, expertReports })} />;
            case 'images': return <FileUploadTab type="image" data={reportsData.images} setData={(images) => updateData({ ...reportsData, images })} />;
            case 'text': return <TextReportTab data={reportsData.textReport} setData={(textReport) => updateData({ ...reportsData, textReport })} />;
            case 'history': return (
                <div className="status-history-container" style={{ border: 'none', borderRadius: '0', flexGrow: '1', maxHeight: 'none' }}>
                    <table className="approvals-table status-history-table">
                        <thead>
                            <tr>
                                <th>اقدام کننده</th>
                                <th>شرح اقدام</th>
                                <th>تاریخ و ساعت</th>
                            </tr>
                        </thead>
                        <tbody>
                            {report.history.length === 0 ? (
                                <tr><td colSpan={3} style={{textAlign: 'center', padding: '24px'}}>هیچ سابقه‌ای ثبت نشده است.</td></tr>
                            ) : (
                                report.history.slice().reverse().flatMap((entry, index) => {
                                    const entryRow = (
                                        <tr key={index}>
                                            <td>{entry.actorFullName}</td>
                                            <td>{entry.action}</td>
                                            <td>{new Date(entry.timestamp).toLocaleString('fa-IR')}</td>
                                        </tr>
                                    );
                                    if (entry.notes) {
                                        const notesRow = (
                                            <tr key={`${index}-notes`} className="history-notes-row">
                                                <td colSpan={3} className="history-notes-content">
                                                    <span>یادداشت:</span> {entry.notes}
                                                </td>
                                            </tr>
                                        );
                                        return [entryRow, notesRow];
                                    }
                                    return [entryRow];
                                })
                            )}
                        </tbody>
                    </table>
                </div>
            );
            default: return null;
        }
    };

    return (
        <>
            <div className="modal-header">
                <h2>محتوای گزارش: {report.title}</h2>
                <button onClick={onBack} className="modal-close-btn" title="بازگشت به فهرست"><HistoryIcon style={{transform: 'scaleX(-1)'}} /></button>
            </div>
            <nav className="tabs-nav">
                {tabs.map(tab => (
                    <button key={tab.id} className={`tab-item ${activeTab === tab.id ? 'active' : ''}`} onClick={() => setActiveTab(tab.id)}>{tab.label}</button>
                ))}
            </nav>
            <div className="modal-body tab-content-container">
                {renderTabContent()}
            </div>
            <div className="form-actions report-content-actions">
                 {report.status === 'draft' && (
                    <button className="send-button" onClick={onSend} style={{padding: '10px 20px', fontSize: '0.85rem'}}>
                      <SendIcon /> ارسال برای تایید
                    </button>
                  )}
                <button className="cancel-button" onClick={onBack}>بازگشت به فهرست</button>
            </div>
        </>
    );
};
