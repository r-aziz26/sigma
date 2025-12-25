import { RowDataPacket } from "mysql2";

export interface Kitab extends RowDataPacket {
  id?: number;
  title: string;
  author: string;
  description?: string;
  fileUrl?: string;
  createdAt?: Date;
}
