


export type VisitStatus = 'draft' | 'pending_vp' | 'pending_president' | 'approved' | 'rejected_vp' | 'rejected_president';
export type ReportStatus = 'draft' | 'pending_vp' | 'pending_president' | 'approved' | 'rejected_vp' | 'rejected_president';

export interface StatusEntry {
    id: number;
    date: string;
    description: string;
}

export interface VisitingTeamMember {
    id: number; // user id
    fullName: string;
}

export interface VisitHistoryEntry {
    actorFullName: string;
    action: string;
    timestamp: string;
    notes?: string;
}

export interface VisitPlanEntry {
    id: number;
    description: string;
    date: string;
    location: string;
    contactPerson: string;
    team: VisitingTeamMember[];
    status: VisitStatus;
    history: VisitHistoryEntry[];
}

export interface VisitData {
    plans: VisitPlanEntry[];
}

export interface WBSItem {
    id: number;
    parentId: number | null;
    name: string;
    weight: number;
    startDate: string;
    endDate: string;
    actualProgress: number; // Stored value
}

export interface ExpertReportItem {
    id:number;
    title: string;
    date: string;
    file: File | null;
    fileName:string;
}

export interface ImageItem {
    id: number;
    title: string;
    file: File | null;
    fileName: string;
}

export interface InvestmentCostItem {
    id: number;
    name: string;
    isSummary?: boolean;
    isGrandTotal?: boolean;
    
    // Input fields for data entry
    completed_bank_rial: number;
    completed_bank_equivalent: number;
    completed_applicant: number;
    
    required_bank_prev_rial: number;
    required_bank_prev_equivalent: number;
    
    required_bank_new_rial: number;
    required_bank_new_equivalent: number;
    
    required_applicant: number;
}

export interface ApprovedFacilityItem {
    id: number;
    name: string;
    isSummary?: boolean;
    isGrandTotal?: boolean;

    // Inputs
    approved_rial_previous: number;
    approved_rial_new: number;
    approved_forex_rial_previous: number;
    approved_forex_rial_new: number;
    paid_rial: number;
    paid_forex_rial_equivalent: number;
    date_first_payment: string;
    date_due: string;
}

export interface ForeignFacilityItem {
    id: number;
    sectionName: string;
    currencyType: string;
    approvedAmount: number;
    conversionRate: number;
    rialEquivalentInVisit: number;
}

export interface CollateralItem {
    id: number;
    type: string;
    amount: number;
}

export interface BuildingCostItem {
    id: number;
    description: string;
    specifications: string;
    actual_completed: number;
    actual_required: number;
    plan_completed: number;
    plan_required: number;
}

export interface BuildingDetailItem {
    id: number;
    description: string;
    plan_specifications: string;
    actual_physical_description: string;
    discrepancy_description: string;
    discrepancy_compliance: 'تطبیق' | 'عدم تطبیق' | 'مورد ندارد' | '';
}

export interface BuildingAndLandscapingData {
    costs: BuildingCostItem[];
    costExplanation: string;
    details: BuildingDetailItem[];
    changeReasons: string;
}

export interface InstallationCostItem {
    id: number;
    type: 'internal' | 'external';
    description: string;
    specifications: string;
    actual_completed: number;
    actual_required: number;
    plan_completed: number;
    plan_required: number;
}

export interface InstallationDetailItem {
    id: number;
    type: 'internal' | 'external';
    description: string;
    plan_specifications: string;
    actual_physical_description: string;
    discrepancy_description: string;
    discrepancy_compliance: 'تطبیق' | 'عدم تطبیق' | 'مورد ندارد' | '';
}

export interface InstallationsData {
    costs: InstallationCostItem[];
    details: InstallationDetailItem[];
    internalFundUsageExplanation: string;
    externalFundUsageExplanation: string;
    internalDetailsExplanation: string;
    externalDetailsExplanation: string;
}

export interface MachineryCostItem {
    id: number;
    type: 'internal' | 'external';
    description: string;
    specifications: string;
    actual_completed: number;
    actual_required: number;
    plan_completed: number;
    plan_required: number;
}

export interface MachineryDetailItem {
    id: number;
    type: 'internal' | 'external';
    description: string;
    plan_specifications: string;
    actual_physical_description: string;
    discrepancy_description: string;
    discrepancy_compliance: 'تطبیق' | 'عدم تطبیق' | 'مورد ندارد' | '';
}

export interface MachineryAndEquipmentData {
    costs: MachineryCostItem[];
    details: MachineryDetailItem[];
    internalFundUsageExplanation: string;
    externalFundUsageExplanation: string;
    internalChangeReasons: string;
    externalChangeReasons: string;
}

export interface VehicleCostItem {
    id: number;
    description: string;
    specifications: string;
    actual_completed: number;
    actual_required: number;
    plan_completed: number;
    plan_required: number;
}

export interface VehicleDetailItem {
    id: number;
    description: string;
    plan_specifications: string;
    actual_physical_description: string;
    discrepancy_description: string;
    discrepancy_compliance: 'تطبیق' | 'عدم تطبیق' | 'مورد ندارد' | '';
}

export interface VehiclesData {
    costs: VehicleCostItem[];
    costExplanation: string;
    details: VehicleDetailItem[];
    changeReasons: string;
}


export interface ReportsData {
    wbsItems: WBSItem[];
    expertReports: ExpertReportItem[];
    images: ImageItem[];
    textReport: string;
    investmentCosts: InvestmentCostItem[];
    approvedFacilities: ApprovedFacilityItem[];
    foreignFacilities: ForeignFacilityItem[];
    collaterals: CollateralItem[];
    buildingAndLandscaping: BuildingAndLandscapingData;
    installations: InstallationsData;
    machineryAndEquipment: MachineryAndEquipmentData;
    vehicles: VehiclesData;
}

export interface Report {
    id: number;
    number: string;
    title: string;
    date: string;
    content: ReportsData;
    status: ReportStatus;
    history: VisitHistoryEntry[];
}

export interface Approval {
    id?: number;
    number: string;
    title: string;
    date: string;
    type: string;
    amount: number;
    department: string;
    company: string;
    location: string;
    expert: string;
    vicePresident?: string;
    president?: string;
    letterNumber?: string;
    statusHistory: StatusEntry[];
    visitData: VisitData;
    reports: Report[];
}

export interface User {
    id?: number;
    username: string;
    fullName: string;
    role: string;
    password?: string;
}

export interface Task {
    id: number;
    approvalId: number;
    approvalNumber: string;
    approvalTitle: string;
    approvalType: string;
    department: string;
    company: string;
    expertFullName: string;
    letterNumber: string;
}

export interface CartableVisitPlanItem {
    approvalId: number;
    approvalNumber: string;
    approvalTitle: string;
    company: string;
    plan: VisitPlanEntry;
    vicePresident: string;
    president: string;
}

export interface CartableReportItem {
    approvalId: number;
    approvalNumber: string;
    approvalTitle: string;
    company: string;
    report: Report;
    vicePresident: string;
    president: string;
}

export interface DashboardReportInfo {
  report: Report;
  approvalId: number;
  approvalNumber: string;
  approvalTitle: string;
  company: string;
  expert: string;
}