export type AuthUser = {
  id: string;
  name?: string | null;
  username: string;
  email?: string | null;
  image?: string | null;
};

export type SimpleUser = Pick<AuthUser, 'username' | 'image'>

export type HomeUser = AuthUser & {
    following : SimpleUser[];
    followers : SimpleUser[];
    bookmarks: string[];
}

export type SearchUser = AuthUser & {
  following: SimpleUser[];
  followers: SimpleUser[];
};

export type ProfileUser = SearchUser & {
  posts: number;
};
