 type CashReceiveType  = {
   id: number,
   name: string,
   township_id : {
    id: number,
    name: string
   },
   customer_id: {
    id: number,
    name: string,
    type_id: {
        id: number,
        name: string
    }
   },
   amount: number,
   date: string,
   remark: string,
   can_edit: boolean,
   can_delete: boolean,
   created_by_id: {
    id: number,
    name: string,
    user_role: {
        id: number,
        name: string
    }
   }

 }
 
 type CashReceiveResType = {
    current_page: number,
    data: CashReceiveType[],
    per_page: number,
    total_items: number,
    total_pages: number,

 }

type CashReceiveDetailsType = {
  id: number,
  name: string,
  customer_id: {
    id: number,
    name: string,
    type_id : {
      id: number,
      name: string
    }
  },
  township_id: {
    id: number,
    name: string
  },
  amount: number,
  attachments: [],
  receive_date: string,
  remark: string

}