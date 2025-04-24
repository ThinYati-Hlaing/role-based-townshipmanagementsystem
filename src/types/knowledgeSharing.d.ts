import { string } from "zod";

type KnowledgeListsType = {
    id: number;
    title: string;
    description: string;
    date: string;
    attachment_ids: string[];
    created_by: {
        id: number;
        name: string;
    };
}

type KnowledgeListsResType = {
    current_page: number;
    per_page: number;
    total_pages: number;
    total_items: number;
    data : KnowledgeListsType[]
 }

 type KnowledgeListsDetailType = {
    id: number;
    discussion_id: number;
    title: string;
    description: string;
    created_date: string;
    created_by: {
        id: number;
        name: string;
    };
    attachment_ids: string[];
 }

type KnowledgeListsCreateType = {
    title: string;
    knowledge_sharing_id: number;
    message: string;
}

type KnowledgeListsUpdateType = {
    success: boolean;
    error_code: string;
    message: string;
}

type KnowledgeListsDeleteType = {
    success: boolean;
    id: number; 
    message: string;
}








  