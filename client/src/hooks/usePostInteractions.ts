import { useEffect, useState } from "react";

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
  state: PostInteractionsState;
  toggleBookmark: () => void;
  toggleLike: () => void;
  toggleRepost: () => void;
}

export function usePostInteractions({
  initial,
}: UsePostInteractionsArgs): UsePostInteractionsResult {
  const [state, setState] = useState<PostInteractionsState>(initial);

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

  // Prototipo: los toggles son locales y no persisten en el server todavía.
  const toggleLike = (): void => {
    setState((current) => ({
      ...current,
      liked: !current.liked,
      likes: current.likes + (current.liked ? -1 : 1),
    }));
  };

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

  return { state, toggleBookmark, toggleLike, toggleRepost };
}
