import { string } from "zod";

type KnowledgeAttachmentIds = {
    name: any;
    id: number;
    image_url: string;
    mimetype: string;
    created_by: {
        id: number;
        name: string;
    };
}
type KnowledgeListsType = {
    has_sharing_update: boolean;
    id: number;
    title: string;
    description: string;
    date: string;
    attachment_ids:KnowledgeAttachmentIds[];
    create_date: string;
    created_by: {
        id: number;
        name: string;
    };
}

type KnowledgeListsResType = {
    current_page: number;
    per_page: number;
    total_page: number;
    total_items: number;
    data : KnowledgeListsType[]
 }

 type KnowledgeListsDetailType = {
    id: number;
    discussion_id: number;
    title: string;
    description: string;
    create_date: string;
    created_by: {
        id: number;
        name: string;
    };
    attachment_ids:KnowledgeAttachmentIds[];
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








  