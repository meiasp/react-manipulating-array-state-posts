import { postData } from "../raw-data/post-data";
import { useState } from "react";

function Posts() {
  const [postList, setPostList] = useState(postData);

  const handleLike = (postId) => {
    const updatedPosts = postList.map((post)=> {
      if (post.id === postId){
        return {...post, likes: post.likes + 1}
      }
      return post;
    });
    setPostList(updatedPosts);
  };

  const handleDislike = (postId) => {
    const updatedPosts = postList.map((post) => {
      if (post.id === postId && post.likes > 0){
        return {...post, likes: post.likes-1}
      }
      return post;
    });
    setPostList(updatedPosts);
  }

  return (
    <div class="app-wrapper">
      <h1 class="app-title">Posts</h1>
      <div key={postList.id} class="post-list">
          {postList.map((post) => (
            <>
            <div class="post-item">
            <div class="post-header">
              <h2>Post Title #{post.id}</h2>
              <div class="post-social-media-stats">
                <span class="stats-topic">Likes: </span>
                <span class="post-likes">{post.likes}</span>
              </div>
            </div>
            <p class="post-content">
              {post.content}
            </p>
            <div class="post-actions">
              <button class="like-button" onClick={() => handleLike(post.id)}>Like</button>
              <button class="dislike-button" onClick={() => handleDislike(post.id)}>Dislike</button>
            </div>
            </div>
            </>
          ))}
        </div>
      </div>
  );
}

export default Posts;