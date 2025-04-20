type EmployeeListType = {
    id: number;
    name: string;
    image: string;
    phone: string;
    mobile: string;
    position: string;
    contact: string;
    action: string;  
    viber_ph_no: string;
    user_role: {
        id: number;
        name : string
    };
    township: {
        id : number;
        name : string
    };
    state: {
        id : number;
        name : string
    };
 }
 type EmployeeListResType = {
    current_page: number;
    per_page: number;
    total_pages: number;
    total_items: number;
    data : EmployeeListType[]
 }


 type EmployeeListDetailResType = {
    id : number;
    name : string;
    image : string;
    user_role: {
        id : number;
        name : string
    };
    phone : string;
    viber : string;
    email : string;
    address : string;
    resign_date : string;
    history : []
 }
 type EmployeeResignedListType = {
    id: number;
    employee: string;
    image: string;
    phone: string;
    resigned_date : string
 }

 type EmployeeResignedListResType = {
    current_page: number;
    per_page: number;
    total_pages: number;
    total_items: number;
    data : EmployeeResignedListType[]
 }
