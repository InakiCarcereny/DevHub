import { useEffect, useState } from "react";

import { likePost, unlikePost } from "@/api/posts";

export interface PostInteractionsState {
  bookmarked: boolean;
  comments: number;
  liked: boolean;
  likes: number;
  reposted: boolean;
  reposts: number;
}

interface UsePostInteractionsArgs {
  idPost: string;
  initial: PostInteractionsState;
}

interface UsePostInteractionsResult {
  isLikePending: boolean;
  state: PostInteractionsState;
  toggleBookmark: () => void;
  toggleLike: () => void;
  toggleRepost: () => void;
}

export function usePostInteractions({
  idPost,
  initial,
}: UsePostInteractionsArgs): UsePostInteractionsResult {
  const [state, setState] = useState<PostInteractionsState>(initial);
  const [isLikePending, setIsLikePending] = useState(false);

  useEffect(() => {
    setState({
      bookmarked: initial.bookmarked,
      comments: initial.comments,
      liked: initial.liked,
      likes: initial.likes,
      reposted: initial.reposted,
      reposts: initial.reposts,
    });
  }, [
    initial.bookmarked,
    initial.comments,
    initial.liked,
    initial.likes,
    initial.reposted,
    initial.reposts,
  ]);

  const toggleLike = (): void => {
    if (isLikePending) {
      return;
    }

    const snapshot = state;

    setState((current) => ({
      ...current,
      liked: !current.liked,
      likes: current.likes + (current.liked ? -1 : 1),
    }));

    setIsLikePending(true);

    void (async (): Promise<void> => {
      try {
        if (snapshot.liked) {
          await unlikePost(idPost);
        } else {
          await likePost(idPost);
        }
      } catch {
        setState(snapshot);
      } finally {
        setIsLikePending(false);
      }
    })();
  };

  // Prototipo: repost y bookmark son locales (asignados a otros alumnos).
  const toggleRepost = (): void => {
    setState((current) => ({
      ...current,
      reposted: !current.reposted,
      reposts: current.reposts + (current.reposted ? -1 : 1),
    }));
  };

  const toggleBookmark = (): void => {
    setState((current) => ({
      ...current,
      bookmarked: !current.bookmarked,
    }));
  };

  return { isLikePending, state, toggleBookmark, toggleLike, toggleRepost };
}
