import { CheckInOutApproval } from '@/components/CheckInOutApproval/CheckInOutApproval';

type CheckInOutApproval = {
    id: number;
    employee:{
        id:number;
        name:string;
        user_role: {
         id: number;
         name: string;
        };
    };
    task: {
        id: number;
        name: string;
    };
    customer: {
        id: number;
        name: string;
    };
    type: string;
    time: string;
    with_approval: boolean;
    approval_status: string;
    latitude: number;
    longitude: number;
    reason_type: {
        id: number;
        name: string;
    }
}
type CheckInOutApprovalResType = {
    per_page : number;
    month : number;
    year : number;
    with_approval: boolean;
    my_attendance : boolean;
    approval_status: string;
    employee_id: number;
    township_id: number;
    data : CheckInOutApproval[];
    current_page: number;
    total_pages: number;
    total_items: number;
}
type CustomerLocation = {
    id: number;
    title: string;
    address: string;
    latitude: number | undefined;
    longitude: number | undefined;
    village: string;
    village_group: string;
    geofencing_radius: number;
}
type CheckInOutApprovalType = {
    id:number;
    employee: {
        id: number;
        name: string;
        user_role: {
            id: number;
            name: string;
        },
    },
    task: {
        id: number;
        name: string;
    },
    customer: {
        id: number;
        name: string;
    },
    customer_location: CustomerLocation[];
    type: string;
    time: string;
    with_approval: boolean;
    approval_status: string;
    latitude: number | undefined;
    longitude: number | undefined;
    reason_type:{
        id: number;
        name: string;
    },
    reason: string;
    approval_reason: string;
}
type CheckInOutApprovalParams = {
    township_id?: number | null;
    approval_status?: string;
    my_attendance?: boolean;
    employee_id?: number;
    page_no?: number;
    per_page?: number;
    total_pages?: number;
    month?: number;
    year?: number;
    with_approval?: boolean;
}
