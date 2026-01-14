export interface Post {
  id: string;
  artistId: string;
  artistName: string;
  content: string;
  mediaUrl?: string;
  createdAt: string;
  likes: number;
}
