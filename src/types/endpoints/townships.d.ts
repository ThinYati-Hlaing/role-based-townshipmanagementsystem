 type TownshipType = {
    id: number;
    township: string;
    state: {
        id: number;
        state: string
    }
 }
 type TownshipResType = {
    current_page: number;
    per_page: number;
    total_pages: number;
    total_items: number;
    data : TownshipType[]
 }