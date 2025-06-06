export interface User {
  _id: number | string;
  name: string;
  image: string;
}

export interface Message {
  _id: number | string;
  text: string;
  createdAt: string;
  user: User;
  attachment_ids?: {
    mimetype: string;
    image_url: string;
  }[];
  is_edited?: boolean;
  is_delete_message?: boolean;
}

export interface ChatState {
  messages: ChatMessage[];
  messageIds: (number | string)[];
}

export type ChatMessage = {
  position: "left" | "right";
  type: "text";
  text: string;
  date: Date;
  title?: string;
  avatar?: string;
  image?: string;
  video?: string;
  pdf?: string;
  is_edited?: boolean;
  is_deleted?: boolean;
};
