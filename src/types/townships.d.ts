type TownshipType = {
  id: number;
  township: string;
  state: {
    id: number;
    state: string;
  };
};
type StateResType = {
  id: number;
  name: string;
  townships: {
    id: number;
    name: string;
  }[];
}[];

type TownshipResType = {
  current_page: number;
  per_page: number;
  total_pages: number;
  total_items: number;
  data: TownshipType[];
};

type TownshipDetailType = {
  id: number;
  name: string;
  update: {
    my_task: boolean;
    team_task: boolean;
    maintenance_approval: boolean;
    check_in_out_approval: boolean;
    cash_collection: boolean;
    cash_remittacnce: boolean;
    has_any_updates: boolean;
  };
};
