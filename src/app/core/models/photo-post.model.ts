export type PhotoPostReactionKind = 'like' | 'gol' | 'garra' | 'risada';

export interface PhotoPostReactionCounts {
  like: number;
  gol: number;
  garra: number;
  risada: number;
}

export type PhotoPostSubjectKind =
  | 'event'
  | 'athlete_user'
  | 'amateur_team'
  | 'legend_athlete'
  | 'legend_team';

export interface PhotoPostComment {
  objectId: string;
  photoPostId: string;
  authorId: string;
  authorName: string;
  text: string;
  createdAt?: string;
}

export interface PhotoPostItem {
  objectId: string;
  subjectKind: PhotoPostSubjectKind;
  subjectId: string;
  eventId?: string;
  imageUrl: string;
  caption: string;
  authorId: string;
  authorName: string;
  authorAvatarUrl?: string;
  createdAt?: string;
  reactionCounts?: PhotoPostReactionCounts;
  myReaction?: PhotoPostReactionKind | null;
  canReact?: boolean;
  comments?: PhotoPostComment[];
}

export interface PhotoPostListResult {
  posts: PhotoPostItem[];
  canPost: boolean;
  canReact: boolean;
  cloudAvailable: boolean;
}