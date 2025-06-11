export interface User {
  _id: number | string;
  name: string;
  image?: string;
}
export interface Attachment {
  id: number | string;
  mimetype: string;
  image_url: string;
}

export interface Message {
  _id: number | string;
  text: "text" | "photo" | "video" | "audio" | "file";
  text?: string;
  image?: string;
  video?: string;
  pdf?: string;
  createdAt: string;
  user: User;
  attachment_ids?: Attachment[];
  is_edited?: boolean;
  is_delete_message?: boolean;
}

export interface ChatState {
  messages: ChatMessage[];
  messageIds: (number | string)[];
}

export type ChatMessage = {
  id: number | string;
  position: "left" | "right";
  type: "text" | "photo" | "video" | "audio" | "file";
  text: string;
  date: Date;
  data?: {
    uri: string;
    status: {
      click: boolean;
      loading: number;
    };
  };
  title?: string;
  avatar?: string;
  image?: string;
  video?: string;
  pdf?: string;
  is_edited?: boolean;
  is_deleted?: boolean;
  record?: any;
};
