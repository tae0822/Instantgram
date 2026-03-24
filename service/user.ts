import { ProfileUser, SearchUser } from "@/model/user";
import { client } from "./sanity";

type OAuthUser = {
  id: string;
  email: string;
  name: string;
  username: string;
  image?: string | null;
};


export async function addUser({id, name, image, email, username} : OAuthUser){
    const userId = id || email;

    return client.createIfNotExists({
    _id: userId,
    _type: 'user',
    username,
    email,
    name,
    image,
    following: [],
    followers: [],
    bookmarks: [],
  });
}

export async function getUserByUsername(username: string) {
  return client.fetch(
    `*[_type == "user" && username == "${username}"][0]{
      ...,
      "id":_id,
      following[]->{username,image},
      followers[]->{username,image},
      "bookmarks":bookmarks[]->_id
    }`
  ).then((user)=>{
    if(!user) return null;

    return {...user, 
    following: user.following ?? [],
    followers: user.followers ?? [],
    bookmarks: user.bookmarks ?? []
  }}
  )
}


export async function searchUsers(keyword?: string) {
  const query = keyword
    ? `&& ((name match "${keyword}*") || (username match "${keyword}*"))`
    : '';

  return client
    .fetch(
      `*[_type =="user" ${query}]{
      ...,
      "following": following[]-> { username, image },
      "followers": followers[]-> { username, image },
    }
    `
    )
    .then((users) =>
      users.map((user: SearchUser) => ({
        ...user,
        following: user.following ?? [],
        followers: user.followers ?? [],
      }))
    );
}

export async function getUserForProfile(username: string) {
  return client
    .fetch(
      `*[_type == "user" && username == "${username}"][0]{
      ...,
      "id":_id,
      "following": following[]-> { username, image },
      "followers": followers[]-> { username, image },
      "posts": count(*[_type=="post" && author->username == "${username}"])
    }`
    ).then((user)=>({
      ...user,
      following: user.following ?? [],
      followers: user.followers ?? [],
      posts: user.posts ?? 0,
    }))
}

export async function addBookmark(userId: string, postId: string) {
  return client
    .patch(userId) //
    .setIfMissing({ bookmarks: [] })  
    .append('bookmarks', [
      {
        _ref: postId,
        _type: 'reference',
      },
    ])
    .commit({ autoGenerateArrayKeys: true });
}

export async function removeBookmark(userId: string, postId: string) {
  return client
    .patch(userId)
    .unset([`bookmarks[_ref=="${postId}"]`])
    .commit();
}


export async function follow(myId: string, targetId: string) {

  return client
    .transaction()
    .patch(myId, (user) =>
      user
        .setIfMissing({ following: [] })
        .append('following', [{ _ref: targetId, _type: 'reference' }])
    )
    .patch(targetId, (user) =>
      user
        .setIfMissing({ followers: [] })
        .append('followers', [{ _ref: myId, _type: 'reference' }])
    )
    .commit({ autoGenerateArrayKeys: true });
}

export async function unfollow(myId: string, targetId: string) {
  return client
    .transaction()
    .patch(myId, (user) => user.unset([`following[_ref=="${targetId}"]`]))
    .patch(targetId, (user) => user.unset([`followers[_ref=="${myId}"]`]))
    .commit();
}
