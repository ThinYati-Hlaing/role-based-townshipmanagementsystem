 
 
 type CashReceiveAttachmentIds = {
    name: any;
    id: number;
    image_url: string;
    mimetype: string;
    created_by: {
        id: number;
        name: string;
    };
}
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
   attachments: CashReceiveAttachmentIds[],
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
    remark: any;
    current_page: number,
    data: CashReceiveType[],
    per_page: number,
    total_items: number,
    total_page: number,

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
type CashRemitType = {
  has_cash_remittance_update: boolean;
  cash_remittance: any;
  id: number,
  name: string,
  township_id: {
    id: number,
    name: string
  },
  total_amount: number,
  date: string,
  remarks: string,
  cash_receive_ids: [
    {
      customer_id: {
        id: number,
        name: string,
        type_id: {
          id: number,
          name: string
        }
      }
      amount: number
    }
  ],
  state: string,
  created_by_id: {
    id: number,
    name: string,
    user_role: {
      id: number,
      name: string
    }
  },
  }


type CashRemitResType = {
  receipt_id: any;
  current_page: number,
  data: CashRemitType[],
  per_page: number,
  total_items: number,
  total_page: number,
}

type CashRemitDetailsType = {
  id: number,
  name: string,
  township_id: {
    id: number,
    name: string
  },
  cash_receive_ids:[
    {
       id: number,
    name: string,
    customer_id: {
      id: number,
      name: string,
      type_id: {
        id: number,
        name: string
      }
    },
    amount: number
    }
  ],
  total_amount: number,
  remark: string,
  created_by_id:{
    id: number,
    name: string,
    user_role: {
      id: number,
      name: string
    }
  },
  approved_by: {
    id: boolean,
    name: string
  },
  approval_reason: boolean,
  state: string,
  attachments: [],
  payment_receipts: [
    {
      id: number,
      receipt_data: string,
      payment_type: {
        id: number,
        name: string
      },
      amount: number
    }
  ]
}

type CashPaymentType = {
  id: number,
  type_name: string
}