type EmployeeListType = {
    id: number;
    name: string;
    image: string;
    phone: string;
    mobile: string;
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
    state:{
        id : number;
        name : string

    };
    employee: {
      id: number;
      name: string;
      position: string;
      phone: string;
    }
    
 }
 type EmployeeListResType = {
    current_page: number;
    per_page: number;
    total_pages: number;
    total_items: number;
    data : EmployeeListType[];
    }



 type EmployeeListDetailResType = {
   id : number;
   name : string;
   image : string;
   total_pages: number;
   total_items:number;
    user_role: {
        id : number;
        name : string
    };
    township: {
      id: number;
      name : string
    };
    phone : string;
    viber : string;
    email : string;
    address : string;
    resign_date : string;   
    is_resigned: boolean;
    history : []
 }

 type EmployeeDataDetailsType = {
    id: number;
    name: string;
    phone: string;
    mobile: string;
    email: string;
    user_role: {
        id: number;
        name: string;
    };
    township: {
        id: number;
        name: string;
    };
    state: {
        id: number;
        name: string;
    };
 }
 type EmployeeDataType = {
    id: number;
    name: string;
    state: string;
    township: string;
    employee: EmployeeDataDetailsType[];
  };


 type EmployeeResignedListType = {
    id: number;
    employee: string;
    name: string;
    user_role:{
         id: number;
         name: string;
    };
      township: {
         id: number;
         name: string;
      };
      state: {
         id: number;
         name: string;
      };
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

 type EmployeeDataDetailsType = {
   id: number;
   name: string;
   position: string;
   phone: string;
   mobile: string;
   email: string;
   user_role: {
     id: number;
     name: string;
   };
   township: {
     id: number;
     name: string;
   };
   state: {
     id: number;
     name: string;
   };
 };
 
