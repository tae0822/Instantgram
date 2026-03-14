// import usePosts from '@/hooks/posts';
import { FullPost, SimplePost } from '@/model/post';
import GridSpinner from './ui/GridSpinner';
import useSWR from 'swr';
import PostGridCard from './PostGridCard';

type Props ={
    username : string;
    query : string;
}

export default function PostGrid({username, query}: Props) {
//   const { posts, isLoading } = usePosts();
    const {data: posts, isLoading} = useSWR<SimplePost[]>(`/api/users/${username}/${query}`)

  return (
    <div className='w-full text-center'>
      {isLoading && <GridSpinner />}
      <ul className='grid grid-cols-3 gap-4 py-4 px-8'>
        {posts &&
          posts.map((post, index) => (
            <li key={post.id}>
              <PostGridCard post={post} priority={index < 6} />
            </li>
          ))}
      </ul>
    </div>
  );
}
