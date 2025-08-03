

import React, { useState, useEffect, useMemo } from 'react';
import { LoginPage, ApprovalsList, TasksCartable, ApprovalsCartable, UserManagement, PlaceholderView, Dashboard, MapView } from './views';
import { StatusHistoryModal, VisitModal, HistoryModal, ReportsModal, WorkflowTimelineModal } from './modals';
import { User, Approval, Task, VisitHistoryEntry, Report, ReportsData, VisitPlanEntry, VisitStatus, ReportStatus, CollateralItem } from './types';
import { mockUsersData, mockApprovalsData, initialCollaterals } from './constants';
import { LogoutIcon, DashboardIcon, ListIcon, TasksIcon, ApprovalsIcon, UsersIcon, KnowledgeIcon, TableIcon, SettingsIcon } from './icons';

const menuItems = [
    { id: 'dashboard', text: 'داشبورد و گزارشات', icon: <DashboardIcon /> },
    { id: 'approvals_list', text: 'لیست مصوبات', icon: <ListIcon /> },
    { id: 'tasks', text: 'کارتابل وظایف', icon: <TasksIcon /> },
    { id: 'approvals_cartable', text: 'کارتابل تاییدات', icon: <ApprovalsIcon /> },
    { id: 'users', text: 'مدیریت کاربران', icon: <UsersIcon /> },
    { id: 'knowledge', text: 'مدیریت دانش', icon: <KnowledgeIcon /> },
    { id: 'tables', text: 'تعریف جداول پایه', icon: <TableIcon /> },
    { id: 'settings', text: 'تنظیمات', icon: <SettingsIcon /> },
];

const App = () => {
    const [currentUser, setCurrentUser] = useState<User | null>(null);
    const [activeItem, setActiveItem] = useState('dashboard');
    const [users, setUsers] = useState<User[]>(mockUsersData);
    const [approvals, setApprovals] = useState<Approval[]>(mockApprovalsData);
    const [tasks, setTasks] = useState<Task[]>([]);
    const [dashboardView, setDashboardView] = useState<'main' | 'map'>('main');

    
    // --- Modal States ---
    const [isVisitModalOpen, setIsVisitModalOpen] = useState(false);
    const [selectedApprovalIdForVisit, setSelectedApprovalIdForVisit] = useState<number | null>(null);
    
    const [isHistoryModalOpen, setIsHistoryModalOpen] = useState(false);
    const [historyForModal, setHistoryForModal] = useState<VisitHistoryEntry[] | null>(null);
    const [historyModalTitle, setHistoryModalTitle] = useState('');

    const [isStatusModalOpen, setIsStatusModalOpen] = useState(false);
    const [selectedApprovalIdForStatus, setSelectedApprovalIdForStatus] = useState<number | null>(null);

    const [isReportsModalOpen, setIsReportsModalOpen] = useState(false);
    const [selectedApprovalIdForReports, setSelectedApprovalIdForReports] = useState<number | null>(null);

    const [isWorkflowModalOpen, setIsWorkflowModalOpen] = useState(false);
    const [selectedApprovalIdForWorkflow, setSelectedApprovalIdForWorkflow] = useState<number | null>(null);
    
    
    // --- Derived States for Modals ---
    const selectedApprovalForVisit = useMemo(() => 
        approvals.find(a => a.id === selectedApprovalIdForVisit), 
        [approvals, selectedApprovalIdForVisit]
    );

    const selectedApprovalForStatus = useMemo(() =>
        approvals.find(a => a.id === selectedApprovalIdForStatus),
        [approvals, selectedApprovalIdForStatus]
    );
    
    const selectedApprovalForReports = useMemo(() =>
        approvals.find(a => a.id === selectedApprovalIdForReports),
        [approvals, selectedApprovalIdForReports]
    );

    const selectedApprovalForWorkflow = useMemo(() =>
        approvals.find(a => a.id === selectedApprovalIdForWorkflow),
        [approvals, selectedApprovalIdForWorkflow]
    );


    const activeMenuItem = menuItems.find(item => item.id === activeItem);

    useEffect(() => {
        // Initial task population from mock data
        const initialTasks: Task[] = mockApprovalsData.map(approval => ({
            id: approval.id! + 1000, // ensure unique id, avoid collision with dynamic ids
            approvalId: approval.id!,
            approvalNumber: approval.number,
            approvalTitle: approval.title,
            approvalType: approval.type,
            department: approval.department,
            company: approval.company,
            expertFullName: approval.expert,
            letterNumber: approval.letterNumber || '',
        }));
        setTasks(initialTasks);
    }, []); // Run only once on mount

    useEffect(() => {
        if (currentUser) {
            document.body.classList.add('app-view');
            document.body.classList.remove('login-view');
        } else {
            document.body.classList.add('login-view');
            document.body.classList.remove('app-view');
        }
        return () => {
            document.body.classList.remove('app-view', 'login-view');
        };
    }, [currentUser]);

    useEffect(() => {
        if (activeItem !== 'dashboard') {
            setDashboardView('main');
        }
    }, [activeItem]);

    const pendingTasksCount = useMemo(() => {
        if (!currentUser || currentUser.role !== 'کارشناس') {
            return 0;
        }

        const { fullName } = currentUser;
        const userTasks = tasks.filter(task => task.expertFullName === fullName);

        return userTasks.filter(task => !task.letterNumber || task.letterNumber.trim() === '').length;
    }, [tasks, currentUser]);

    const pendingApprovalsCount = useMemo(() => {
        if (!currentUser) return 0;
        const { role, fullName } = currentUser;
    
        let count = 0;
        for (const app of approvals) {
            // Count pending visits
            if (app.visitData?.plans) {
                for (const plan of app.visitData.plans) {
                    if ((role === 'معاون' && app.vicePresident === fullName && plan.status === 'pending_vp') ||
                        (role === 'ریاست' && app.president === fullName && plan.status === 'pending_president')) {
                        count++;
                    }
                }
            }
            // Count pending reports
            if (app.reports) {
                 for (const report of app.reports) {
                    if ((role === 'معاون' && app.vicePresident === fullName && report.status === 'pending_vp') ||
                        (role === 'ریاست' && app.president === fullName && report.status === 'pending_president')) {
                        count++;
                    }
                }
            }
        }
        return count;
    }, [approvals, currentUser]);


    const handleUsersUpdate = (updatedUsers: User[]) => {
        setUsers(updatedUsers);
    };
    
    const handleApprovalsUpdate = (updatedApprovals: Approval[]) => {
        setApprovals(updatedApprovals);
    };
    
    const handleUpdateLetterNumber = (taskId: number, newLetterNumber: string) => {
        const taskToUpdate = tasks.find(t => t.id === taskId);
        if (!taskToUpdate) return;

        setTasks(prevTasks => prevTasks.map(task => task.id === taskId ? { ...task, letterNumber: newLetterNumber } : task));
        setApprovals(prevApprovals => prevApprovals.map(approval => approval.id === taskToUpdate.approvalId ? { ...approval, letterNumber: newLetterNumber } : approval));
    };

    const handleNewTaskFromApproval = (approval: Approval) => {
        if (!approval.id) return;

        const newTask: Task = {
            id: Date.now() + Math.random(),
            approvalId: approval.id,
            approvalNumber: approval.number,
            approvalTitle: approval.title,
            approvalType: approval.type,
            department: approval.department,
            company: approval.company,
            expertFullName: approval.expert,
            letterNumber: approval.letterNumber || '',
        };
        setTasks(prev => [newTask, ...prev]);
    };

    const handleVisitAction = (approvalId: number, planId: number, action: 'approve' | 'reject', notes?: string) => {
        const approval = approvals.find(a => a.id === approvalId);
        if (!approval || !currentUser) return;

        const planIndex = approval.visitData.plans.findIndex(p => p.id === planId);
        if (planIndex === -1) return;

        const plan = approval.visitData.plans[planIndex];
        const { role, fullName } = currentUser;
        const currentStatus = plan.status;
        let nextStatus: VisitStatus = currentStatus;
        let historyAction = '';

        if (role === 'معاون' && currentStatus === 'pending_vp') {
            if (action === 'approve') {
                nextStatus = 'pending_president';
                historyAction = `تایید شد: ${plan.description}`;
            } else {
                nextStatus = 'rejected_vp';
                historyAction = `رد شد: ${plan.description}`;
            }
        } else if (role === 'ریاست' && currentStatus === 'pending_president') {
            if (action === 'approve') {
                nextStatus = 'approved';
                historyAction = `تصویب شد: ${plan.description}`;
            } else {
                nextStatus = 'rejected_president';
                historyAction = `رد شد: ${plan.description}`;
            }
        } else {
            return;
        }
        
        const newHistoryEntry: VisitHistoryEntry = {
            actorFullName: fullName,
            action: historyAction,
            timestamp: new Date().toISOString(),
            notes: notes,
        };

        const updatedPlan: VisitPlanEntry = { ...plan, status: nextStatus, history: [...plan.history, newHistoryEntry] };
        const updatedPlans = [...approval.visitData.plans];
        updatedPlans[planIndex] = updatedPlan;

        const updatedApproval: Approval = { ...approval, visitData: { ...approval.visitData, plans: updatedPlans } };
        
        setApprovals(prev => prev.map(a => a.id === approvalId ? updatedApproval : a));
    };

    const handleReportAction = (approvalId: number, reportId: number, action: 'approve' | 'reject', notes?: string) => {
        const approval = approvals.find(a => a.id === approvalId);
        if (!approval || !currentUser) return;

        const reportIndex = approval.reports.findIndex(r => r.id === reportId);
        if (reportIndex === -1) return;

        const report = approval.reports[reportIndex];
        const { role, fullName } = currentUser;
        const currentStatus = report.status;
        let nextStatus: ReportStatus = currentStatus;
        let historyAction = '';

        if (role === 'معاون' && currentStatus === 'pending_vp') {
            nextStatus = action === 'approve' ? 'pending_president' : 'rejected_vp';
            historyAction = action === 'approve' ? `تایید گزارش: ${report.title}` : `رد گزارش: ${report.title}`;
        } else if (role === 'ریاست' && currentStatus === 'pending_president') {
            nextStatus = action === 'approve' ? 'approved' : 'rejected_president';
            historyAction = action === 'approve' ? `تصویب گزارش: ${report.title}` : `رد گزارش: ${report.title}`;
        } else {
            return;
        }

        const newHistoryEntry: VisitHistoryEntry = {
            actorFullName: fullName,
            action: historyAction,
            timestamp: new Date().toISOString(),
            notes: notes,
        };

        const updatedReport: Report = { ...report, status: nextStatus, history: [...report.history, newHistoryEntry] };
        const updatedReports = [...approval.reports];
        updatedReports[reportIndex] = updatedReport;

        const updatedApproval: Approval = { ...approval, reports: updatedReports };
        setApprovals(prev => prev.map(a => a.id === approvalId ? updatedApproval : a));
    };
    
    const handleSaveAndSendPlan = (approvalId: number, allPlansFromModal: VisitPlanEntry[], planIdToSend: number) => {
        setApprovals(prevApprovals => {
            const approvalToUpdate = prevApprovals.find(a => a.id === approvalId);
            if (!approvalToUpdate || !currentUser) return prevApprovals;

            const planToSend = allPlansFromModal.find(p => p.id === planIdToSend);
            if (!planToSend) return prevApprovals;

            const newHistoryEntry: VisitHistoryEntry = {
                actorFullName: currentUser.fullName,
                action: `ارسال برای تایید: ${planToSend.description}`,
                timestamp: new Date().toISOString()
            };

            const updatedPlanToSend: VisitPlanEntry = {
                ...planToSend,
                status: 'pending_vp',
                history: [...(planToSend.history || []), newHistoryEntry]
            };
            
            const finalPlans = allPlansFromModal.map(p => p.id === planIdToSend ? updatedPlanToSend : p);

            const updatedApproval: Approval = {
                ...approvalToUpdate,
                visitData: {
                    ...approvalToUpdate.visitData,
                    plans: finalPlans
                }
            };
            
            return prevApprovals.map(a => a.id === approvalId ? updatedApproval : a);
        });
        handleCloseVisitModal();
    };

     const handleSendReport = (approvalId: number, reportId: number) => {
        setApprovals(prevApprovals => {
            const approvalToUpdate = prevApprovals.find(a => a.id === approvalId);
            if (!approvalToUpdate || !currentUser) return prevApprovals;

            const reportIndex = approvalToUpdate.reports.findIndex(r => r.id === reportId);
            if (reportIndex === -1) return prevApprovals;

            const report = approvalToUpdate.reports[reportIndex];
            
            if(report.status !== 'draft') return prevApprovals;

            const newHistoryEntry: VisitHistoryEntry = {
                actorFullName: currentUser.fullName,
                action: `ارسال گزارش برای تایید: ${report.title}`,
                timestamp: new Date().toISOString(),
            };

            const updatedReport: Report = {
                ...report,
                status: 'pending_vp',
                history: [...report.history, newHistoryEntry],
            };

            const updatedReports = [...approvalToUpdate.reports];
            updatedReports[reportIndex] = updatedReport;

            const updatedApproval = { ...approvalToUpdate, reports: updatedReports };

            return prevApprovals.map(a => a.id === approvalId ? updatedApproval : a);
        });
    };


    const handleLogin = (username: string, password: string): boolean => {
        const user = users.find(u => u.username === username && u.password === password);
        if (user) {
            setCurrentUser(user);
            setActiveItem('dashboard');
            return true;
        }
        return false;
    };

    const handleLogout = () => {
        setCurrentUser(null);
    };

    // --- Modal Handlers ---

    const handleOpenVisitModal = (approvalId: number) => {
        setSelectedApprovalIdForVisit(approvalId);
        setIsVisitModalOpen(true);
    };
    const handleCloseVisitModal = () => {
        setIsVisitModalOpen(false);
        setSelectedApprovalIdForVisit(null);
    };
    
    const handleOpenHistoryModal = (history: VisitHistoryEntry[], title: string) => {
        setHistoryForModal(history);
        setHistoryModalTitle(title);
        setIsHistoryModalOpen(true);
    };
    const handleCloseHistoryModal = () => {
        setIsHistoryModalOpen(false);
        setHistoryForModal(null);
        setHistoryModalTitle('');
    };

    const handleOpenStatusModal = (approvalId: number) => {
        setSelectedApprovalIdForStatus(approvalId);
        setIsStatusModalOpen(true);
    };
    const handleCloseStatusModal = () => {
        setSelectedApprovalIdForStatus(null);
        setIsStatusModalOpen(false);
    }
    const handleSaveStatusHistory = (updatedApproval: Approval) => {
        const updatedList = approvals.map(app => app.id === updatedApproval.id ? updatedApproval : app);
        setApprovals(updatedList);
    };

    const handleOpenReportsModal = (approvalId: number) => {
        setSelectedApprovalIdForReports(approvalId);
        setIsReportsModalOpen(true);
    };
    const handleCloseReportsModal = () => {
        setSelectedApprovalIdForReports(null);
        setIsReportsModalOpen(false);
    };
    const handleSaveReports = (updatedApproval: Approval) => {
        setApprovals(prev => prev.map(a => a.id === updatedApproval.id ? updatedApproval : a));
    };

    const handleOpenWorkflowModal = (approvalId: number) => {
        setSelectedApprovalIdForWorkflow(approvalId);
        setIsWorkflowModalOpen(true);
    };
    const handleCloseWorkflowModal = () => {
        setSelectedApprovalIdForWorkflow(null);
        setIsWorkflowModalOpen(false);
    };


    const renderContent = () => {
        if (!currentUser) return null;
        switch(activeItem) {
            case 'dashboard': 
                return dashboardView === 'main'
                    ? <Dashboard currentUser={currentUser} approvals={approvals} onSwitchToMap={() => setDashboardView('map')} onOpenWorkflowModal={handleOpenWorkflowModal} />
                    : <MapView approvals={approvals} onBackToDashboard={() => setDashboardView('main')} onOpenWorkflowModal={handleOpenWorkflowModal} />;
            case 'approvals_list': return <ApprovalsList currentUser={currentUser} users={users} approvals={approvals} onApprovalsUpdate={handleApprovalsUpdate} onNewTask={handleNewTaskFromApproval} onOpenStatusModal={handleOpenStatusModal} onOpenVisitModal={handleOpenVisitModal} onOpenReportsModal={handleOpenReportsModal} onOpenWorkflowModal={handleOpenWorkflowModal} />;
            case 'tasks': return <TasksCartable currentUser={currentUser} tasks={tasks} onUpdateLetterNumber={handleUpdateLetterNumber} />;
            case 'approvals_cartable': return <ApprovalsCartable currentUser={currentUser} approvals={approvals} onVisitAction={handleVisitAction} onReportAction={handleReportAction} onViewReportDetails={handleOpenReportsModal} onViewVisitDetails={handleOpenVisitModal} onViewHistory={handleOpenHistoryModal} />;
            case 'users': return <UserManagement users={users} onUsersUpdate={handleUsersUpdate} />;
            default: return <PlaceholderView activeMenuItem={activeMenuItem} />;
        }
    }

    if (!currentUser) {
        return <LoginPage onLogin={handleLogin} />;
    }

    return (
        <div className="app-container">
            <aside className="sidebar">
                <div className="sidebar-header"><span>سنا</span></div>
                <nav className="sidebar-nav">
                    <ul className="nav-menu">
                        {menuItems.filter(item => {
                            if (['users', 'tables', 'settings'].includes(item.id)) {
                                return currentUser?.role === 'ادمین';
                            }
                            return true;
                        }).map((item) => {
                            let badgeCount = 0;
                            if (item.id === 'tasks') {
                                badgeCount = pendingTasksCount;
                            } else if (item.id === 'approvals_cartable') {
                                badgeCount = pendingApprovalsCount;
                            }

                            return (
                                <li key={item.id} className={`nav-item ${activeItem === item.id ? 'active' : ''}`} onClick={() => setActiveItem(item.id)} role="menuitem" aria-current={activeItem === item.id}>
                                    <span className="nav-icon" aria-hidden="true">{item.icon}</span>
                                    <span className="nav-text">{item.text}</span>
                                    {badgeCount > 0 && <span className="notification-badge">{badgeCount}</span>}
                                </li>
                            );
                        })}
                    </ul>
                </nav>
                <div className="sidebar-footer">
                   <div className="nav-item" onClick={handleLogout} role="button" title="خروج">
                       <span className="nav-icon" aria-hidden="true"><LogoutIcon/></span>
                       <span className="nav-text">خروج</span>
                   </div>
                </div>
            </aside>
            <div className="main-content">
                <header className="app-header">
                    <img src="https://cdn.nody.ir/files/2024/07/16/nody-%D8%AF%D8%A7%D9%86%D9%84%D9%88%D8%AF-%D9%87%D9%85%D8%B1%D8%A7%D9%87-%D8%A8%D8%A7%D9%86%DA%A9-%D8%B4%D9%87%D8%B1-%D9%86%D8%B3%D8%AE%D9%87-%D8%AC%D8%AF%DB%8C%D8%AF-1721110115.png" alt="لوگوی بانک شهر" className="header-logo" />
                    <h1 className="header-title">سامانه نظارت اعتباری (سنا)</h1>
                    {currentUser && (
                        <div className="header-user-display">
                            {currentUser.fullName}
                        </div>
                    )}
                </header>
                <main className="page-content">
                     {renderContent()}
                </main>

                <StatusHistoryModal 
                    isOpen={isStatusModalOpen} 
                    onClose={handleCloseStatusModal} 
                    approval={selectedApprovalForStatus || null} 
                    onSave={handleSaveStatusHistory}
                />

                {isVisitModalOpen && <VisitModal 
                    isOpen={isVisitModalOpen} 
                    onClose={handleCloseVisitModal} 
                    approval={selectedApprovalForVisit || null} 
                    currentUser={currentUser}
                    users={users}
                    onOpenHistory={handleOpenHistoryModal}
                    onSaveAndSendPlan={handleSaveAndSendPlan}
                />}

                <HistoryModal isOpen={isHistoryModalOpen} onClose={handleCloseHistoryModal} history={historyForModal} title={historyModalTitle} />

                {isReportsModalOpen && <ReportsModal 
                    isOpen={isReportsModalOpen}
                    onClose={handleCloseReportsModal}
                    approval={selectedApprovalForReports}
                    currentUser={currentUser}
                    onSave={handleSaveReports}
                    onSendReport={handleSendReport}
                />}

                <WorkflowTimelineModal
                    isOpen={isWorkflowModalOpen}
                    onClose={handleCloseWorkflowModal}
                    approval={selectedApprovalForWorkflow}
                />
            </div>
        </div>
    );
};

export default App;