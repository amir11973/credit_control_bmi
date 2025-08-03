

import { Approval, ReportStatus, ReportsData, User, VisitStatus, InvestmentCostItem, ApprovedFacilityItem, ForeignFacilityItem, CollateralItem, BuildingAndLandscapingData, BuildingCostItem, BuildingDetailItem, InstallationsData, InstallationCostItem, InstallationDetailItem, MachineryAndEquipmentData, MachineryCostItem, MachineryDetailItem, VehiclesData, VehicleCostItem, VehicleDetailItem } from './types';

export const visitStatusDetails: Record<VisitStatus, { text: string; colorClass: string }> = {
    'draft': { text: 'پیش‌نویس', colorClass: 'status-gray' },
    'pending_vp': { text: 'منتظر تایید معاون', colorClass: 'status-orange' },
    'pending_president': { text: 'منتظر تصویب ریاست', colorClass: 'status-blue' },
    'approved': { text: 'تصویب شده', colorClass: 'status-green' },
    'rejected_vp': { text: 'رد شده (معاون)', colorClass: 'status-red' },
    'rejected_president': { text: 'رد شده (ریاست)', colorClass: 'status-red' },
};

export const reportStatusDetails: Record<ReportStatus, { text: string; colorClass: string }> = {
    'draft': { text: 'پیش‌نویس', colorClass: 'status-gray' },
    'pending_vp': { text: 'منتظر تایید معاون', colorClass: 'status-orange' },
    'pending_president': { text: 'منتظر تصویب ریاست', colorClass: 'status-blue' },
    'approved': { text: 'تصویب شده', colorClass: 'status-green' },
    'rejected_vp': { text: 'رد شده (معاون)', colorClass: 'status-red' },
    'rejected_president': { text: 'رد شده (ریاست)', colorClass: 'status-red' },
};

export const iranProvinces = [
    'آذربایجان شرقی', 'آذربایجان غربی', 'اردبیل', 'اصفهان', 'البرز', 'ایلام', 'بوشهر', 'تهران',
    'چهارمحال و بختیاری', 'خراسان جنوبی', 'خراسان رضوی', 'خراسان شمالی', 'خوزستان', 'زنجان', 'سمنان',
    'سیستان و بلوچستان', 'فارس', 'قزوین', 'قم', 'کردستان', 'کرمان', 'کرمانشاه', 'کهگیلویه و بویراحمد',
    'گلستان', 'گیلان', 'لرستان', 'مازندران', 'مرکزی', 'هرمزگان', 'همدان', 'یزد'
];

export const provinceCoordinates: { [key: string]: { lat: number; lng: number } } = {
    'آذربایجان شرقی': { lat: 38.08, lng: 46.29 },
    'آذربایجان غربی': { lat: 37.55, lng: 45.07 },
    'اردبیل': { lat: 38.24, lng: 48.29 },
    'اصفهان': { lat: 32.65, lng: 51.66 },
    'البرز': { lat: 35.83, lng: 50.96 },
    'ایلام': { lat: 33.63, lng: 46.42 },
    'بوشهر': { lat: 28.92, lng: 50.82 },
    'تهران': { lat: 35.72, lng: 51.39 },
    'چهارمحال و بختیاری': { lat: 32.32, lng: 50.85 },
    'خراسان جنوبی': { lat: 32.86, lng: 59.22 },
    'خراسان رضوی': { lat: 36.31, lng: 59.56 },
    'خراسان شمالی': { lat: 37.47, lng: 57.33 },
    'خوزستان': { lat: 31.32, lng: 48.69 },
    'زنجان': { lat: 36.67, lng: 48.48 },
    'سمنان': { lat: 35.57, lng: 53.39 },
    'سیستان و بلوچستان': { lat: 29.49, lng: 60.86 },
    'فارس': { lat: 29.61, lng: 52.53 },
    'قزوین': { lat: 36.27, lng: 50.00 },
    'قم': { lat: 34.64, lng: 50.87 },
    'کردستان': { lat: 35.31, lng: 46.99 },
    'کرمان': { lat: 30.28, lng: 57.07 },
    'کرمانشاه': { lat: 34.31, lng: 47.06 },
    'کهگیلویه و بویراحمد': { lat: 30.66, lng: 51.59 },
    'گلستان': { lat: 36.83, lng: 54.43 },
    'گیلان': { lat: 37.28, lng: 49.58 },
    'لرستان': { lat: 33.48, lng: 48.35 },
    'مازندران': { lat: 36.56, lng: 53.05 },
    'مرکزی': { lat: 34.09, lng: 49.68 },
    'هرمزگان': { lat: 27.18, lng: 56.27 },
    'همدان': { lat: 34.79, lng: 48.51 },
    'یزد': { lat: 31.89, lng: 54.36 },
};


const investmentCostNumericFields = {
    completed_bank_rial: 0,
    completed_bank_equivalent: 0,
    completed_applicant: 0,
    required_bank_prev_rial: 0,
    required_bank_prev_equivalent: 0,
    required_bank_new_rial: 0,
    required_bank_new_equivalent: 0,
    required_applicant: 0,
};

export const initialInvestmentCosts: InvestmentCostItem[] = [
    { id: 1, name: '۱- ساختمان و محوطه سازی', ...investmentCostNumericFields },
    { id: 2, name: '۲- تاسیسات داخلی', ...investmentCostNumericFields },
    { id: 3, name: '۳- تاسیسات خارجی', ...investmentCostNumericFields },
    { id: 4, name: 'جمع تاسیسات', isSummary: true, ...investmentCostNumericFields },
    { id: 5, name: '۴- ماشین آلات و تجهیزات داخلی', ...investmentCostNumericFields },
    { id: 6, name: '۵- ماشین آلات و تجهیزات خارجی', ...investmentCostNumericFields },
    { id: 7, name: 'جمع ماشین آلات و تجهیزات', isSummary: true, ...investmentCostNumericFields },
    { id: 8, name: '۶- وسایط نقلیه', ...investmentCostNumericFields },
    { id: 9, name: 'جمع كل', isGrandTotal: true, ...investmentCostNumericFields },
];

const approvedFacilityNumericFields = {
    approved_rial_previous: 0,
    approved_rial_new: 0,
    approved_forex_rial_previous: 0,
    approved_forex_rial_new: 0,
    paid_rial: 0,
    paid_forex_rial_equivalent: 0,
};

const approvedFacilityDateFields = {
    date_first_payment: '',
    date_due: '',
};

export const initialApprovedFacilities: ApprovedFacilityItem[] = [
    { id: 1, name: '۱- ساختمان و محوطه سازی', ...approvedFacilityNumericFields, ...approvedFacilityDateFields },
    { id: 2, name: '۲- تاسیسات داخلی', ...approvedFacilityNumericFields, ...approvedFacilityDateFields },
    { id: 3, name: '۳- تاسیسات خارجی', ...approvedFacilityNumericFields, ...approvedFacilityDateFields },
    { id: 4, name: 'جمع تاسیسات', isSummary: true, ...approvedFacilityNumericFields, ...approvedFacilityDateFields },
    { id: 5, name: '۴- ماشین آلات و تجهیزات داخلی', ...approvedFacilityNumericFields, ...approvedFacilityDateFields },
    { id: 6, name: '۵- ماشین آلات و تجهیزات خارجی', ...approvedFacilityNumericFields, ...approvedFacilityDateFields },
    { id: 7, name: 'جمع ماشین آلات و تجهیزات', isSummary: true, ...approvedFacilityNumericFields, ...approvedFacilityDateFields },
    { id: 8, name: '۶- وسایط نقلیه', ...approvedFacilityNumericFields, ...approvedFacilityDateFields },
    { id: 9, name: 'جمع كل', isGrandTotal: true, ...approvedFacilityNumericFields, ...approvedFacilityDateFields },
];

export const initialForeignFacilities: ForeignFacilityItem[] = [
    { id: 1, sectionName: '', currencyType: '', approvedAmount: 0, conversionRate: 0, rialEquivalentInVisit: 0 },
    { id: 2, sectionName: '', currencyType: '', approvedAmount: 0, conversionRate: 0, rialEquivalentInVisit: 0 },
    { id: 3, sectionName: '', currencyType: '', approvedAmount: 0, conversionRate: 0, rialEquivalentInVisit: 0 },
    { id: 4, sectionName: '', currencyType: '', approvedAmount: 0, conversionRate: 0, rialEquivalentInVisit: 0 },
];

export const initialCollaterals: CollateralItem[] = [
    { id: 1, type: '', amount: 0 },
    { id: 2, type: '', amount: 0 },
    { id: 3, type: '', amount: 0 },
    { id: 4, type: '', amount: 0 },
    { id: 5, type: '', amount: 0 },
    { id: 6, type: '', amount: 0 },
];

export const initialBuildingCostItems: BuildingCostItem[] = Array.from({ length: 5 }, (_, i) => ({
    id: i + 1,
    description: '',
    specifications: '',
    actual_completed: 0,
    actual_required: 0,
    plan_completed: 0,
    plan_required: 0,
}));

export const initialBuildingDetailItems: BuildingDetailItem[] = Array.from({ length: 5 }, (_, i) => ({
    id: i + 1,
    description: '',
    plan_specifications: '',
    actual_physical_description: '',
    discrepancy_description: '',
    discrepancy_compliance: '',
}));

export const initialBuildingAndLandscapingData: BuildingAndLandscapingData = {
    costs: JSON.parse(JSON.stringify(initialBuildingCostItems)),
    costExplanation: '',
    details: JSON.parse(JSON.stringify(initialBuildingDetailItems)),
    changeReasons: '',
};

export const initialInstallationCostItems: InstallationCostItem[] = [
    ...Array.from({ length: 3 }, (_, i) => ({
        id: i + 1,
        type: 'internal' as 'internal' | 'external',
        description: '', specifications: '', actual_completed: 0, actual_required: 0, plan_completed: 0, plan_required: 0,
    })),
    ...Array.from({ length: 2 }, (_, i) => ({
        id: i + 4,
        type: 'external' as 'internal' | 'external',
        description: '', specifications: '', actual_completed: 0, actual_required: 0, plan_completed: 0, plan_required: 0,
    })),
];

export const initialInstallationDetailItems: InstallationDetailItem[] = [
    ...Array.from({ length: 5 }, (_, i) => ({
        id: i + 1,
        type: 'internal' as 'internal' | 'external',
        description: '', plan_specifications: '', actual_physical_description: '', discrepancy_description: '', discrepancy_compliance: '' as '' | 'تطبیق' | 'عدم تطبیق' | 'مورد ندارد',
    })),
    ...Array.from({ length: 1 }, (_, i) => ({
        id: i + 6,
        type: 'external' as 'internal' | 'external',
        description: '', plan_specifications: '', actual_physical_description: '', discrepancy_description: '', discrepancy_compliance: '' as '' | 'تطبیق' | 'عدم تطبیق' | 'مورد ندارد',
    })),
];

export const initialInstallationsData: InstallationsData = {
    costs: JSON.parse(JSON.stringify(initialInstallationCostItems)),
    details: JSON.parse(JSON.stringify(initialInstallationDetailItems)),
    internalFundUsageExplanation: '',
    externalFundUsageExplanation: '',
    internalDetailsExplanation: '',
    externalDetailsExplanation: '',
};

export const initialMachineryCostItems: MachineryCostItem[] = [
    ...Array.from({ length: 5 }, (_, i) => ({
        id: i + 1,
        type: 'internal' as 'internal' | 'external',
        description: '', specifications: '', actual_completed: 0, actual_required: 0, plan_completed: 0, plan_required: 0,
    })),
    ...Array.from({ length: 1 }, (_, i) => ({
        id: i + 6,
        type: 'external' as 'internal' | 'external',
        description: '', specifications: '', actual_completed: 0, actual_required: 0, plan_completed: 0, plan_required: 0,
    })),
];

export const initialMachineryDetailItems: MachineryDetailItem[] = [
    ...Array.from({ length: 5 }, (_, i) => ({
        id: i + 1,
        type: 'internal' as 'internal' | 'external',
        description: '', plan_specifications: '', actual_physical_description: '', discrepancy_description: '', discrepancy_compliance: '' as '' | 'تطبیق' | 'عدم تطبیق' | 'مورد ندارد',
    })),
    ...Array.from({ length: 1 }, (_, i) => ({
        id: i + 6,
        type: 'external' as 'internal' | 'external',
        description: '', plan_specifications: '', actual_physical_description: '', discrepancy_description: '', discrepancy_compliance: '' as '' | 'تطبیق' | 'عدم تطبیق' | 'مورد ندارد',
    })),
];


export const initialMachineryAndEquipmentData: MachineryAndEquipmentData = {
    costs: JSON.parse(JSON.stringify(initialMachineryCostItems)),
    details: JSON.parse(JSON.stringify(initialMachineryDetailItems)),
    internalFundUsageExplanation: '',
    externalFundUsageExplanation: '',
    internalChangeReasons: '',
    externalChangeReasons: '',
};

export const initialVehicleCostItems: VehicleCostItem[] = Array.from({ length: 5 }, (_, i) => ({
    id: i + 1,
    description: '',
    specifications: '',
    actual_completed: 0,
    actual_required: 0,
    plan_completed: 0,
    plan_required: 0,
}));

export const initialVehicleDetailItems: VehicleDetailItem[] = Array.from({ length: 5 }, (_, i) => ({
    id: i + 1,
    description: '',
    plan_specifications: '',
    actual_physical_description: '',
    discrepancy_description: '',
    discrepancy_compliance: '',
}));

export const initialVehiclesData: VehiclesData = {
    costs: JSON.parse(JSON.stringify(initialVehicleCostItems)),
    costExplanation: '',
    details: JSON.parse(JSON.stringify(initialVehicleDetailItems)),
    changeReasons: '',
};


export const defaultReportsData: ReportsData = { 
    wbsItems: [], 
    expertReports: [], 
    images: [], 
    textReport: '', 
    investmentCosts: [], 
    approvedFacilities: [], 
    foreignFacilities: [], 
    collaterals: [],
    buildingAndLandscaping: JSON.parse(JSON.stringify(initialBuildingAndLandscapingData)),
    installations: JSON.parse(JSON.stringify(initialInstallationsData)),
    machineryAndEquipment: JSON.parse(JSON.stringify(initialMachineryAndEquipmentData)),
    vehicles: JSON.parse(JSON.stringify(initialVehiclesData)),
};

export const mockApprovalsData: Approval[] = [
    { 
        id: 1, 
        number: '98-101', 
        title: 'افزایش سقف اعتبار', 
        date: '2024-07-05', 
        type: 'در گردش (کوتاه مدت)', 
        amount: 5000000000, 
        department: 'اداره امور 1', 
        company: 'شرکت 1',
        location: 'تهران',
        expert: 'کاربر شماره یک', 
        vicePresident: 'کاربر شماره دو', 
        president: 'رییس کل', 
        letterNumber: '123/456', 
        statusHistory: [
            { id: 101, date: '2024-07-04', description: 'بررسی اولیه انجام شد.' },
            { id: 102, date: '2024-07-05', description: 'مصوبه ثبت شد.' },
        ], 
        visitData: {
            plans: [{
                id: 201,
                description: 'بازدید از خط تولید جدید',
                date: '2024-07-10',
                location: 'محل کارخانه شرکت 1',
                contactPerson: 'مدیر تولید',
                team: [{ id: 2, fullName: 'کاربر شماره یک' }, { id: 4, fullName: 'کاربر شماره سه' }],
                status: 'approved',
                history: [
                    { actorFullName: 'کاربر شماره یک', action: 'ارسال برای تایید', timestamp: '2024-07-06T10:00:00Z' },
                    { actorFullName: 'کاربر شماره دو', action: 'تایید شد', timestamp: '2024-07-07T11:00:00Z', notes: 'موافق است.' },
                    { actorFullName: 'رییس کل', action: 'تصویب شد', timestamp: '2024-07-08T15:00:00Z' },
                ]
            }]
        }, 
        reports: [{
            id: 301,
            number: 'G-98-101-01',
            title: 'گزارش ارزیابی ریسک',
            date: '2024-07-15',
            status: 'approved',
            history: [
                { actorFullName: 'کاربر شماره یک', action: 'ارسال گزارش برای تایید', timestamp: '2024-07-16T10:00:00Z' },
                { actorFullName: 'کاربر شماره دو', action: 'تایید گزارش', timestamp: '2024-07-17T11:00:00Z' },
                { actorFullName: 'رییس کل', action: 'تصویب گزارش', timestamp: '2024-07-18T15:00:00Z', notes: 'گزارش کامل و جامع است.' },
            ],
            content: {
                wbsItems: [
                    { id: 1001, parentId: null, name: 'فاز ۱: تحقیق و توسعه', weight: 10, startDate: '2024-07-20', endDate: '2024-08-20', actualProgress: 100 },
                    { id: 1002, parentId: 1001, name: 'تحلیل بازار', weight: 10, startDate: '2024-07-20', endDate: '2024-07-30', actualProgress: 100 },
                    { id: 1003, parentId: null, name: 'فاز ۲: تولید', weight: 90, startDate: '2024-08-21', endDate: '2024-09-30', actualProgress: 50 },
                ],
                expertReports: [{ id: 2001, title: 'تحلیل فنی پروژه', date: '2024-07-14', file: null, fileName: 'technical_analysis.pdf' }],
                images: [{ id: 3001, title: 'نمای کارخانه', file: null, fileName: 'factory_view.jpg' }],
                textReport: 'بر اساس بازدیدهای انجام شده و گزارشات کارشناسی، ریسک اعتباری در سطح قابل قبول ارزیابی می‌گردد. پیشنهاد می‌شود با افزایش سقف اعتبار موافقت گردد.',
                investmentCosts: JSON.parse(JSON.stringify(initialInvestmentCosts)),
                approvedFacilities: JSON.parse(JSON.stringify(initialApprovedFacilities)),
                foreignFacilities: JSON.parse(JSON.stringify(initialForeignFacilities)),
                collaterals: JSON.parse(JSON.stringify(initialCollaterals)),
                buildingAndLandscaping: JSON.parse(JSON.stringify(initialBuildingAndLandscapingData)),
                installations: JSON.parse(JSON.stringify(initialInstallationsData)),
                machineryAndEquipment: JSON.parse(JSON.stringify(initialMachineryAndEquipmentData)),
                vehicles: JSON.parse(JSON.stringify(initialVehiclesData)),
            }
        }] 
    },
    { 
        id: 2, 
        number: '98-102', 
        title: 'تسهیلات جدید', 
        date: '2024-07-02', 
        type: 'ثابت (بلند مدت)', 
        amount: 12000000000, 
        department: 'اداره امور 9', 
        company: 'شرکت 2', 
        location: 'اصفهان',
        expert: 'کاربر شماره چهار', 
        vicePresident: 'کاربر شماره دو', 
        president: 'رییس کل', 
        letterNumber: '', 
        statusHistory: [], 
        visitData: {
            plans: [{
                id: 202,
                description: 'بازدید از پروژه عمرانی',
                date: '2024-07-25',
                location: 'سایت پروژه شرکت 2',
                contactPerson: 'مدیر پروژه',
                team: [{ id: 6, fullName: 'کاربر شماره چهار' }],
                status: 'pending_vp',
                history: [
                    { actorFullName: 'کاربر شماره چهار', action: 'ارسال برای تایید', timestamp: '2024-07-22T09:00:00Z', notes: 'لطفا برنامه بازدید را بررسی و تایید فرمایید.' }
                ]
            }]
        }, 
        reports: [{
            id: 303,
            number: 'G-98-102-01',
            title: 'گزارش امکان سنجی تسهیلات',
            date: '2024-07-20',
            status: 'draft',
            history: [],
            content: {
                wbsItems: [
                    { id: 1301, parentId: null, name: 'فاز ۱: مطالعات', weight: 40, startDate: '2024-07-22', endDate: '2024-08-10', actualProgress: 15 },
                    { id: 1302, parentId: null, name: 'فاز ۲: طراحی', weight: 60, startDate: '2024-08-11', endDate: '2024-09-20', actualProgress: 0 },
                ],
                expertReports: [{ id: 2301, title: 'مطالعه بازار', date: '2024-07-19', file: null, fileName: 'market_study.xlsx' }],
                images: [{ id: 3301, title: 'دیاگرام اولیه', file: null, fileName: 'diagram.png' }],
                textReport: 'گزارش اولیه امکان سنجی برای پروژه جدید در حال تهیه است.',
                investmentCosts: JSON.parse(JSON.stringify(initialInvestmentCosts)),
                approvedFacilities: JSON.parse(JSON.stringify(initialApprovedFacilities)),
                foreignFacilities: JSON.parse(JSON.stringify(initialForeignFacilities)),
                collaterals: JSON.parse(JSON.stringify(initialCollaterals)),
                buildingAndLandscaping: JSON.parse(JSON.stringify(initialBuildingAndLandscapingData)),
                installations: JSON.parse(JSON.stringify(initialInstallationsData)),
                machineryAndEquipment: JSON.parse(JSON.stringify(initialMachineryAndEquipmentData)),
                vehicles: JSON.parse(JSON.stringify(initialVehiclesData)),
            }
        }]
    },
    { 
        id: 3, 
        number: '99-001', 
        title: 'تضمین نامه بانکی', 
        date: '2024-06-17', 
        type: 'در گردش (کوتاه مدت)', 
        amount: 750000000, 
        department: 'اداره امور 2', 
        company: 'شرکت 3', 
        location: 'فارس',
        expert: 'کاربر شماره پنج', 
        vicePresident: 'کاربر شماره دو', 
        president: 'رییس کل', 
        letterNumber: '123/789', 
        statusHistory: [], 
        visitData: { plans: [] }, 
        reports: [{
            id: 302,
            number: 'G-99-001-01',
            title: 'گزارش پیشرفت پروژه',
            date: '2024-08-01',
            status: 'pending_president',
            history: [
                 { actorFullName: 'کاربر شماره پنج', action: 'ارسال گزارش برای تایید', timestamp: '2024-08-02T10:00:00Z' },
                 { actorFullName: 'کاربر شماره دو', action: 'تایید گزارش', timestamp: '2024-08-03T11:00:00Z', notes: 'موافقت شد، جهت تصویب نهایی به ریاست ارجاع می‌گردد.' }
            ],
            content: {
                wbsItems: [
                    { id: 1101, parentId: null, name: 'بررسی اولیه', weight: 30, startDate: '2024-07-25', endDate: '2024-08-05', actualProgress: 100 },
                    { id: 1102, parentId: 1101, name: 'جمع‌آوری اسناد', weight: 10, startDate: '2024-07-25', endDate: '2024-07-30', actualProgress: 100 },
                    { id: 1103, parentId: null, name: 'ارزیابی نهایی', weight: 70, startDate: '2024-08-06', endDate: '2024-08-20', actualProgress: 75 },
                ],
                expertReports: [{ id: 2101, title: 'گزارش اعتبارسنجی اولیه', date: '2024-07-31', file: null, fileName: 'credit_check.pdf' }],
                images: [{ id: 3101, title: 'تصویر مدارک', file: null, fileName: 'documents.jpg' }],
                textReport: 'پروژه از نظر اعتباری بررسی شد و ریسک آن متوسط ارزیابی می‌گردد. ادامه فرآیند بلامانع است.',
                investmentCosts: JSON.parse(JSON.stringify(initialInvestmentCosts)),
                approvedFacilities: JSON.parse(JSON.stringify(initialApprovedFacilities)),
                foreignFacilities: JSON.parse(JSON.stringify(initialForeignFacilities)),
                collaterals: JSON.parse(JSON.stringify(initialCollaterals)),
                buildingAndLandscaping: JSON.parse(JSON.stringify(initialBuildingAndLandscapingData)),
                installations: JSON.parse(JSON.stringify(initialInstallationsData)),
                machineryAndEquipment: JSON.parse(JSON.stringify(initialMachineryAndEquipmentData)),
                vehicles: JSON.parse(JSON.stringify(initialVehiclesData)),
            }
        }]
    },
    { 
        id: 4, 
        number: '99-005', 
        title: 'تمدید قرارداد', 
        date: '2024-05-30', 
        type: 'ثابت (بلند مدت)', 
        amount: 2500000000, 
        department: 'اداره امور 3', 
        company: 'شرکت 2', 
        location: 'خراسان رضوی',
        expert: 'کاربر شماره سه', 
        vicePresident: 'کاربر شماره دو', 
        president: 'رییس کل', 
        letterNumber: '', 
        statusHistory: [], 
        visitData: { plans: [] }, 
        reports: [{
            id: 304,
            number: 'G-99-005-01',
            title: 'گزارش عملکرد دوره قبل',
            date: '2024-06-10',
            status: 'draft',
            history: [],
            content: {
                wbsItems: [
                     { id: 1401, parentId: null, name: 'تحلیل عملکرد مالی', weight: 50, startDate: '2024-06-01', endDate: '2024-06-05', actualProgress: 100 },
                     { id: 1402, parentId: null, name: 'بررسی تعهدات', weight: 50, startDate: '2024-06-06', endDate: '2024-06-10', actualProgress: 100 },
                ],
                expertReports: [{ id: 2401, title: 'صورت‌های مالی حسابرسی شده', date: '2024-06-02', file: null, fileName: 'audited_financials.pdf' }],
                images: [],
                textReport: 'عملکرد شرکت در دوره قرارداد قبلی رضایت‌بخش بوده و تمدید قرارداد پیشنهاد می‌شود.',
                investmentCosts: JSON.parse(JSON.stringify(initialInvestmentCosts)),
                approvedFacilities: JSON.parse(JSON.stringify(initialApprovedFacilities)),
                foreignFacilities: JSON.parse(JSON.stringify(initialForeignFacilities)),
                collaterals: JSON.parse(JSON.stringify(initialCollaterals)),
                buildingAndLandscaping: JSON.parse(JSON.stringify(initialBuildingAndLandscapingData)),
                installations: JSON.parse(JSON.stringify(initialInstallationsData)),
                machineryAndEquipment: JSON.parse(JSON.stringify(initialMachineryAndEquipmentData)),
                vehicles: JSON.parse(JSON.stringify(initialVehiclesData)),
            }
        }]
    },
    { 
        id: 5, 
        number: '99-012', 
        title: 'خرید دین', 
        date: '2024-05-09', 
        type: 'در گردش (کوتاه مدت)', 
        amount: 300000000, 
        department: 'اداره امور 1', 
        company: 'شرکت 1', 
        location: 'تهران',
        expert: 'کاربر شماره شش', 
        vicePresident: 'کاربر شماره دو', 
        president: 'رییس کل', 
        letterNumber: '', 
        statusHistory: [], 
        visitData: {
            plans: [{
                id: 205,
                description: 'بازدید از انبار',
                date: '2024-05-15',
                location: 'انبار مرکزی شرکت 1',
                contactPerson: 'مدیر انبار',
                team: [{ id: 8, fullName: 'کاربر شماره شش' }],
                status: 'draft',
                history: []
            }]
        }, 
        reports: []
    },
    { 
        id: 6, 
        number: '99-013', 
        title: 'وام خودرو', 
        date: '2024-05-11', 
        type: 'ثابت (بلند مدت)', 
        amount: 800000000, 
        department: 'اداره امور 10', 
        company: 'شرکت 3', 
        location: 'تهران',
        expert: 'کاربر شماره یک', 
        vicePresident: 'کاربر شماره دو', 
        president: 'رییس کل', 
        letterNumber: '123/111', 
        statusHistory: [], 
        visitData: { plans: [] },
        reports: [{
            id: 306,
            number: 'G-99-013-01',
            title: 'گزارش اعتبارسنجی',
            date: '2024-05-20',
            status: 'rejected_vp',
            history: [
                 { actorFullName: 'کاربر شماره یک', action: 'ارسال گزارش برای تایید', timestamp: '2024-05-21T10:00:00Z' },
                 { actorFullName: 'کاربر شماره دو', action: 'رد گزارش', timestamp: '2024-05-22T11:00:00Z', notes: 'اطلاعات ناقص است. لطفا تکمیل شود.' }
            ],
            content: {
                wbsItems: [
                    { id: 1201, parentId: null, name: 'تشکیل پرونده', weight: 100, startDate: '2024-05-12', endDate: '2024-05-18', actualProgress: 40 },
                ],
                expertReports: [{ id: 2201, title: 'استعلام اولیه', date: '2024-05-19', file: null, fileName: 'initial_inquiry.pdf' }],
                images: [],
                textReport: 'اطلاعات پرونده ناقص است و نیاز به مدارک تکمیلی دارد. به همین دلیل گزارش رد شد.',
                investmentCosts: JSON.parse(JSON.stringify(initialInvestmentCosts)),
                approvedFacilities: JSON.parse(JSON.stringify(initialApprovedFacilities)),
                foreignFacilities: JSON.parse(JSON.stringify(initialForeignFacilities)),
                collaterals: JSON.parse(JSON.stringify(initialCollaterals)),
                buildingAndLandscaping: JSON.parse(JSON.stringify(initialBuildingAndLandscapingData)),
                installations: JSON.parse(JSON.stringify(initialInstallationsData)),
                machineryAndEquipment: JSON.parse(JSON.stringify(initialMachineryAndEquipmentData)),
                vehicles: JSON.parse(JSON.stringify(initialVehiclesData)),
            }
        }]
    },
    { 
        id: 7, 
        number: '00-007', 
        title: 'سرمایه در گردش شرکت 3', 
        date: '2024-04-20', 
        type: 'در گردش (کوتاه مدت)', 
        amount: 1850000000, 
        department: 'اداره امور 2', 
        company: 'شرکت 3',
        location: 'آذربایجان شرقی',
        expert: 'کاربر شماره سه', 
        vicePresident: 'کاربر شماره دو', 
        president: 'رییس کل', 
        letterNumber: 'N-7', 
        statusHistory: [{ id: 71, date: '2024-04-20', description: 'مصوبه ثبت شد.' }], 
        visitData: { plans: [] }, 
        reports: [{
            id: 701, number: 'G-00-007-01', title: 'گزارش اولیه تسهیلات 7', date: '2024-04-20', status: 'draft', history: [],
            content: {
                wbsItems: [
                    { id: 7001, parentId: null, name: 'فاز اول', weight: 50, startDate: '2024-08-10', endDate: '2024-09-10', actualProgress: 70 },
                    { id: 7002, parentId: null, name: 'فاز دوم', weight: 50, startDate: '2024-09-11', endDate: '2024-10-11', actualProgress: 20 },
                ],
                ...defaultReportsData
            }
        }] 
    },
    { 
        id: 8, 
        number: '00-008', 
        title: 'تامین مواد اولیه شرکت 1', 
        date: '2024-04-10', 
        type: 'در گردش (کوتاه مدت)', 
        amount: 2100000000, 
        department: 'اداره امور 4', 
        company: 'شرکت 1',
        location: 'اصفهان',
        expert: 'کاربر شماره چهار', 
        vicePresident: 'کاربر شماره دو', 
        president: 'رییس کل', 
        letterNumber: 'N-8', 
        statusHistory: [{ id: 81, date: '2024-04-10', description: 'مصوبه ثبت شد.' }], 
        visitData: { plans: [] }, 
        reports: [{
            id: 801, number: 'G-00-008-01', title: 'گزارش اولیه تسهیلات 8', date: '2024-04-10', status: 'draft', history: [],
            content: {
                wbsItems: [
                    { id: 8001, parentId: null, name: 'بررسی نیازمندی', weight: 30, startDate: '2024-08-10', endDate: '2024-09-10', actualProgress: 95 },
                    { id: 8002, parentId: null, name: 'خرید', weight: 70, startDate: '2024-09-11', endDate: '2024-10-11', actualProgress: 40 },
                ],
                ...defaultReportsData
            }
        }] 
    },
    { 
        id: 9, 
        number: '00-009', 
        title: 'پروژه عمرانی شرکت 2', 
        date: '2024-03-31', 
        type: 'ثابت (بلند مدت)', 
        amount: 25000000000, 
        department: 'اداره امور 5', 
        company: 'شرکت 2',
        location: 'فارس',
        expert: 'کاربر شماره پنج', 
        vicePresident: 'کاربر شماره دو', 
        president: 'رییس کل', 
        letterNumber: 'N-9', 
        statusHistory: [{ id: 91, date: '2024-03-31', description: 'مصوبه ثبت شد.' }], 
        visitData: { plans: [] }, 
        reports: [{
            id: 901, number: 'G-00-009-01', title: 'گزارش اولیه پروژه 9', date: '2024-03-31', status: 'approved', history: [],
            content: {
                wbsItems: [
                    { id: 9001, parentId: null, name: 'تجهیز کارگاه', weight: 100, startDate: '2024-08-10', endDate: '2024-09-10', actualProgress: 88 },
                ],
                ...defaultReportsData
            }
        }] 
    },
    { 
        id: 10, 
        number: '00-010', 
        title: 'تسهیلات توسعه گردشگری', 
        date: '2024-03-21', 
        type: 'در گردش (کوتاه مدت)', 
        amount: 800000000, 
        department: 'اداره امور 6', 
        company: 'شرکت 3',
        location: 'گیلان',
        expert: 'کاربر شماره شش', 
        vicePresident: 'کاربر شماره دو', 
        president: 'رییس کل', 
        letterNumber: 'N-10', 
        statusHistory: [{ id: 101, date: '2024-03-21', description: 'مصوبه ثبت شد.' }], 
        visitData: { plans: [] }, 
        reports: [{
            id: 1001, number: 'G-00-010-01', title: 'گزارش اولیه پروژه 10', date: '2024-03-21', status: 'draft', history: [],
            content: {
                wbsItems: [
                    { id: 10001, parentId: null, name: 'فاز مطالعاتی', weight: 20, startDate: '2024-08-10', endDate: '2024-09-10', actualProgress: 100 },
                    { id: 10002, parentId: null, name: 'فاز اجرایی', weight: 80, startDate: '2024-09-11', endDate: '2024-10-11', actualProgress: 10 },
                ],
                ...defaultReportsData
            }
        }] 
    },
    { 
        id: 11, 
        number: '00-011', 
        title: 'وام برای شرکت 1', 
        date: '2024-03-11', 
        type: 'در گردش (کوتاه مدت)', 
        amount: 3200000000, 
        department: 'اداره امور 7', 
        company: 'شرکت 1',
        location: 'گیلان',
        expert: 'کاربر شماره یک', 
        vicePresident: 'کاربر شماره دو', 
        president: 'رییس کل', 
        letterNumber: 'N-11', 
        statusHistory: [{ id: 111, date: '2024-03-11', description: 'مصوبه ثبت شد.' }], 
        visitData: { plans: [] }, 
        reports: [{
            id: 1101, number: 'G-00-011-01', title: 'گزارش اولیه پروژه 11', date: '2024-03-11', status: 'rejected_vp', history: [],
            content: {
                wbsItems: [
                    { id: 11001, parentId: null, name: 'بررسی مدارک', weight: 60, startDate: '2024-08-10', endDate: '2024-09-10', actualProgress: 50 },
                    { id: 11002, parentId: null, name: 'اعتبارسنجی', weight: 40, startDate: '2024-09-11', endDate: '2024-10-11', actualProgress: 50 },
                ],
                ...defaultReportsData
            }
        }] 
    },
    { 
        id: 12, 
        number: '00-012', 
        title: 'تسهیلات کشاورزی شرکت 2', 
        date: '2024-03-01', 
        type: 'در گردش (کوتاه مدت)', 
        amount: 950000000, 
        department: 'اداره امور 8', 
        company: 'شرکت 2',
        location: 'گلستان',
        expert: 'کاربر شماره سه', 
        vicePresident: 'کاربر شماره دو', 
        president: 'رییس کل', 
        letterNumber: 'N-12', 
        statusHistory: [{ id: 121, date: '2024-03-01', description: 'مصوبه ثبت شد.' }], 
        visitData: { plans: [] }, 
        reports: [{
            id: 1201, number: 'G-00-012-01', title: 'گزارش اولیه پروژه 12', date: '2024-03-01', status: 'draft', history: [],
            content: {
                wbsItems: [
                    { id: 12001, parentId: null, name: 'خرید بذر', weight: 25, startDate: '2024-08-10', endDate: '2024-09-10', actualProgress: 30 },
                    { id: 12002, parentId: null, name: 'کاشت و داشت', weight: 75, startDate: '2024-09-11', endDate: '2024-10-11', actualProgress: 15 },
                ],
                ...defaultReportsData
            }
        }] 
    },
    { 
        id: 13, 
        number: '00-013', 
        title: 'تسهیلات شرکت 3', 
        date: '2024-02-20', 
        type: 'در گردش (کوتاه مدت)', 
        amount: 4800000000, 
        department: 'اداره امور 9', 
        company: 'شرکت 3',
        location: 'خراسان رضوی',
        expert: 'کاربر شماره چهار', 
        vicePresident: 'کاربر شماره دو', 
        president: 'رییس کل', 
        letterNumber: 'N-13', 
        statusHistory: [{ id: 131, date: '2024-02-20', description: 'مصوبه ثبت شد.' }], 
        visitData: { plans: [] }, 
        reports: [{
            id: 1301, number: 'G-00-013-01', title: 'گزارش اولیه پروژه 13', date: '2024-02-20', status: 'pending_president', history: [],
            content: {
                wbsItems: [
                    { id: 13001, parentId: null, name: 'فاز اول', weight: 15, startDate: '2024-08-10', endDate: '2024-09-10', actualProgress: 100 },
                    { id: 13002, parentId: null, name: 'فاز دوم', weight: 85, startDate: '2024-09-11', endDate: '2024-10-11', actualProgress: 60 },
                ],
                ...defaultReportsData
            }
        }] 
    },
    { 
        id: 14, 
        number: '00-014', 
        title: 'تسهیلات شرکت 1', 
        date: '2024-02-10', 
        type: 'در گردش (کوتاه مدت)', 
        amount: 1100000000, 
        department: 'اداره امور 3', 
        company: 'شرکت 1',
        location: 'خراسان جنوبی',
        expert: 'کاربر شماره پنج', 
        vicePresident: 'کاربر شماره دو', 
        president: 'رییس کل', 
        letterNumber: 'N-14', 
        statusHistory: [{ id: 141, date: '2024-02-10', description: 'مصوبه ثبت شد.' }], 
        visitData: { plans: [] }, 
        reports: [{
            id: 1401, number: 'G-00-014-01', title: 'گزارش اولیه پروژه 14', date: '2024-02-10', status: 'draft', history: [],
            content: {
                wbsItems: [
                    { id: 14001, parentId: null, name: 'برآورد هزینه', weight: 33, startDate: '2024-08-10', endDate: '2024-09-10', actualProgress: 100 },
                    { id: 14002, parentId: null, name: 'اجرا', weight: 67, startDate: '2024-09-11', endDate: '2024-10-11', actualProgress: 25 },
                ],
                ...defaultReportsData
            }
        }] 
    },
    { 
        id: 15, 
        number: '00-015', 
        title: 'پروژه نساجی شرکت 2', 
        date: '2024-01-31', 
        type: 'در گردش (کوتاه مدت)', 
        amount: 600000000, 
        department: 'اداره امور 1', 
        company: 'شرکت 2',
        location: 'اصفهان',
        expert: 'کاربر شماره شش', 
        vicePresident: 'کاربر شماره دو', 
        president: 'رییس کل', 
        letterNumber: 'N-15', 
        statusHistory: [{ id: 151, date: '2024-01-31', description: 'مصوبه ثبت شد.' }], 
        visitData: { plans: [] }, 
        reports: [{
            id: 1501, number: 'G-00-015-01', title: 'گزارش اولیه پروژه 15', date: '2024-01-31', status: 'draft', history: [],
            content: {
                wbsItems: [
                    { id: 15001, parentId: null, name: 'خرید نخ', weight: 50, startDate: '2024-08-10', endDate: '2024-09-10', actualProgress: 100 },
                    { id: 15002, parentId: null, name: 'تولید', weight: 50, startDate: '2024-09-11', endDate: '2024-10-11', actualProgress: 90 },
                ],
                ...defaultReportsData
            }
        }] 
    },
    { 
        id: 16, 
        number: '00-016', 
        title: 'تسهیلات معدنی شرکت 3', 
        date: '2024-01-21', 
        type: 'در گردش (کوتاه مدت)', 
        amount: 7800000000, 
        department: 'اداره امور 11', 
        company: 'شرکت 3',
        location: 'کرمان',
        expert: 'کاربر شماره یک', 
        vicePresident: 'کاربر شماره دو', 
        president: 'رییس کل', 
        letterNumber: 'N-16', 
        statusHistory: [{ id: 161, date: '2024-01-21', description: 'مصوبه ثبت شد.' }], 
        visitData: { plans: [] }, 
        reports: [{
            id: 1601, number: 'G-00-016-01', title: 'گزارش اولیه پروژه 16', date: '2024-01-21', status: 'approved', history: [],
            content: {
                wbsItems: [
                    { id: 16001, parentId: null, name: 'اکتشاف', weight: 45, startDate: '2024-08-10', endDate: '2024-09-10', actualProgress: 100 },
                    { id: 16002, parentId: null, name: 'استخراج', weight: 55, startDate: '2024-09-11', endDate: '2024-10-11', actualProgress: 80 },
                ],
                ...defaultReportsData
            }
        }] 
    },
    { 
        id: 17, 
        number: '00-017', 
        title: 'پروژه بازرگانی شرکت 1', 
        date: '2024-01-11', 
        type: 'در گردش (کوتاه مدت)', 
        amount: 2300000000, 
        department: 'اداره امور 4', 
        company: 'شرکت 1',
        location: 'کرمان',
        expert: 'کاربر شماره هفت', 
        vicePresident: 'کاربر شماره دو', 
        president: 'رییس کل', 
        letterNumber: 'N-17', 
        statusHistory: [{ id: 171, date: '2024-01-11', description: 'مصوبه ثبت شد.' }], 
        visitData: { plans: [] }, 
        reports: [{
            id: 1701, number: 'G-00-017-01', title: 'گزارش اولیه پروژه 17', date: '2024-01-11', status: 'draft', history: [],
            content: {
                wbsItems: [
                    { id: 17001, parentId: null, name: 'واردات کالا', weight: 100, startDate: '2024-08-10', endDate: '2024-09-10', actualProgress: 55 },
                ],
                ...defaultReportsData
            }
        }] 
    },
    { 
        id: 18, 
        number: '00-018', 
        title: 'احداث کارخانه جدید', 
        date: '2023-12-22', 
        type: 'ثابت (بلند مدت)', 
        amount: 35000000000, 
        department: 'اداره امور 6', 
        company: 'شرکت 2',
        location: 'هرمزگان',
        expert: 'کاربر شماره هشت', 
        vicePresident: 'کاربر شماره دو', 
        president: 'رییس کل', 
        letterNumber: 'N-18', 
        statusHistory: [{ id: 181, date: '2023-12-22', description: 'مصوبه ثبت شد.' }], 
        visitData: { plans: [] }, 
        reports: [{
            id: 1801, number: 'G-00-018-01', title: 'گزارش اولیه پروژه 18', date: '2023-12-22', status: 'approved', history: [],
            content: {
                wbsItems: [
                    { id: 18001, parentId: null, name: 'خرید زمین', weight: 20, startDate: '2024-08-10', endDate: '2024-09-10', actualProgress: 100 },
                    { id: 18002, parentId: null, name: 'ساخت سوله', weight: 30, startDate: '2024-09-11', endDate: '2024-10-11', actualProgress: 90 },
                    { id: 18003, parentId: null, name: 'خرید تجهیزات', weight: 50, startDate: '2024-10-12', endDate: '2024-11-12', actualProgress: 70 },
                ],
                ...defaultReportsData
            }
        }] 
    },
    { 
        id: 19, 
        number: '00-019', 
        title: 'پروژه پتروشیمی', 
        date: '2023-12-12', 
        type: 'ثابت (بلند مدت)', 
        amount: 80000000000, 
        department: 'اداره امور 12', 
        company: 'شرکت 3',
        location: 'خوزستان',
        expert: 'کاربر شماره نه', 
        vicePresident: 'کاربر شماره دو', 
        president: 'رییس کل', 
        letterNumber: 'N-19', 
        statusHistory: [{ id: 191, date: '2023-12-12', description: 'مصوبه ثبت شد.' }], 
        visitData: { plans: [] }, 
        reports: [{
            id: 1901, number: 'G-00-019-01', title: 'گزارش اولیه پروژه 19', date: '2023-12-12', status: 'draft', history: [],
            content: {
                wbsItems: [
                    { id: 19001, parentId: null, name: 'طراحی پایه', weight: 60, startDate: '2024-08-10', endDate: '2024-09-10', actualProgress: 100 },
                    { id: 19002, parentId: null, name: 'تامین مالی', weight: 40, startDate: '2024-09-11', endDate: '2024-10-11', actualProgress: 95 },
                ],
                ...defaultReportsData
            }
        }] 
    },
    { 
        id: 20, 
        number: '00-020', 
        title: 'پروژه فولاد', 
        date: '2023-12-02', 
        type: 'ثابت (بلند مدت)', 
        amount: 45000000000, 
        department: 'اداره امور 3', 
        company: 'شرکت 1',
        location: 'خوزستان',
        expert: 'کاربر شماره هفت', 
        vicePresident: 'کاربر شماره دو', 
        president: 'رییس کل', 
        letterNumber: 'N-20', 
        statusHistory: [{ id: 201, date: '2023-12-02', description: 'مصوبه ثبت شد.' }], 
        visitData: { plans: [] }, 
        reports: [{
            id: 2001, number: 'G-00-020-01', title: 'گزارش اولیه پروژه 20', date: '2023-12-02', status: 'pending_vp', history: [],
            content: {
                wbsItems: [
                    { id: 20001, parentId: null, name: 'مطالعات اولیه', weight: 10, startDate: '2024-08-10', endDate: '2024-09-10', actualProgress: 90 },
                    { id: 20002, parentId: null, name: 'فاز اجرایی', weight: 90, startDate: '2024-09-11', endDate: '2024-10-11', actualProgress: 40 },
                ],
                ...defaultReportsData
            }
        }] 
    }
];

export const userRoles = ['ادمین', 'معاون', 'ریاست', 'کارشناس', 'اداری'];

export const mockUsersData: User[] = [
    { id: 1, username: 'admin', fullName: 'مدیر سیستم', role: 'ادمین', password: 'admin' },
    { id: 2, username: 'user1', fullName: 'کاربر شماره یک', role: 'کارشناس', password: 'user1' },
    { id: 3, username: 'user2', fullName: 'کاربر شماره دو', role: 'معاون', password: 'user2' },
    { id: 4, username: 'user3', fullName: 'کاربر شماره سه', role: 'کارشناس', password: 'user3' },
    { id: 5, username: 'president', fullName: 'رییس کل', role: 'ریاست', password: 'president' },
    { id: 6, username: 'user4', fullName: 'کاربر شماره چهار', role: 'کارشناس', password: 'user4' },
    { id: 7, username: 'user5', fullName: 'کاربر شماره پنج', role: 'کارشناس', password: 'user5' },
    { id: 8, username: 'user6', fullName: 'کاربر شماره شش', role: 'کارشناس', password: 'user6' },
    { id: 9, username: 'user7', fullName: 'کاربر شماره هفت', role: 'کارشناس', password: 'user7' },
    { id: 10, username: 'user8', fullName: 'کاربر شماره هشت', role: 'کارشناس', password: 'user8' },
    { id: 11, username: 'user9', fullName: 'کاربر شماره نه', role: 'کارشناس', password: 'user9' },
];

export const approvalTypes = ['در گردش (کوتاه مدت)', 'ثابت (بلند مدت)'];
export const departments = ['اداره امور 1', 'اداره امور 2', 'اداره امور 3', 'اداره امور 4', 'اداره امور 5', 'اداره امور 6', 'اداره امور 7', 'اداره امور 8', 'اداره امور 9', 'اداره امور 10', 'اداره امور 11', 'اداره امور 12'];
export const companies = ['شرکت 1', 'شرکت 2', 'شرکت 3'];