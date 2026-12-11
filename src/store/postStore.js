import { create } from "zustand";

const usePostStore = create(set => ({
  posts: [],
  setPosts: newPosts => set({ posts: newPosts }),
  toggleSubscribeByChannelIdPost: channelId => {
    set(state => ({
      posts: state.posts.map(item =>
        item.channelId === channelId
          ? {
              ...item,
              isSubscribe: item.isSubscribe === "Y" ? "N" : "Y",
            }
          : item
      ),
    }));
  },
  updateLikeByPostId: (postId, isLike, likeCount) =>
    set(state => ({
      posts: state.posts.map(post =>
        post.id === postId ? { ...post, isLike: isLike, like: likeCount } : post
      ),
    })),
}));

export default usePostStore;
