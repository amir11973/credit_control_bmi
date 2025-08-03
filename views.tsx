

import React, { useState, useMemo, useRef, useEffect } from 'react';
import { Approval, User, Task, CartableVisitPlanItem, CartableReportItem, VisitHistoryEntry, ReportStatus, DashboardReportInfo } from './types';
import { AddIcon, CloseIcon, DeleteIcon, EditIcon, PlusIcon, MinusIcon, StatusIcon, VisitIcon, HistoryIcon, ReportsIcon, WorkflowIcon, MapIcon } from './icons';
import { approvalTypes, departments, companies, visitStatusDetails, reportStatusDetails, iranProvinces, provinceCoordinates } from './constants';
import { PieChart, HorizontalBarChart, VerticalBarChart, VerticalStackedBarChart } from './ui';
import { ApprovalForm, UserForm, ActionConfirmationModal, DashboardResultsModal, DashboardReportResultsModal } from './modals';

// Declare leaflet for TypeScript
declare const L: any;

// =================================================================================
// SECTION 4: PAGE-LEVEL COMPONENTS
// Top-level views that constitute a full page.
// =================================================================================

export const LoginPage = ({ onLogin }: { onLogin: (username: string, password: string) => boolean; }) => {
    const [username, setUsername] = useState('admin');
    const [password, setPassword] = useState('admin');
    const [error, setError] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        if (!onLogin(username, password)) {
            setError('نام کاربری یا رمز عبور نامعتبر است.');
        }
    };

    const handleCancel = () => {
        setUsername('');
        setPassword('');
        setError('');
    };

    return (
        <div className="login-page-container">
            <div className="login-form-wrapper">
                <img src="https://cdn.nody.ir/files/2024/07/16/nody-%D8%AF%D8%A7%D9%86%D9%84%D9%88%D8%AF-%D9%87%D9%85%D8%B1%D8%A7%D9%87-%D8%A8%D8%A7%D9%86%DA%A9-%D8%B4%D9%87%D8%B1-%D9%86%D8%B3%D8%AE%D9%87-%D8%AC%D8%AF%DB%8C%D8%AF-1721110115.png" alt="لوگوی بانک شهر" className="login-logo" />
                <div className="login-header">
                    <h1>سامانه نظارت اعتباری (سنا)</h1>
                </div>
                <form onSubmit={handleSubmit} className="login-form">
                    {error && <p className="login-error">{error}</p>}
                    <div className="form-group">
                        <label htmlFor="login-username">نام کاربری</label>
                        <input
                            type="text"
                            id="login-username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="login-password">رمز عبور</label>
                        <input
                            type="password"
                            id="login-password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>
                    <div className="login-actions">
                        <button type="submit" className="login-button">ورود</button>
                        <button type="button" className="cancel-button" onClick={handleCancel}>انصراف</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export const TasksCartable = ({ currentUser, tasks, onUpdateLetterNumber }: { currentUser: User; tasks: Task[]; onUpdateLetterNumber: (taskId: number, newLetterNumber: string) => void; }) => {
    const [editingTaskId, setEditingTaskId] = useState<number | null>(null);
    const [currentLetterNumber, setCurrentLetterNumber] = useState('');

    const userTasks = useMemo(() => {
        if (!currentUser) return [];
        const { role, fullName } = currentUser;
        
        if (['ادمین', 'ریاست', 'معاون'].includes(role)) {
            return tasks;
        }
        if (role === 'کارشناس') {
            return tasks.filter(task => task.expertFullName === fullName);
        }
        return [];
    }, [tasks, currentUser]);

    const handleEdit = (task: Task) => {
        setEditingTaskId(task.id);
        setCurrentLetterNumber(task.letterNumber || '');
    };

    const handleCancel = () => {
        setEditingTaskId(null);
        setCurrentLetterNumber('');
    };

    const handleSave = (taskId: number) => {
        onUpdateLetterNumber(taskId, currentLetterNumber);
        handleCancel();
    };
    
    if (userTasks.length === 0 && !(['ادمین', 'ریاست', 'معاون'].includes(currentUser.role))) {
        return (
            <div className="placeholder-view">
                <h1>کارتابل وظایف</h1>
                <p>هیچ وظیفه‌ای برای شما یافت نشد.</p>
            </div>
        );
    }
    
    return (
        <div className="table-wrapper tasks-cartable-view">
            <div className="table-container">
                 <table className="approvals-table">
                    <thead>
                        <tr>
                            <th>شماره مصوبه</th>
                            <th>عنوان مصوبه</th>
                            <th>نوع مصوبه</th>
                            <th>نام اداره امور</th>
                            <th>نام شرکت</th>
                            <th>شماره نامه</th>
                            <th style={{ textAlign: 'center' }}>عملیات</th>
                        </tr>
                    </thead>
                    <tbody>
                        {userTasks.length === 0 ? (
                            <tr><td colSpan={7} style={{textAlign: 'center', padding: '32px'}}>هیچ وظیفه‌ای برای نمایش وجود ندارد.</td></tr>
                        ) : userTasks.map(task => (
                            <tr key={task.id}>
                                <td>{task.approvalNumber}</td>
                                <td>{task.approvalTitle}</td>
                                <td>{task.approvalType}</td>
                                <td>{task.department}</td>
                                <td>{task.company}</td>
                                <td style={{ minWidth: '200px' }}>
                                    {editingTaskId === task.id ? (
                                        <input 
                                            type="text" 
                                            value={currentLetterNumber} 
                                            onChange={(e) => setCurrentLetterNumber(e.target.value)}
                                            onKeyDown={(e) => { if (e.key === 'Enter') handleSave(task.id); if (e.key === 'Escape') handleCancel(); }}
                                            autoFocus
                                            className="inline-edit-input"
                                            placeholder="شماره نامه را وارد کنید..."
                                        />
                                    ) : (
                                        task.letterNumber || '---'
                                    )}
                                </td>
                                <td className="actions-cell">
                                    {editingTaskId === task.id ? (
                                        <>
                                            <span className="action-icon" title="ذخیره" onClick={() => handleSave(task.id)}>
                                                <StatusIcon />
                                            </span>
                                            <span className="action-icon" title="انصراف" onClick={handleCancel}>
                                                <CloseIcon />
                                            </span>
                                        </>
                                    ) : (
                                        <span className="action-icon" title="ثبت/ویرایش شماره نامه" onClick={() => handleEdit(task)}>
                                            <EditIcon />
                                        </span>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                 </table>
            </div>
        </div>
    );
};

export const ApprovalsCartable = ({ currentUser, approvals, onVisitAction, onReportAction, onViewReportDetails, onViewVisitDetails, onViewHistory }: { 
    currentUser: User; 
    approvals: Approval[]; 
    onVisitAction: (approvalId: number, planId: number, action: 'approve' | 'reject', notes?: string) => void; 
    onReportAction: (approvalId: number, reportId: number, action: 'approve' | 'reject', notes?: string) => void;
    onViewReportDetails: (approvalId: number) => void;
    onViewVisitDetails: (approvalId: number) => void;
    onViewHistory: (history: VisitHistoryEntry[], title: string) => void;
}) => {
    const [confirmationState, setConfirmationState] = useState<{
        isOpen: boolean;
        title: string;
        actionText: string;
        actionType: 'approve' | 'reject';
        onConfirm: (notes: string) => void;
    } | null>(null);

    const { visitsForApproval, reportsForApproval } = useMemo(() => {
        if (!currentUser) return { visitsForApproval: [], reportsForApproval: [] };
        const { role, fullName } = currentUser;
        const cartableVisits: CartableVisitPlanItem[] = [];
        const cartableReports: CartableReportItem[] = [];

        for (const app of approvals) {
            if (!app.id) continue;
            
            if (app.visitData?.plans) {
                for (const plan of app.visitData.plans) {
                    let isMatch = false;
                    if (role === 'معاون' && app.vicePresident === fullName && plan.status === 'pending_vp') isMatch = true;
                    if (role === 'ریاست' && app.president === fullName && plan.status === 'pending_president') isMatch = true;

                    if (isMatch) {
                        cartableVisits.push({
                            approvalId: app.id, approvalNumber: app.number, approvalTitle: app.title,
                            company: app.company, vicePresident: app.vicePresident || '', president: app.president || '', plan: plan
                        });
                    }
                }
            }
            
            if (app.reports) {
                 for (const report of app.reports) {
                    let isMatch = false;
                    if (role === 'معاون' && app.vicePresident === fullName && report.status === 'pending_vp') isMatch = true;
                    if (role === 'ریاست' && app.president === fullName && report.status === 'pending_president') isMatch = true;

                    if (isMatch) {
                        cartableReports.push({
                           approvalId: app.id, approvalNumber: app.number, approvalTitle: app.title,
                           company: app.company, vicePresident: app.vicePresident || '', president: app.president || '', report: report
                        });
                    }
                }
            }
        }
        return { visitsForApproval: cartableVisits, reportsForApproval: cartableReports };
    }, [approvals, currentUser]);

    const handleActionClick = (type: 'visit' | 'report', approvalId: number, itemId: number, action: 'approve' | 'reject') => {
        const isApprove = action === 'approve';
        setConfirmationState({
            isOpen: true,
            title: `تایید اقدام`,
            actionText: isApprove ? 'تایید نهایی' : 'ثبت رد',
            actionType: action,
            onConfirm: (notes) => {
                if (type === 'visit') {
                    onVisitAction(approvalId, itemId, action, notes);
                } else {
                    onReportAction(approvalId, itemId, action, notes);
                }
                setConfirmationState(null);
            }
        });
    };

    if (visitsForApproval.length === 0 && reportsForApproval.length === 0) {
        return (
            <div className="placeholder-view">
                <h1>کارتابل تاییدات</h1>
                <p>هیچ موردی برای تایید شما یافت نشد.</p>
            </div>
        );
    }
    
    return (
        <div className="table-wrapper approvals-cartable-view">
            {confirmationState && (
                <ActionConfirmationModal 
                    isOpen={confirmationState.isOpen}
                    onClose={() => setConfirmationState(null)}
                    onConfirm={confirmationState.onConfirm}
                    title={confirmationState.title}
                    actionText={confirmationState.actionText}
                    actionType={confirmationState.actionType}
                />
            )}
            {visitsForApproval.length > 0 && (
                <div className="cartable-section">
                    <h3 className="cartable-section-title">برنامه های بازدید جهت تایید</h3>
                     <div className="table-container">
                         <table className="approvals-table">
                            <thead>
                                <tr>
                                    <th>شماره مصوبه</th><th>شرح بازدید</th><th>تاریخ بازدید</th><th>شرکت</th><th>ارسال کننده</th><th style={{ textAlign: 'center' }}>عملیات</th>
                                </tr>
                            </thead>
                            <tbody>
                                {visitsForApproval.map(item => (
                                    <tr key={`visit-${item.approvalId}-${item.plan.id}`}>
                                        <td>{item.approvalNumber}</td>
                                        <td>{item.plan.description}</td>
                                        <td>{new Date(item.plan.date).toLocaleDateString('fa-IR')}</td>
                                        <td>{item.company}</td>
                                        <td>{item.plan.history.length > 0 ? item.plan.history[item.plan.history.length-1].actorFullName : '---'}</td>
                                        <td className="actions-cell cartable-actions">
                                            <span className="action-icon" title="مشاهده جزئیات بازدید" onClick={() => onViewVisitDetails(item.approvalId)}><VisitIcon /></span>
                                            <span className="action-icon" title="مشاهده تاریخچه بازدید" onClick={() => onViewHistory(item.plan.history, `تاریخچه بازدید: ${item.plan.description}`)}><HistoryIcon /></span>
                                            <div className="action-divider"></div>
                                            <button className="approve-btn" onClick={() => handleActionClick('visit', item.approvalId, item.plan.id, 'approve')}><StatusIcon /> تایید</button>
                                            <button className="reject-btn" onClick={() => handleActionClick('visit', item.approvalId, item.plan.id, 'reject')}><CloseIcon /> رد</button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                         </table>
                     </div>
                </div>
            )}
             {reportsForApproval.length > 0 && (
                <div className="cartable-section">
                    <h3 className="cartable-section-title">گزارشات جهت تایید</h3>
                     <div className="table-container">
                         <table className="approvals-table">
                            <thead>
                                <tr>
                                    <th>شماره مصوبه</th><th>عنوان گزارش</th><th>تاریخ گزارش</th><th>شرکت</th><th>ارسال کننده</th><th style={{ textAlign: 'center' }}>عملیات</th>
                                </tr>
                            </thead>
                            <tbody>
                                {reportsForApproval.map(item => (
                                    <tr key={`report-${item.approvalId}-${item.report.id}`}>
                                        <td>{item.approvalNumber}</td>
                                        <td>{item.report.title}</td>
                                        <td>{new Date(item.report.date).toLocaleDateString('fa-IR')}</td>
                                        <td>{item.company}</td>
                                        <td>{item.report.history.length > 0 ? item.report.history[item.report.history.length-1].actorFullName : '---'}</td>
                                        <td className="actions-cell cartable-actions">
                                            <span className="action-icon" title="مشاهده جزئیات گزارش" onClick={() => onViewReportDetails(item.approvalId)}><ReportsIcon /></span>
                                            <div className="action-divider"></div>
                                            <button className="approve-btn" onClick={() => handleActionClick('report', item.approvalId, item.report.id, 'approve')}><StatusIcon /> تایید</button>
                                            <button className="reject-btn" onClick={() => handleActionClick('report', item.approvalId, item.report.id, 'reject')}><CloseIcon /> رد</button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                         </table>
                     </div>
                </div>
            )}
        </div>
    );
};

export const ApprovalsList = ({ currentUser, users, approvals, onApprovalsUpdate, onNewTask, onOpenStatusModal, onOpenVisitModal, onOpenReportsModal, onOpenWorkflowModal }: { 
    currentUser: User; 
    users: User[]; 
    approvals: Approval[]; 
    onApprovalsUpdate: (approvals: Approval[]) => void; 
    onNewTask: (approval: Approval) => void;
    onOpenStatusModal: (approvalId: number) => void;
    onOpenVisitModal: (approvalId: number) => void;
    onOpenReportsModal: (approvalId: number) => void;
    onOpenWorkflowModal: (approvalId: number) => void;
}) => {
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [editingApproval, setEditingApproval] = useState<Approval | null>(null);
    const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>({});
    const [filters, setFilters] = useState({ number: '', title: '', department: '', company: '', expert: '', location: '' });
    
    const experts = useMemo(() => users.filter(u => u.role === 'کارشناس').map(u => u.fullName), [users]);
    const vicePresidents = useMemo(() => users.filter(u => u.role === 'معاون').map(u => u.fullName), [users]);
    const presidents = useMemo(() => users.filter(u => u.role === 'ریاست').map(u => u.fullName), [users]);

    const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFilters(prev => ({...prev, [name]: value}));
    };
    
    const userFilteredApprovals = useMemo(() => {
        if (!currentUser) return [];
        const { role, fullName } = currentUser;

        if (role === 'ادمین' || role === 'ریاست' || role === 'معاون') {
            return approvals;
        }

        if (role === 'کارشناس') {
            return approvals.filter(app => app.expert === fullName);
        }
        
        return [];
    }, [approvals, currentUser]);
    
    const filteredApprovals = useMemo(() => {
        return userFilteredApprovals.filter(app => {
            const { number, title, department, company, expert, location } = filters;
            return (
                (number === '' || app.number.toLowerCase().includes(number.toLowerCase())) &&
                (title === '' || app.title.toLowerCase().includes(title.toLowerCase())) &&
                (department === '' || app.department === department) &&
                (company === '' || app.company === company) &&
                (expert === '' || app.expert === expert) &&
                (location === '' || app.location === location)
            );
        });
    }, [userFilteredApprovals, filters]);

    const handleAddNew = () => {
        setEditingApproval(null);
        setIsFormOpen(true);
    };

    const handleEdit = (approval: Approval) => {
        setEditingApproval(approval);
        setIsFormOpen(true);
    };
    
    const handleDelete = (approvalId: number) => {
        if (window.confirm('آیا از حذف این مصوبه اطمینان دارید؟')) {
            onApprovalsUpdate(approvals.filter(app => app.id !== approvalId));
        }
    };

    const handleCloseForm = () => {
        setIsFormOpen(false);
        setEditingApproval(null);
    };

    const handleSave = (formData: Approval) => {
        let updatedList;
        if (formData.id) {
            updatedList = approvals.map(app => app.id === formData.id ? { ...formData, id: formData.id } : app);
        } else {
            const newApproval = { ...formData, id: Date.now() };
            updatedList = [newApproval, ...approvals];
            onNewTask(newApproval);
        }
        onApprovalsUpdate(updatedList);
        handleCloseForm();
    };

    const toggleGroup = (department: string) => {
        setExpandedGroups(prev => ({ ...prev, [department]: !prev[department] }));
    };

    const groupedApprovals = filteredApprovals.reduce((acc, approval) => {
        if (!acc[approval.department]) acc[approval.department] = [];
        acc[approval.department].push(approval);
        return acc;
    }, {} as Record<string, Approval[]>);

    return (
        <div className="table-wrapper">
             <ApprovalForm isOpen={isFormOpen} onClose={handleCloseForm} onSave={handleSave} initialData={editingApproval} experts={experts} vicePresidents={vicePresidents} presidents={presidents}/>
             
            <div className="table-toolbar">
                <button onClick={handleAddNew} className="add-button" aria-label="افزودن مورد جدید" title="افزودن مورد جدید"><AddIcon /><span>افزودن</span></button>
            </div>
             <div className="filter-container">
                <input type="text" name="number" placeholder="جستجو شماره مصوبه..." value={filters.number} onChange={handleFilterChange} />
                <input type="text" name="title" placeholder="جستجو عنوان مصوبه..." value={filters.title} onChange={handleFilterChange} />
                <select name="department" value={filters.department} onChange={handleFilterChange}><option value="">همه ادارات</option>{departments.map(dep => <option key={dep} value={dep}>{dep}</option>)}</select>
                <select name="company" value={filters.company} onChange={handleFilterChange}><option value="">همه شرکت‌ها</option>{companies.map(comp => <option key={comp} value={comp}>{comp}</option>)}</select>
                <select name="expert" value={filters.expert} onChange={handleFilterChange}><option value="">همه کارشناسان</option>{experts.map(exp => <option key={exp} value={exp}>{exp}</option>)}</select>
                <select name="location" value={filters.location} onChange={handleFilterChange}><option value="">همه استان‌ها</option>{iranProvinces.map(prov => <option key={prov} value={prov}>{prov}</option>)}</select>
             </div>
            <div className="table-container">
                 <table className="approvals-table">
                    <thead>
                        <tr>
                            <th>شماره مصوبه</th><th>عنوان مصوبه</th><th>تاریخ</th><th>محل اجرا</th><th>کارشناس</th><th>وضعیت بازدید</th><th>وضعیت گزارش</th>
                            <th style={{ textAlign: 'center' }}>عملیات</th>
                        </tr>
                    </thead>
                    <tbody>
                        {Object.entries(groupedApprovals).sort(([depA], [depB]) => depA.localeCompare(depB)).map(([department, items]) => (
                            <React.Fragment key={department}>
                                <tr className="group-header" onClick={() => toggleGroup(department)}>
                                    <td colSpan={8}>
                                        <div className="group-header-content">
                                            <span className="toggle-icon">{expandedGroups[department] ? <MinusIcon /> : <PlusIcon />}</span>
                                            <span className="group-title">{department} ({items.length} مورد)</span>
                                        </div>
                                    </td>
                                </tr>
                                {expandedGroups[department] && items.map(item => {
                                    let visitStatusText: string;
                                    let visitStatusClass: string;
                                
                                    if (item.visitData && item.visitData.plans.length > 0) {
                                        const latestPlan = [...item.visitData.plans].sort((a, b) => b.id - a.id)[0];
                                        const statusDetail = visitStatusDetails[latestPlan.status];
                                        visitStatusText = statusDetail.text;
                                        visitStatusClass = statusDetail.colorClass;
                                    } else {
                                        visitStatusText = 'ثبت نشده';
                                        visitStatusClass = 'status-gray';
                                    }

                                    let reportStatusText = 'ثبت نشده';
                                    let reportStatusClass = 'status-gray';
                                
                                    if (item.reports && item.reports.length > 0) {
                                        const latestReport = [...item.reports].sort((a, b) => b.id - a.id)[0];
                                        const statusDetail = reportStatusDetails[latestReport.status];
                                        if (statusDetail) {
                                            reportStatusText = statusDetail.text;
                                            reportStatusClass = statusDetail.colorClass;
                                        }
                                    }

                                    return (
                                    <tr key={item.id} className="approval-item-row">
                                        <td>{item.number}</td><td>{item.title}</td><td>{new Date(item.date).toLocaleDateString('fa-IR')}</td><td>{item.location}</td>
                                        <td>{item.expert}</td>
                                        <td>
                                          <span className={`visit-status-badge ${visitStatusClass}`}>{visitStatusText}</span>
                                        </td>
                                        <td>
                                            <span className={`visit-status-badge ${reportStatusClass}`}>{reportStatusText}</span>
                                        </td>
                                        <td className="actions-cell">
                                            <span className="action-icon" title="ویرایش مصوبه" onClick={(e) => { e.stopPropagation(); handleEdit(item); }}><EditIcon /></span>
                                            <span className="action-icon" title="حذف مصوبه" onClick={(e) => { e.stopPropagation(); handleDelete(item.id!); }}><DeleteIcon /></span>
                                            <span className="action-icon" title="سوابق وضعیت" onClick={(e) => { e.stopPropagation(); onOpenStatusModal(item.id!); }}><StatusIcon /></span>
                                            <span className="action-icon" title="مدیریت بازدید" onClick={(e) => { e.stopPropagation(); onOpenVisitModal(item.id!); }}><VisitIcon /></span>
                                            <span className="action-icon" title="گزارشات" onClick={(e) => { e.stopPropagation(); onOpenReportsModal(item.id!); }}><ReportsIcon /></span>
                                            <span className="action-icon" title="گردش کار" onClick={(e) => { e.stopPropagation(); onOpenWorkflowModal(item.id!); }}><WorkflowIcon /></span>
                                        </td>
                                    </tr>
                                )})}
                            </React.Fragment>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export const UserManagement = ({ users, onUsersUpdate }: { users: User[], onUsersUpdate: (users: User[]) => void }) => {
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [editingUser, setEditingUser] = useState<User | null>(null);

    const handleAddNew = () => {
        setEditingUser(null);
        setIsFormOpen(true);
    };
    
    const handleEdit = (user: User) => {
        setEditingUser(user);
        setIsFormOpen(true);
    };

    const handleDelete = (userId: number) => {
        if (window.confirm('آیا از حذف این کاربر اطمینان دارید؟')) {
            onUsersUpdate(users.filter(user => user.id !== userId));
        }
    };

    const handleCloseForm = () => {
        setIsFormOpen(false);
        setEditingUser(null);
    };

    const handleSave = (formData: User) => {
        if (formData.id) {
            const originalUser = users.find(u => u.id === formData.id);
            if (!originalUser) return;
            onUsersUpdate(users.map(u => u.id === formData.id ? { ...formData, id: u.id, password: formData.password ? formData.password : originalUser.password } : u));
        } else {
            onUsersUpdate([{ ...formData, id: Date.now(), password: formData.password! }, ...users]);
        }
        handleCloseForm();
    };

    return (
        <div className="table-wrapper user-management-view">
             <UserForm isOpen={isFormOpen} onClose={handleCloseForm} onSave={handleSave} initialData={editingUser} />
            <div className="table-toolbar">
                <button onClick={handleAddNew} className="add-button" aria-label="افزودن کاربر جدید" title="افزودن کاربر جدید"><AddIcon /><span>افزودن کاربر</span></button>
            </div>
            <div className="table-container">
                 <table className="approvals-table">
                    <thead>
                        <tr><th>نام کاربری</th><th>نام کامل</th><th>نقش</th><th style={{ textAlign: 'center' }}>عملیات</th></tr>
                    </thead>
                    <tbody>
                        {users.map(user => (
                            <tr key={user.id}>
                                <td>{user.username}</td><td>{user.fullName}</td><td>{user.role}</td>
                                <td className="actions-cell">
                                    <span className="action-icon" title="ویرایش" onClick={() => handleEdit(user)}><EditIcon /></span>
                                    <span className="action-icon" title="حذف" onClick={() => handleDelete(user.id!)}><DeleteIcon /></span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export const PlaceholderView = ({ activeMenuItem }: { activeMenuItem: any }) => (
    <div className="placeholder-view">
        {activeMenuItem && ( <> <h1>{activeMenuItem.text}</h1> <p>محتوای این بخش در اینجا نمایش داده می‌شود.</p> </> )}
    </div>
);

export const Dashboard = ({ currentUser, approvals, onSwitchToMap, onOpenWorkflowModal }: { 
    currentUser: User; 
    approvals: Approval[]; 
    onSwitchToMap: () => void;
    onOpenWorkflowModal: (approvalId: number) => void;
}) => {
    const [filteredData, setFilteredData] = useState<Approval[] | null>(null);
    const [filterTitle, setFilterTitle] = useState<string>('');
    const [filteredReportData, setFilteredReportData] = useState<DashboardReportInfo[] | null>(null);
    const [reportFilterTitle, setReportFilterTitle] = useState<string>('');
    
    const filteredApprovals = useMemo(() => {
        if (!currentUser) return [];
        const { role, fullName } = currentUser;
        if (role === 'ادمین' || role === 'ریاست' || role === 'معاون') {
            return approvals;
        }
        return approvals.filter(app => (role === 'کارشناس' && app.expert === fullName) );
    }, [currentUser, approvals]);

    const { totalAmount, totalApprovedReports } = useMemo(() => {
        return filteredApprovals.reduce((acc, item) => {
            acc.totalAmount += item.amount;
            acc.totalApprovedReports += item.reports.filter(r => r.status === 'approved').length;
            return acc;
        }, { totalAmount: 0, totalApprovedReports: 0 });
    }, [filteredApprovals]);

    const typeData = useMemo(() => {
        const counts = filteredApprovals.reduce((acc, curr) => {
            acc[curr.type] = (acc[curr.type] || 0) + 1;
            return acc;
        }, {} as Record<string, number>);
        return Object.entries(counts).map(([label, value]) => ({ label, value }));
    }, [filteredApprovals]);

    const departmentData = useMemo(() => {
        const counts = filteredApprovals.reduce((acc, curr) => {
            acc[curr.department] = (acc[curr.department] || 0) + 1;
            return acc;
        }, {} as Record<string, number>);
        return Object.entries(counts).map(([label, value]) => ({ label, value }));
    }, [filteredApprovals]);
    
    const expertData = useMemo(() => {
        const expertCounts = filteredApprovals.reduce((acc, curr) => {
            if (curr.expert) {
                acc[curr.expert] = (acc[curr.expert] || 0) + 1;
            }
            return acc;
        }, {} as Record<string, number>);

        return Object.entries(expertCounts)
            .map(([label, value]) => ({ label, value }))
            .sort((a, b) => b.value - a.value);
    }, [filteredApprovals]);
    
    const reportStatusByExpertData = useMemo(() => {
        const expertReportStatusMap: { [expert: string]: { [status: string]: number } } = {};
        
        filteredApprovals.forEach(approval => {
            if (approval.expert) {
                if (!expertReportStatusMap[approval.expert]) {
                    expertReportStatusMap[approval.expert] = {};
                    Object.keys(reportStatusDetails).forEach(status => {
                        expertReportStatusMap[approval.expert][status] = 0;
                    });
                }
                approval.reports.forEach(report => {
                    if (expertReportStatusMap[approval.expert][report.status] !== undefined) {
                        expertReportStatusMap[approval.expert][report.status]++;
                    }
                });
            }
        });

        return Object.entries(expertReportStatusMap).map(([expert, statuses]) => ({
            label: expert,
            values: Object.entries(statuses).map(([status, value]) => ({
                value,
                label: reportStatusDetails[status as ReportStatus].text,
                status: status,
                colorClass: reportStatusDetails[status as ReportStatus].colorClass,
            }))
        }));
    }, [filteredApprovals]);

    const companyData = useMemo(() => {
        const counts = filteredApprovals.reduce((acc, curr) => {
            acc[curr.company] = (acc[curr.company] || 0) + 1;
            return acc;
        }, {} as Record<string, number>);
        return Object.entries(counts)
            .map(([label, value]) => ({ label, value }))
            .sort((a, b) => b.value - a.value);
    }, [filteredApprovals]);

    const handleChartClick = (filterType: 'type' | 'department' | 'expert' | 'company', value: string) => {
        const results = filteredApprovals.filter(app => {
            if (filterType === 'type') return app.type === value;
            if (filterType === 'department') return app.department === value;
            if (filterType === 'expert') return app.expert === value;
            if (filterType === 'company') return app.company === value;
            return false;
        });
        
        let titlePrefix = '';
        switch(filterType) {
            case 'type': titlePrefix = 'مصوبات از نوع'; break;
            case 'department': titlePrefix = 'مصوبات مربوط به'; break;
            case 'expert': titlePrefix = 'مصوبات کارشناس'; break;
            case 'company': titlePrefix = 'مصوبات شرکت'; break;
        }

        setFilterTitle(`${titlePrefix}: ${value}`);
        setFilteredData(results);
    };
    
    const handleReportChartClick = (expert: string, status: string) => {
      const results: DashboardReportInfo[] = filteredApprovals
        .filter(app => app.expert === expert)
        .flatMap(app => 
          app.reports
            .filter(r => r.status === status)
            .map(r => ({
              report: r,
              approvalId: app.id!,
              approvalNumber: app.number,
              approvalTitle: app.title,
              company: app.company,
              expert: app.expert
            }))
        );
      
      const statusText = reportStatusDetails[status as ReportStatus].text;
      setReportFilterTitle(`گزارشات ${statusText} برای کارشناس: ${expert}`);
      setFilteredReportData(results);
    };


    const handleCloseResults = () => {
        setFilteredData(null);
        setFilterTitle('');
    };
    
    const handleCloseReportResults = () => {
        setFilteredReportData(null);
        setReportFilterTitle('');
    };

    return (
        <div className="dashboard-container">
            <div className="dashboard-grid">
                <div className="dashboard-card main-stats-card">
                    <button onClick={onSwitchToMap} className="map-switch-button" title="نمایش نقشه"><MapIcon /></button>
                    <div className="stat-item">
                        <h3 className="stat-label">تعداد کل مصوبات</h3>
                        <div className="stat-value">{filteredApprovals.length.toLocaleString('fa-IR')}</div>
                    </div>
                    <div className="stat-divider"></div>
                     <div className="stat-item">
                        <h3 className="stat-label">مبلغ کل مصوبات (ریال)</h3>
                        <div className="stat-value">{totalAmount.toLocaleString('fa-IR')}</div>
                    </div>
                    <div className="stat-divider"></div>
                    <div className="stat-item">
                        <h3 className="stat-label">تعداد کل گزارشات مصوب</h3>
                        <div className="stat-value">{totalApprovedReports.toLocaleString('fa-IR')}</div>
                    </div>
                </div>
                <div className="dashboard-card">
                    <h3>تفکیک بر اساس نوع مصوبه</h3>
                    <PieChart data={typeData} onClick={(label) => handleChartClick('type', label)} />
                </div>
                <div className="dashboard-card">
                    <h3>تفکیک بر اساس اداره امور</h3>
                    <PieChart data={departmentData} onClick={(label) => handleChartClick('department', label)} />
                </div>
                 <div className="dashboard-card full-width-card">
                    <h3>تعداد گزارشات به تفکیک کارشناس و وضعیت</h3>
                    <VerticalStackedBarChart 
                        data={reportStatusByExpertData}
                        legendItems={Object.entries(reportStatusDetails).map(([_, details]) => ({label: details.text, colorClass: details.colorClass }))}
                        onClick={handleReportChartClick}
                    />
                </div>
                <div className="dashboard-card full-width-card">
                    <h3>تعداد مصوبات به تفکیک کارشناس</h3>
                    <HorizontalBarChart data={expertData} onClick={(label) => handleChartClick('expert', label)} />
                </div>
                <div className="dashboard-card full-width-card">
                    <h3>تعداد مصوبات به تفکیک شرکت</h3>
                    <VerticalBarChart data={companyData} onClick={(label) => handleChartClick('company', label)} />
                </div>
            </div>
            <DashboardResultsModal 
                isOpen={filteredData !== null}
                data={filteredData || []}
                title={filterTitle}
                onClose={handleCloseResults}
                onOpenWorkflowModal={onOpenWorkflowModal}
            />
             <DashboardReportResultsModal
                isOpen={filteredReportData !== null}
                data={filteredReportData || []}
                title={reportFilterTitle}
                onClose={handleCloseReportResults}
                onOpenWorkflowModal={onOpenWorkflowModal}
            />
        </div>
    );
};

export const MapView = ({ approvals, onBackToDashboard, onOpenWorkflowModal }: { 
    approvals: Approval[]; 
    onBackToDashboard: () => void;
    onOpenWorkflowModal: (approvalId: number) => void; 
}) => {
    const [modalData, setModalData] = useState<Approval[] | null>(null);
    const [modalTitle, setModalTitle] = useState('');
    const mapContainerRef = useRef<HTMLDivElement | null>(null);
    const mapRef = useRef<any | null>(null); // To store map instance

    const provinceData = useMemo(() => {
        const counts = approvals.reduce((acc, approval) => {
            if (approval.location) {
                acc[approval.location] = (acc[approval.location] || 0) + 1;
            }
            return acc;
        }, {} as Record<string, number>);
        
        return Object.entries(counts).map(([province, count]) => ({
            province,
            count,
            coords: provinceCoordinates[province]
        })).filter(item => item.coords); // Only include provinces with coordinates
    }, [approvals]);

    const handleMarkerClick = (province: string) => {
        const results = approvals.filter(app => app.location === province);
        setModalTitle(`مصوبات استان ${province}`);
        setModalData(results);
    };

    const handleCloseModal = () => {
        setModalData(null);
        setModalTitle('');
    };

    // Initialize map in useEffect
    useEffect(() => {
        if (mapContainerRef.current && !mapRef.current) {
            // Initialize map
            mapRef.current = L.map(mapContainerRef.current, {
                center: [32.4279, 53.6880], // Center of Iran
                zoom: 5,
                scrollWheelZoom: true,
            });

            // Add tile layer (using OpenStreetMap)
            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            }).addTo(mapRef.current);

            // Set boundaries for the map
            const southWest = L.latLng(25, 44); // Approx SW corner of Iran
            const northEast = L.latLng(40, 64); // Approx NE corner of Iran
            const bounds = L.latLngBounds(southWest, northEast);
            mapRef.current.setMaxBounds(bounds);
            mapRef.current.on('drag', function() {
                mapRef.current.panInsideBounds(bounds, { animate: false });
            });
        }

        // Cleanup on unmount
        return () => {
            if (mapRef.current) {
                mapRef.current.remove();
                mapRef.current = null;
            }
        };
    }, []); // Empty dependency array ensures this runs only once on mount and cleanup on unmount

    // Effect to add/update markers when data changes
    useEffect(() => {
        if (mapRef.current && provinceData.length > 0) {
            // Clear existing markers
            mapRef.current.eachLayer((layer: any) => {
                if (layer instanceof L.Marker) {
                    mapRef.current.removeLayer(layer);
                }
            });

            // Add new markers
            provinceData.forEach(({ province, count, coords }) => {
                const icon = L.divIcon({
                    className: 'map-marker',
                    html: `<div>${count}</div>`,
                    iconSize: [25, 25],
                    iconAnchor: [12.5, 12.5], // Half of size to center the icon
                });

                const marker = L.marker([coords.lat, coords.lng], { icon: icon })
                    .addTo(mapRef.current)
                    .on('click', () => handleMarkerClick(province));
                
                marker.bindTooltip(`${province}: ${count} مصوبه`);
            });
        }
    }, [provinceData]); // Rerun when provinceData changes

    return (
        <div className="map-view-container">
            <header className="map-view-header">
                <h1>نقشه پراکندگی جغرافیایی مصوبات</h1>
                <button className="cancel-button" onClick={onBackToDashboard}>بازگشت به داشبورد</button>
            </header>
            <div className="map-content">
                <div ref={mapContainerRef} className="map-wrapper">
                    {/* Map will be rendered here by Leaflet */}
                </div>
            </div>
             <DashboardResultsModal 
                isOpen={modalData !== null}
                data={modalData || []}
                title={modalTitle}
                onClose={handleCloseModal}
                onOpenWorkflowModal={onOpenWorkflowModal}
            />
        </div>
    );
};