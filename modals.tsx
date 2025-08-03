

import React, { useState, useEffect, useMemo } from 'react';
import { Approval, User, StatusEntry, VisitPlanEntry, VisitHistoryEntry, Report, ReportsData, CollateralItem, DashboardReportInfo } from './types';
import { AddIcon, CloseIcon, DeleteIcon, EditIcon, PlusIcon, MinusIcon, StatusIcon, VisitIcon, HistoryIcon, SendIcon, ReportsIcon, TasksIcon, ListIcon, WorkflowIcon } from './icons';
import { approvalTypes, departments, companies, userRoles, visitStatusDetails, reportStatusDetails, defaultReportsData, initialInvestmentCosts, initialApprovedFacilities, initialForeignFacilities, initialCollaterals, initialBuildingAndLandscapingData, initialInstallationsData, initialMachineryAndEquipmentData, initialVehiclesData, iranProvinces } from './constants';
import { MultiSelectCheckbox } from './ui';
import { ReportContentComponent } from './reports';

export const ApprovalForm = ({ isOpen, onClose, onSave, initialData, experts, vicePresidents, presidents }: {
    isOpen: boolean;
    onClose: () => void;
    onSave: (formData: Approval) => void;
    initialData: Approval | null;
    experts: string[];
    vicePresidents: string[];
    presidents: string[];
}) => {
    const [formData, setFormData] = useState<Approval | null>(null);

    useEffect(() => {
        if (isOpen) {
            const defaultState: Approval = {
                number: '', title: '', date: new Date().toISOString().split('T')[0], type: approvalTypes[0],
                amount: 0,
                department: departments[0], company: companies[0],
                location: iranProvinces[0],
                expert: experts.length > 0 ? experts[0] : '',
                vicePresident: vicePresidents.length > 0 ? vicePresidents[0] : '',
                president: presidents.length > 0 ? presidents[0] : '',
                letterNumber: '',
                statusHistory: [],
                visitData: { plans: [] },
                reports: []
            };
            setFormData({ ...defaultState, ...(initialData || {}) });
        } else {
            setFormData(null);
        }
    }, [isOpen, initialData, experts, vicePresidents, presidents]);

    if (!isOpen || !formData) return null;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        const finalValue = name === 'amount' ? (parseFloat(value) || 0) : value;
        setFormData(prev => (prev ? { ...prev, [name]: finalValue } : null));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (formData) onSave(formData);
    };

    return (
        <div className="modal-backdrop">
            <div className="modal-content">
                <div className="modal-header">
                    <h2>{initialData ? 'ویرایش مصوبه' : 'افزودن مصوبه جدید'}</h2>
                    <button onClick={onClose} className="modal-close-btn" aria-label="بستن فرم"><CloseIcon /></button>
                </div>
                <form onSubmit={handleSubmit} className="approval-form">
                    <div className="form-grid">
                        <div className="form-group"><label htmlFor="number">شماره مصوبه <span className="required-star">*</span></label><input type="text" id="number" name="number" value={formData.number} onChange={handleChange} required /></div>
                        <div className="form-group"><label htmlFor="letterNumber">شماره نامه مصوبه</label><input type="text" id="letterNumber" name="letterNumber" value={formData.letterNumber || ''} onChange={handleChange} disabled /></div>
                        <div className="form-group"><label htmlFor="title">عنوان مصوبه <span className="required-star">*</span></label><input type="text" id="title" name="title" value={formData.title} onChange={handleChange} required /></div>
                        <div className="form-group"><label htmlFor="date">تاریخ مصوبه <span className="required-star">*</span></label><input type="date" id="date" name="date" value={formData.date} onChange={handleChange} required /></div>
                        <div className="form-group"><label htmlFor="type">نوع مصوبه <span className="required-star">*</span></label><select id="type" name="type" value={formData.type} onChange={handleChange} required>{approvalTypes.map(type => <option key={type} value={type}>{type}</option>)}</select></div>
                        <div className="form-group"><label htmlFor="amount">مبلغ مصوبه (ریال)</label><input type="number" id="amount" name="amount" value={formData.amount || ''} onChange={handleChange} /></div>
                        <div className="form-group"><label htmlFor="department">نام اداره امور <span className="required-star">*</span></label><select id="department" name="department" value={formData.department} onChange={handleChange} required>{departments.map(dep => <option key={dep} value={dep}>{dep}</option>)}</select></div>
                        <div className="form-group"><label htmlFor="company">نام شرکت <span className="required-star">*</span></label><select id="company" name="company" value={formData.company} onChange={handleChange} required>{companies.map(comp => <option key={comp} value={comp}>{comp}</option>)}</select></div>
                        <div className="form-group"><label htmlFor="location">محل اجرا <span className="required-star">*</span></label><select id="location" name="location" value={formData.location} onChange={handleChange} required>{iranProvinces.map(prov => <option key={prov} value={prov}>{prov}</option>)}</select></div>
                        <div className="form-group"><label htmlFor="expert">نام کارشناس <span className="required-star">*</span></label><select id="expert" name="expert" value={formData.expert} onChange={handleChange} required>{experts.map(name => <option key={name} value={name}>{name}</option>)}</select></div>
                        <div className="form-group"><label htmlFor="vicePresident">معاون <span className="required-star">*</span></label><select id="vicePresident" name="vicePresident" value={formData.vicePresident || ''} onChange={handleChange} required>{vicePresidents.map(name => <option key={name} value={name}>{name}</option>)}</select></div>
                        <div className="form-group"><label htmlFor="president">ریاست <span className="required-star">*</span></label><select id="president" name="president" value={formData.president || ''} onChange={handleChange} required>{presidents.map(name => <option key={name} value={name}>{name}</option>)}</select></div>
                    </div>
                    <div className="form-actions">
                        <button type="submit" className="save-button">ذخیره</button>
                        <button type="button" onClick={onClose} className="cancel-button">انصراف</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export const UserForm = ({ isOpen, onClose, onSave, initialData }: {
    isOpen: boolean;
    onClose: () => void;
    onSave: (formData: User) => void;
    initialData: User | null;
}) => {
    const [formData, setFormData] = useState<User | null>(null);

    useEffect(() => {
        if (isOpen) {
            const defaultState: User = { username: '', fullName: '', role: userRoles[0], password: '' };
            if (initialData) {
                setFormData({ ...initialData, password: '' });
            } else {
                setFormData(defaultState);
            }
        } else {
            setFormData(null);
        }
    }, [isOpen, initialData]);

    if (!isOpen || !formData) return null;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => (prev ? { ...prev, [name]: value } : null));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (formData) {
             if (!initialData && !formData.password) {
                alert('لطفاً برای کاربر جدید رمز عبور وارد کنید.');
                return;
            }
            onSave(formData);
        }
    };

    return (
        <div className="modal-backdrop">
            <div className="modal-content" style={{maxWidth: '500px'}}>
                <div className="modal-header">
                    <h2>{initialData ? 'ویرایش کاربر' : 'افزودن کاربر جدید'}</h2>
                    <button onClick={onClose} className="modal-close-btn" aria-label="بستن فرم"><CloseIcon /></button>
                </div>
                <form onSubmit={handleSubmit} className="approval-form">
                    <div className="form-grid" style={{gridTemplateColumns: '1fr'}}>
                        <div className="form-group"><label htmlFor="username">نام کاربری</label><input type="text" id="username" name="username" value={formData.username} onChange={handleChange} required /></div>
                        <div className="form-group"><label htmlFor="fullName">نام کامل</label><input type="text" id="fullName" name="fullName" value={formData.fullName} onChange={handleChange} required /></div>
                        <div className="form-group"><label htmlFor="password">رمز عبور</label><input type="password" id="password" name="password" value={formData.password || ''} onChange={handleChange} placeholder={initialData ? 'برای عدم تغییر، خالی بگذارید' : ''} required={!initialData} autoComplete="new-password" /></div>
                        <div className="form-group"><label htmlFor="role">نقش</label>
                            <select id="role" name="role" value={formData.role} onChange={handleChange}>
                                {userRoles.map(role => <option key={role} value={role}>{role}</option>)}
                            </select>
                        </div>
                    </div>
                    <div className="form-actions">
                        <button type="submit" className="save-button">ذخیره</button>
                        <button type="button" onClick={onClose} className="cancel-button">انصراف</button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export const StatusHistoryModal = ({ isOpen, onClose, approval, onSave }: {
    isOpen: boolean;
    onClose: () => void;
    approval: Approval | null;
    onSave: (updatedApproval: Approval) => void;
}) => {
    const [history, setHistory] = useState<StatusEntry[]>([]);
    const [editingEntry, setEditingEntry] = useState<StatusEntry | null>(null);
    const [newDescription, setNewDescription] = useState('');
    const [newDate, setNewDate] = useState(new Date().toISOString().split('T')[0]);

    useEffect(() => {
        if (isOpen && approval) {
            setHistory(approval.statusHistory || []);
        } else {
            setHistory([]);
            setEditingEntry(null);
            setNewDescription('');
            setNewDate(new Date().toISOString().split('T')[0]);
        }
    }, [isOpen, approval]);

    if (!isOpen || !approval) return null;

    const handleSaveEntry = () => {
        if (!newDescription.trim()) {
            alert('لطفا شرح وضعیت را وارد کنید.');
            return;
        }

        let updatedHistory;
        if (editingEntry) {
            updatedHistory = history.map(entry =>
                entry.id === editingEntry.id ? { ...entry, date: newDate, description: newDescription } : entry
            );
        } else {
            const newEntry: StatusEntry = { id: Date.now(), date: newDate, description: newDescription };
            updatedHistory = [newEntry, ...history];
        }

        onSave({ ...approval, statusHistory: updatedHistory });

        setEditingEntry(null);
        setNewDescription('');
        setNewDate(new Date().toISOString().split('T')[0]);
    };
    
    const handleEditEntry = (entry: StatusEntry) => {
        setEditingEntry(entry);
        setNewDate(entry.date);
        setNewDescription(entry.description);
        document.getElementById('status-description')?.focus();
    };

    const handleDeleteEntry = (entryId: number) => {
        if (window.confirm('آیا از حذف این وضعیت اطمینان دارید؟')) {
            const updatedHistory = history.filter(entry => entry.id !== entryId);
            onSave({ ...approval, statusHistory: updatedHistory });
        }
    };
    
    const handleCancelEdit = () => {
        setEditingEntry(null);
        setNewDescription('');
        setNewDate(new Date().toISOString().split('T')[0]);
    };

    return (
        <div className="modal-backdrop">
            <div className="modal-content status-modal-content">
                <div className="modal-header">
                    <h2>سوابق وضعیت مصوبه: {approval.title}</h2>
                    <button onClick={onClose} className="modal-close-btn" aria-label="بستن"><CloseIcon /></button>
                </div>
                <div className="modal-body">
                    <div className="status-form">
                        <div className="form-grid-status">
                             <div className="form-group">
                                <label htmlFor="status-description">شرح وضعیت</label>
                                <input type="text" id="status-description" value={newDescription} onChange={e => setNewDescription(e.target.value)} placeholder="شرح وضعیت جدید را وارد کنید..." />
                            </div>
                            <div className="form-group">
                                <label htmlFor="status-date">تاریخ</label>
                                <input type="date" id="status-date" value={newDate} onChange={e => setNewDate(e.target.value)} />
                            </div>
                            <div className="form-actions status-form-actions">
                                <button onClick={handleSaveEntry} className="save-button">{editingEntry ? 'ویرایش وضعیت' : 'افزودن وضعیت'}</button>
                                {editingEntry && <button onClick={handleCancelEdit} className="cancel-button">انصراف</button>}
                            </div>
                        </div>
                    </div>

                    <div className="status-history-container">
                        <table className="approvals-table status-history-table">
                            <thead>
                                <tr>
                                    <th>تاریخ</th>
                                    <th>شرح وضعیت</th>
                                    <th style={{ textAlign: 'center', width: '120px' }}>عملیات</th>
                                </tr>
                            </thead>
                            <tbody>
                                {history.length === 0 ? (
                                    <tr><td colSpan={3} style={{textAlign: 'center', padding: '24px'}}>هیچ سابقه‌ی وضعیتی ثبت نشده است.</td></tr>
                                ) : (
                                    history.sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime()).map(entry => (
                                        <tr key={entry.id}>
                                            <td>{new Date(entry.date).toLocaleDateString('fa-IR')}</td>
                                            <td>{entry.description}</td>
                                            <td className="actions-cell">
                                                <span className="action-icon" title="ویرایش" onClick={() => handleEditEntry(entry)}><EditIcon /></span>
                                                <span className="action-icon" title="حذف" onClick={() => handleDeleteEntry(entry.id)}><DeleteIcon /></span>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}

export const VisitModal = ({ isOpen, onClose, approval, currentUser, users, onOpenHistory, onSaveAndSendPlan }: {
    isOpen: boolean;
    onClose: () => void;
    approval: Approval | null;
    currentUser: User | null;
    users: User[];
    onOpenHistory: (history: VisitHistoryEntry[], title: string) => void;
    onSaveAndSendPlan: (approvalId: number, allPlans: VisitPlanEntry[], planIdToSend: number) => void;
}) => {
    const [plans, setPlans] = useState<VisitPlanEntry[]>([]);
    const [editingPlan, setEditingPlan] = useState<Partial<VisitPlanEntry> | null>(null);

    const teamMembersOptions = useMemo(() => users.map(u => ({ value: u.id!, label: u.fullName })), [users]);

    useEffect(() => {
        if (isOpen && approval) {
            setPlans(approval.visitData.plans || []);
            setEditingPlan(null);
        }
    }, [isOpen, approval]);

    if (!isOpen || !approval || !currentUser) return null;

    const handleStartAddNew = () => {
        setEditingPlan({
            id: -Date.now(),
            description: '',
            date: new Date().toISOString().split('T')[0],
            location: '',
            contactPerson: '',
            team: [],
            status: 'draft',
            history: [],
        });
    };

    const handleEdit = (plan: VisitPlanEntry) => {
        setEditingPlan({ ...plan });
    };

    const handleDelete = (planId: number) => {
        if (window.confirm('آیا از حذف این برنامه بازدید اطمینان دارید؟')) {
            setPlans(prev => prev.filter(p => p.id !== planId));
        }
    };
    
    const handleCancelEdit = () => {
        setEditingPlan(null);
    };

    const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setEditingPlan(prev => prev ? { ...prev, [name]: value } : null);
    };

    const handleTeamChange = (selectedIds: number[]) => {
        const selectedTeam = users.filter(u => selectedIds.includes(u.id!)).map(u => ({ id: u.id!, fullName: u.fullName }));
        setEditingPlan(prev => prev ? { ...prev, team: selectedTeam } : null);
    };
    
    const handleSavePlan = () => {
        if (!editingPlan || !editingPlan.description) {
            alert('لطفاً شرح بازدید را وارد کنید.');
            return;
        }

        const isNew = editingPlan.id! < 0;
        
        const finalPlan: VisitPlanEntry = {
            id: isNew ? Date.now() : editingPlan.id!,
            description: editingPlan.description || '',
            date: editingPlan.date || new Date().toISOString().split('T')[0],
            location: editingPlan.location || '',
            contactPerson: editingPlan.contactPerson || '',
            team: editingPlan.team || [],
            status: editingPlan.status || 'draft',
            history: editingPlan.history || [],
        };
        
        if (isNew) {
            setPlans(prev => [...prev, finalPlan]);
        } else {
            setPlans(prev => prev.map(p => p.id === finalPlan.id ? finalPlan : p));
        }
        setEditingPlan(null);
    };

    const handleSendForApproval = (planId: number) => {
        onSaveAndSendPlan(approval.id!, plans, planId);
    };

    return (
        <div className="modal-backdrop">
            <div className="modal-content visit-modal-content">
                <div className="modal-header">
                    <h2>مدیریت بازدید برای مصوبه: {approval.title}</h2>
                    <button onClick={onClose} className="modal-close-btn" aria-label="بستن"><CloseIcon /></button>
                </div>
                <div className="modal-body">
                    {!editingPlan && (
                        <div className="table-toolbar" style={{ justifyContent: 'flex-start', marginBottom: 0 }}>
                            <button onClick={handleStartAddNew} className="add-button"><AddIcon /> افزودن برنامه بازدید</button>
                        </div>
                    )}
                    {editingPlan && (
                        <div className="visit-form-container">
                            <h3>{editingPlan.id! < 0 ? 'افزودن برنامه جدید' : 'ویرایش برنامه'}</h3>
                            <div className="visit-form-grid">
                                <div className="form-group" style={{ gridColumn: '1 / -1' }}><label>شرح بازدید</label><input type="text" name="description" value={editingPlan.description || ''} onChange={handleFormChange} /></div>
                                <div className="form-group"><label>تاریخ بازدید</label><input type="date" name="date" value={editingPlan.date || ''} onChange={handleFormChange} /></div>
                                <div className="form-group"><label>محل بازدید</label><input type="text" name="location" value={editingPlan.location || ''} onChange={handleFormChange} /></div>
                                <div className="form-group"><label>هماهنگ کننده</label>
                                    <select name="contactPerson" value={editingPlan.contactPerson || ''} onChange={handleFormChange}>
                                        <option value="">انتخاب کنید...</option>
                                        {users.map(u => <option key={u.id} value={u.fullName}>{u.fullName}</option>)}
                                    </select>
                                </div>
                                <div className="form-group" style={{ gridColumn: '1 / -1' }}><label>تیم بازدیدکنندگان</label>
                                    <MultiSelectCheckbox
                                        options={teamMembersOptions}
                                        selectedValues={(editingPlan.team || []).map(t => t.id)}
                                        onChange={handleTeamChange}
                                    />
                                </div>
                            </div>
                            <div className="form-actions" style={{ paddingTop: '16px', justifyContent: 'flex-start' }}>
                                <button onClick={handleSavePlan} className="save-button">ذخیره</button>
                                <button onClick={handleCancelEdit} className="cancel-button">انصراف</button>
                            </div>
                        </div>
                    )}

                    <div className="visit-plan-container">
                        <div className="status-history-container">
                            <table className="approvals-table status-history-table">
                                <thead><tr><th>شرح بازدید</th><th>تاریخ</th><th>محل</th><th>هماهنگ کننده</th><th>بازدیدکنندگان</th><th>وضعیت</th><th style={{width: '200px', textAlign: 'center'}}>عملیات</th></tr></thead>
                                <tbody>
                                    {plans.length === 0 ? (
                                        <tr><td colSpan={7} style={{textAlign: 'center', padding: '24px'}}>هیچ برنامه‌ای ثبت نشده است.</td></tr>
                                    ) : plans.map(p => (
                                        <tr key={p.id}>
                                            <td>{p.description}</td>
                                            <td>{new Date(p.date).toLocaleDateString('fa-IR')}</td>
                                            <td>{p.location}</td>
                                            <td>{p.contactPerson}</td>
                                            <td>{(p.team || []).map(t => t.fullName).join(', ')}</td>
                                            <td>
                                                <span className={`visit-status-badge ${visitStatusDetails[p.status]?.colorClass || 'status-gray'}`}>{visitStatusDetails[p.status]?.text || p.status}</span>
                                            </td>
                                            <td className="actions-cell">
                                                {p.status === 'draft' && (
                                                  <>
                                                    <span className="action-icon" title="ویرایش" onClick={() => handleEdit(p)}><EditIcon /></span>
                                                    <span className="action-icon" title="حذف" onClick={() => handleDelete(p.id)}><DeleteIcon /></span>
                                                    <button className="send-button" onClick={() => handleSendForApproval(p.id)} title="ذخیره و ارسال برای تایید">
                                                      <SendIcon /> <span>ذخیره و ارسال</span>
                                                    </button>
                                                  </>
                                                )}
                                                {p.history.length > 0 && <span className="action-icon" title="مشاهده تاریخچه" onClick={() => onOpenHistory(p.history, `تاریخچه بازدید: ${p.description}`)}><HistoryIcon /></span>}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
                 <div className="form-actions" style={{padding: '16px 24px'}}>
                    <button onClick={onClose} className="cancel-button">بستن</button>
                </div>
            </div>
        </div>
    );
};

export const HistoryModal = ({ isOpen, onClose, history, title }: {
    isOpen: boolean;
    onClose: () => void;
    history: VisitHistoryEntry[] | null;
    title: string;
}) => {
    if (!isOpen || !history) return null;
    
    return (
        <div className="modal-backdrop">
            <div className="modal-content" style={{ maxWidth: '600px' }}>
                <div className="modal-header">
                    <h2>{title}</h2>
                    <button onClick={onClose} className="modal-close-btn" aria-label="بستن"><CloseIcon /></button>
                </div>
                <div className="modal-body" style={{ padding: '0' }}>
                     <div className="status-history-container" style={{ border: 'none', borderRadius: '0', flexGrow: '1' }}>
                        <table className="approvals-table status-history-table">
                            <thead>
                                <tr>
                                    <th>اقدام کننده</th>
                                    <th>شرح اقدام</th>
                                    <th>تاریخ و ساعت</th>
                                </tr>
                            </thead>
                            <tbody>
                                {history.length === 0 ? (
                                    <tr><td colSpan={3} style={{textAlign: 'center', padding: '24px'}}>هیچ سابقه‌ای ثبت نشده است.</td></tr>
                                ) : (
                                    history.slice().reverse().flatMap((entry, index) => {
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
                </div>
                 <div className="form-actions">
                    <button onClick={onClose} className="cancel-button">بستن</button>
                </div>
            </div>
        </div>
    );
};

export const AddReportForm = ({ isOpen, onClose, onSave, existingNumbers }: {
    isOpen: boolean;
    onClose: () => void;
    onSave: (data: { number: string; title: string; date: string }) => void;
    existingNumbers: string[];
}) => {
    const [number, setNumber] = useState('');
    const [title, setTitle] = useState('');
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
    const [error, setError] = useState('');
    
    useEffect(() => {
        if(isOpen) {
            setNumber('');
            setTitle('');
            setDate(new Date().toISOString().split('T')[0]);
            setError('');
        }
    }, [isOpen]);

    if (!isOpen) return null;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        if (!number.trim() || !title.trim()) {
            setError('شماره و عنوان گزارش الزامی است.');
            return;
        }
        if (existingNumbers.includes(number.trim())) {
            setError('این شماره گزارش قبلا استفاده شده است.');
            return;
        }
        onSave({ number: number.trim(), title: title.trim(), date });
    };

    return (
        <div className="modal-backdrop">
            <div className="modal-content" style={{ maxWidth: '500px' }}>
                <div className="modal-header">
                    <h2>افزودن گزارش جدید</h2>
                    <button onClick={onClose} className="modal-close-btn" aria-label="بستن"><CloseIcon /></button>
                </div>
                <form onSubmit={handleSubmit} className="approval-form">
                    {error && <p className="login-error" style={{ margin: '0 0 16px 0'}}>{error}</p>}
                     <div className="form-grid" style={{ gridTemplateColumns: '1fr' }}>
                        <div className="form-group">
                            <label htmlFor="report-number">شماره گزارش <span className="required-star">*</span></label>
                            <input type="text" id="report-number" value={number} onChange={e => setNumber(e.target.value)} required />
                        </div>
                        <div className="form-group">
                            <label htmlFor="report-title">عنوان گزارش <span className="required-star">*</span></label>
                            <input type="text" id="report-title" value={title} onChange={e => setTitle(e.target.value)} required />
                        </div>
                        <div className="form-group">
                            <label htmlFor="report-date">تاریخ گزارش <span className="required-star">*</span></label>
                            <input type="date" id="report-date" value={date} onChange={e => setDate(e.target.value)} required />
                        </div>
                    </div>
                    <div className="form-actions">
                        <button type="submit" className="save-button">ذخیره</button>
                        <button type="button" onClick={onClose} className="cancel-button">انصراف</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export const ReportsModal = ({ isOpen, onClose, approval, currentUser, onSave, onSendReport }: {
    isOpen: boolean;
    onClose: () => void;
    approval: Approval | null;
    currentUser: User | null;
    onSave: (updatedApproval: Approval) => void;
    onSendReport: (approvalId: number, reportId: number) => void;
}) => {
    const [view, setView] = useState<'index' | 'content'>('index');
    const [localApproval, setLocalApproval] = useState<Approval | null>(null);
    const [selectedReportId, setSelectedReportId] = useState<number | null>(null);
    const [isAddFormOpen, setIsAddFormOpen] = useState(false);

    useEffect(() => {
        if (isOpen && approval) {
            setLocalApproval(JSON.parse(JSON.stringify(approval)));
            setView('index');
            setSelectedReportId(null);
            setIsAddFormOpen(false);
        } else {
            setLocalApproval(null);
        }
    }, [isOpen, approval]);

    const handleOpenAddForm = () => {
        setIsAddFormOpen(true);
    };
    
    const handleSaveNewReport = (data: { number: string; title: string; date: string; }) => {
        if (!localApproval) return;
        const newReport: Report = {
            id: Date.now(),
            number: data.number,
            title: data.title,
            date: data.date,
            content: {
                ...JSON.parse(JSON.stringify(defaultReportsData)),
                investmentCosts: JSON.parse(JSON.stringify(initialInvestmentCosts)),
                approvedFacilities: JSON.parse(JSON.stringify(initialApprovedFacilities)),
                foreignFacilities: JSON.parse(JSON.stringify(initialForeignFacilities)),
                collaterals: JSON.parse(JSON.stringify(initialCollaterals)),
                buildingAndLandscaping: JSON.parse(JSON.stringify(initialBuildingAndLandscapingData)),
                installations: JSON.parse(JSON.stringify(initialInstallationsData)),
                machineryAndEquipment: JSON.parse(JSON.stringify(initialMachineryAndEquipmentData)),
                vehicles: JSON.parse(JSON.stringify(initialVehiclesData)),
            },
            status: 'draft',
            history: [],
        };
        const newReports = [...localApproval.reports, newReport];
        setLocalApproval({ ...localApproval, reports: newReports });
        setIsAddFormOpen(false);
    };

    const handleDeleteReport = (reportId: number) => {
        if (!localApproval) return;
        if (window.confirm('آیا از حذف این گزارش اطمینان دارید؟')) {
            const newReports = localApproval.reports.filter(r => r.id !== reportId);
            setLocalApproval({ ...localApproval, reports: newReports });
        }
    };

    const handleSelectReport = (reportId: number) => {
        setSelectedReportId(reportId);
        setView('content');
    };

    const handleUpdateReportContent = (reportId: number, updatedContent: any) => {
        if (!localApproval) return;
        const newReports = localApproval.reports.map(r => 
            r.id === reportId ? { ...r, content: updatedContent } : r
        );
        setLocalApproval({ ...localApproval, reports: newReports });
    };

    const handleFinalSaveAndClose = () => {
        onSave(localApproval!);
        onClose();
    };

    const handleSend = () => {
        if (!localApproval || !selectedReportId) return;
        onSave(localApproval);
        onSendReport(localApproval.id!, selectedReportId);
        onClose();
    };
    
    const handleReportMetadataChange = (reportId: number, field: 'title' | 'date' | 'number', value: string) => {
        if (!localApproval) return;
        const newReports = localApproval.reports.map(r =>
            r.id === reportId ? { ...r, [field]: value } : r
        );
        setLocalApproval({ ...localApproval, reports: newReports });
    };

    if (!isOpen || !localApproval) return null;

    const selectedReport = localApproval.reports.find(r => r.id === selectedReportId);

    return (
        <div className="modal-backdrop">
            <div className="modal-content reports-modal-content">
                <AddReportForm
                    isOpen={isAddFormOpen}
                    onClose={() => setIsAddFormOpen(false)}
                    onSave={handleSaveNewReport}
                    existingNumbers={localApproval.reports.map(r => r.number)}
                />
                {view === 'index' ? (
                    <>
                        <div className="modal-header">
                            <h2>فهرست گزارشات مصوبه: {localApproval.title}</h2>
                            <button onClick={onClose} className="modal-close-btn" aria-label="بستن"><CloseIcon /></button>
                        </div>
                        <div className="modal-body">
                            <div className="table-toolbar" style={{ justifyContent: 'flex-start', marginBottom: '16px' }}>
                                <button onClick={handleOpenAddForm} className="add-button"><AddIcon /> افزودن گزارش جدید</button>
                            </div>
                            <div className="table-container report-index-container">
                                <table className="approvals-table">
                                    <thead>
                                        <tr>
                                            <th>شماره گزارش</th>
                                            <th style={{width: '40%'}}>عنوان گزارش</th>
                                            <th>تاریخ ثبت</th>
                                            <th>وضعیت</th>
                                            <th style={{ textAlign: 'center' }}>عملیات</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {localApproval.reports.length === 0 ? (
                                            <tr><td colSpan={5} style={{ textAlign: 'center', padding: '24px' }}>هیچ گزارشی ثبت نشده است.</td></tr>
                                        ) : (
                                            localApproval.reports.map(report => (
                                                <tr key={report.id}>
                                                    <td><input type="text" value={report.number} onChange={e => handleReportMetadataChange(report.id, 'number', e.target.value)} className="inline-edit-input" /></td>
                                                    <td><input type="text" value={report.title} onChange={e => handleReportMetadataChange(report.id, 'title', e.target.value)} className="inline-edit-input" /></td>
                                                    <td><input type="date" value={report.date} onChange={e => handleReportMetadataChange(report.id, 'date', e.target.value)} className="inline-edit-input" /></td>
                                                    <td><span className={`visit-status-badge ${reportStatusDetails[report.status].colorClass}`}>{reportStatusDetails[report.status].text}</span></td>
                                                    <td className="actions-cell">
                                                        <span className="action-icon" title="مشاهده محتوا" onClick={() => handleSelectReport(report.id)}><TasksIcon /></span>
                                                        {report.status === 'draft' && <span className="action-icon" title="حذف گزارش" onClick={() => handleDeleteReport(report.id)}><DeleteIcon /></span>}
                                                    </td>
                                                </tr>
                                            ))
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                        <div className="form-actions">
                            <button className="save-button" onClick={handleFinalSaveAndClose}>ذخیره و بستن</button>
                            <button className="cancel-button" onClick={onClose}>انصراف</button>
                        </div>
                    </>
                ) : (
                    selectedReport && <ReportContentComponent
                        approval={localApproval}
                        report={selectedReport}
                        onUpdateContent={(updatedContent) => handleUpdateReportContent(selectedReport.id, updatedContent)}
                        onSend={handleSend}
                        onBack={() => setView('index')}
                    />
                )}
            </div>
        </div>
    );
};

export const ActionConfirmationModal = ({ isOpen, onClose, onConfirm, title, actionText, actionType }: {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: (notes: string) => void;
    title: string;
    actionText: string;
    actionType: 'approve' | 'reject';
}) => {
    const [notes, setNotes] = useState('');

    useEffect(() => {
        if(isOpen) setNotes('');
    }, [isOpen]);

    if (!isOpen) return null;

    const handleConfirm = () => {
        onConfirm(notes);
    };

    const buttonClass = actionType === 'approve' ? 'approve-btn' : 'reject-btn';

    return (
        <div className="modal-backdrop">
            <div className="modal-content" style={{ maxWidth: '500px' }}>
                <div className="modal-header">
                    <h2>{title}</h2>
                    <button onClick={onClose} className="modal-close-btn" aria-label="بستن"><CloseIcon /></button>
                </div>
                <div className="modal-body">
                    <div className="form-group">
                        <label htmlFor="action-notes">یادداشت (اختیاری)</label>
                        <textarea
                            id="action-notes"
                            value={notes}
                            onChange={e => setNotes(e.target.value)}
                            className="action-notes-textarea"
                            rows={4}
                            placeholder="دلیل یا توضیحات خود را برای این اقدام وارد کنید..."
                            autoFocus
                        />
                    </div>
                </div>
                <div className="form-actions">
                    <button onClick={handleConfirm} className={buttonClass}>{actionText}</button>
                    <button type="button" onClick={onClose} className="cancel-button">انصراف</button>
                </div>
            </div>
        </div>
    );
};

export const DashboardResultsModal = ({ isOpen, data, title, onClose, onOpenWorkflowModal }: {
    isOpen: boolean;
    data: Approval[];
    title: string;
    onClose: () => void;
    onOpenWorkflowModal: (approvalId: number) => void;
}) => {
    if (!isOpen) return null;

    return (
        <div className="modal-backdrop">
            <div className="modal-content" style={{ maxWidth: '1200px', width: '90%', maxHeight: '80vh' }}>
                <div className="modal-header">
                    <h2>{title}</h2>
                    <button onClick={onClose} className="modal-close-btn" aria-label="بستن"><CloseIcon /></button>
                </div>
                <div className="modal-body" style={{ padding: 0, flexGrow: 1, minHeight: 0 }}>
                    <div className="table-container" style={{ border: 'none', boxShadow: 'none', borderRadius: 0, maxHeight: '100%' }}>
                        <table className="approvals-table">
                            <thead>
                                <tr>
                                    <th>ردیف</th>
                                    <th>شماره مصوبه</th>
                                    <th>عنوان مصوبه</th>
                                    <th>تاریخ مصوبه</th>
                                    <th>اداره امور</th>
                                    <th>نام شرکت</th>
                                    <th>محل اجرا</th>
                                    <th>کارشناس</th>
                                    <th style={{ textAlign: 'center' }}>عملیات</th>
                                </tr>
                            </thead>
                            <tbody>
                                {data.length === 0 ? (
                                    <tr><td colSpan={9} style={{ textAlign: 'center', padding: '24px' }}>هیچ موردی یافت نشد.</td></tr>
                                ) : data.map((item, index) => (
                                    <tr key={item.id}>
                                        <td>{index + 1}</td>
                                        <td>{item.number}</td>
                                        <td>{item.title}</td>
                                        <td>{new Date(item.date).toLocaleDateString('fa-IR')}</td>
                                        <td>{item.department}</td>
                                        <td>{item.company}</td>
                                        <td>{item.location}</td>
                                        <td>{item.expert}</td>
                                        <td className="actions-cell">
                                            <span className="action-icon" title="گردش کار" onClick={() => onOpenWorkflowModal(item.id!)}>
                                                <WorkflowIcon />
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
                <div className="form-actions">
                    <button type="button" onClick={onClose} className="cancel-button">بستن</button>
                </div>
            </div>
        </div>
    );
};

export const DashboardReportResultsModal = ({ isOpen, data, title, onClose, onOpenWorkflowModal }: {
    isOpen: boolean;
    data: DashboardReportInfo[];
    title: string;
    onClose: () => void;
    onOpenWorkflowModal: (approvalId: number) => void;
}) => {
    if (!isOpen) return null;

    return (
        <div className="modal-backdrop">
            <div className="modal-content" style={{ maxWidth: '1200px', width: '90%', maxHeight: '80vh' }}>
                <div className="modal-header">
                    <h2>{title}</h2>
                    <button onClick={onClose} className="modal-close-btn" aria-label="بستن"><CloseIcon /></button>
                </div>
                <div className="modal-body" style={{ padding: 0, flexGrow: 1, minHeight: 0 }}>
                    <div className="table-container" style={{ border: 'none', boxShadow: 'none', borderRadius: 0, maxHeight: '100%' }}>
                        <table className="approvals-table reports-results-table">
                            <thead>
                                <tr>
                                    <th>ردیف</th>
                                    <th>شماره مصوبه</th>
                                    <th>عنوان مصوبه</th>
                                    <th>شرکت</th>
                                    <th>عنوان گزارش</th>
                                    <th>وضعیت گزارش</th>
                                    <th>کارشناس</th>
                                    <th style={{ textAlign: 'center' }}>عملیات</th>
                                </tr>
                            </thead>
                            <tbody>
                                {data.length === 0 ? (
                                    <tr><td colSpan={8} style={{ textAlign: 'center', padding: '24px' }}>هیچ موردی یافت نشد.</td></tr>
                                ) : data.map((item, index) => (
                                    <tr key={`${item.approvalNumber}-${item.report.id}`}>
                                        <td>{index + 1}</td>
                                        <td>{item.approvalNumber}</td>
                                        <td>{item.approvalTitle}</td>
                                        <td>{item.company}</td>
                                        <td>{item.report.title}</td>
                                        <td>
                                            <span className={`visit-status-badge ${reportStatusDetails[item.report.status].colorClass}`}>
                                                {reportStatusDetails[item.report.status].text}
                                            </span>
                                        </td>
                                        <td>{item.expert}</td>
                                        <td className="actions-cell">
                                            <span className="action-icon" title="گردش کار" onClick={() => onOpenWorkflowModal(item.approvalId)}>
                                                <WorkflowIcon />
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
                <div className="form-actions">
                    <button type="button" onClick={onClose} className="cancel-button">بستن</button>
                </div>
            </div>
        </div>
    );
};

export const WorkflowTimelineModal = ({ isOpen, onClose, approval }: {
    isOpen: boolean;
    onClose: () => void;
    approval: Approval | null;
}) => {
    const { approvalRegistrationEvents, visitEvents, reportEvents } = useMemo(() => {
        if (!approval) return { approvalRegistrationEvents: [], visitEvents: [], reportEvents: [] };

        const approvalRegistrationEvents: any[] = [];
        const visitEvents: any[] = [];
        const reportEvents: any[] = [];

        // --- Section 1: Approval & Letter Number ---
        approvalRegistrationEvents.push({
            id: `approval-date-${approval.id}`,
            timestamp: new Date(approval.date).toISOString(),
            type: 'approval',
            icon: <ListIcon />,
            colorClass: 'status-blue',
            title: 'تاریخ مصوبه',
            description: `مصوبه در تاریخ ${new Date(approval.date).toLocaleDateString('fa-IR')} تصویب شد.`,
        });

        const firstStatus = (approval.statusHistory || []).slice().sort((a,b) => new Date(a.date).getTime() - new Date(b.date).getTime())[0];
        if (firstStatus) {
            approvalRegistrationEvents.push({
                id: `approval-reg-date-${approval.id}`,
                timestamp: new Date(firstStatus.date).toISOString(),
                type: 'approval',
                icon: <StatusIcon />,
                colorClass: 'status-blue',
                title: 'تاریخ ثبت مصوبه',
                description: `مصوبه برای اولین بار در تاریخ ${new Date(firstStatus.date).toLocaleDateString('fa-IR')} در سامانه ثبت شد.`,
            });
        }
        
        if (approval.letterNumber) {
            const lastStatus = (approval.statusHistory || []).slice().sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime())[0];
            const letterDate = lastStatus ? new Date(lastStatus.date) : new Date(approval.date);
            approvalRegistrationEvents.push({
                id: `approval-letter-date-${approval.id}`,
                timestamp: letterDate.toISOString(),
                type: 'approval',
                icon: <EditIcon />,
                colorClass: 'status-blue',
                title: 'تاریخ ثبت شماره نامه',
                description: `شماره نامه ${approval.letterNumber} در تاریخ ${letterDate.toLocaleDateString('fa-IR')} ثبت شد.`,
            });
        }

        // --- Section 2: Visits ---
        (approval.visitData?.plans || []).forEach(plan => {
            (plan.history || []).forEach(h => {
                let colorClass = 'status-orange';
                if (h.action.includes('رد')) colorClass = 'status-red';
                if (h.action.includes('تصویب')) colorClass = 'status-green';
                visitEvents.push({
                    id: `visit-${h.timestamp}-${h.action}`,
                    timestamp: h.timestamp,
                    type: 'visit',
                    icon: <VisitIcon />,
                    colorClass: colorClass,
                    title: `برنامه بازدید: ${plan.description}`,
                    description: h.action,
                    notes: h.notes,
                    actor: h.actorFullName
                });
            });
        });

        // --- Section 3: Reports ---
        (approval.reports || []).forEach(report => {
            (report.history || []).forEach(h => {
                let colorClass = 'status-green';
                if (h.action.includes('رد')) colorClass = 'status-red';
                if (h.action.includes('تایید')) colorClass = 'status-orange';
                if (h.action.includes('ارسال')) colorClass = 'status-blue';
                reportEvents.push({
                    id: `report-${h.timestamp}-${h.action}`,
                    timestamp: h.timestamp,
                    type: 'report',
                    icon: <ReportsIcon />,
                    colorClass: colorClass,
                    title: `گزارش: ${report.title}`,
                    description: h.action,
                    notes: h.notes,
                    actor: h.actorFullName
                });
            });
        });

        const sorter = (a: any, b: any) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime();
        approvalRegistrationEvents.sort(sorter);
        visitEvents.sort(sorter);
        reportEvents.sort(sorter);

        return { approvalRegistrationEvents, visitEvents, reportEvents };
    }, [approval]);
    
    const renderableItems = useMemo(() => {
        const items = [];
        if(approvalRegistrationEvents.length > 0) {
            items.push({ type: 'header', title: 'ثبت مصوبه و شماره نامه', id: 'header-1' });
            items.push(...approvalRegistrationEvents);
        }
        if(visitEvents.length > 0) {
            items.push({ type: 'header', title: 'ثبت بازدید', id: 'header-2' });
            items.push(...visitEvents);
        }
        if(reportEvents.length > 0) {
            items.push({ type: 'header', title: 'پیگیری گزارشات', id: 'header-3' });
            items.push(...reportEvents);
        }
        return items;
    }, [approvalRegistrationEvents, visitEvents, reportEvents]);


    if (!isOpen || !approval) return null;
    
    const renderEventItem = (event: any) => (
        <div key={event.id} className="timeline-item">
            <div className="timeline-icon-wrapper">
                <div className={`timeline-icon ${event.colorClass}`}>
                    {event.icon}
                </div>
            </div>
            <div className={`timeline-content-wrapper ${event.type}-content`}>
                <div className="timeline-header">
                    <span className="timeline-title">{event.title}</span>
                    <span className="timeline-timestamp">{new Date(event.timestamp).toLocaleString('fa-IR')}</span>
                </div>
                <div className="timeline-body">
                     {event.actor && <p><strong>اقدام کننده:</strong> {event.actor}</p>}
                    <p>{event.description}</p>
                    {event.notes && <div className="timeline-notes"><strong>یادداشت:</strong> {event.notes}</div>}
                </div>
            </div>
        </div>
    );

    return (
        <div className="modal-backdrop">
            <div className="modal-content workflow-modal-content">
                <div className="modal-header">
                    <h2>گردش کار مصوبه: {approval.title}</h2>
                    <button onClick={onClose} className="modal-close-btn" aria-label="بستن"><CloseIcon /></button>
                </div>
                <div className="modal-body workflow-timeline-container">
                    {renderableItems.length === 0 ? (
                        <div className="placeholder-view" style={{height: 'auto', padding: '40px 0'}}>
                            <p>هیچ رویدادی در گردش کار این مصوبه ثبت نشده است.</p>
                        </div>
                    ) : (
                        renderableItems.map((item: any) => {
                            if (item.type === 'header') {
                                return <h3 key={item.id} className="timeline-section-header">{item.title}</h3>
                            }
                            return renderEventItem(item);
                        })
                    )}
                </div>
                <div className="form-actions">
                    <button className="cancel-button" onClick={onClose}>بستن</button>
                </div>
            </div>
        </div>
    );
};