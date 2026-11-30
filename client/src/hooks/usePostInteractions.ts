import { useEffect, useState, useTransition } from "react";

import { likePost, unlikePost } from "@/api/posts";
import { bookmarksService } from "@/services/bookmarks.service";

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
  isBookmarkPending: boolean;
  isLikePending: boolean;
  isRepostPending: boolean;
  state: PostInteractionsState;
  toggleBookmark: () => void;
  toggleLike: () => void;
  toggleRepost: () => void;
}

type ToggleResult = { error?: unknown } & Record<string, unknown>;
type ToggleActionFn = (input: { idPost: string }) => Promise<ToggleResult>;
type StartTransition = (callback: () => Promise<void> | void) => void;

const toggleLikeAction = async ({
  idPost,
  liked,
}: {
  idPost: string;
  liked: boolean;
}): Promise<ToggleResult> => {
  try {
    const post = liked ? await unlikePost(idPost) : await likePost(idPost);

    return { post };
  } catch (error) {
    return { error };
  }
};

const toggleBookmarkAction = async ({
  idPost,
  bookmarked,
}: {
  idPost: string;
  bookmarked: boolean;
}): Promise<ToggleResult> => {
  try {
    if (bookmarked) {
      await bookmarksService.remove(idPost);
    } else {
      await bookmarksService.add(idPost);
    }

    return { success: true };
  } catch (error) {
    return { error };
  }
};

const noopAction = async (): Promise<ToggleResult> => ({ success: true });

export function usePostInteractions({
  idPost,
  initial,
}: UsePostInteractionsArgs): UsePostInteractionsResult {
  const [state, setState] = useState<PostInteractionsState>(initial);
  const [isLikePending, startLikeTransition] = useTransition();
  const [isRepostPending, startRepostTransition] = useTransition();
  const [isBookmarkPending, startBookmarkTransition] = useTransition();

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

  const runToggle = (
    isPending: boolean,
    startTransition: StartTransition,
    action: ToggleActionFn,
    buildOptimisticState: (current: PostInteractionsState) => PostInteractionsState,
  ): void => {
    if (isPending) return;

    const snapshot = state;
    setState(buildOptimisticState(state));

    startTransition(async () => {
      const result = await action({ idPost });

      if ("error" in result) {
        setState(snapshot);
      }
    });
  };

  const toggleLike = (): void => {
    runToggle(
      isLikePending,
      startLikeTransition,
      (input: { idPost: string }): Promise<ToggleResult> =>
        toggleLikeAction({ ...input, liked: state.liked }),
      (current) => ({
        ...current,
        liked: !current.liked,
        likes: current.likes + (current.liked ? -1 : 1),
      }),
    );
  };

  const toggleRepost = (): void => {
    runToggle(isRepostPending, startRepostTransition, noopAction, (current) => ({
      ...current,
      reposted: !current.reposted,
      reposts: current.reposts + (current.reposted ? -1 : 1),
    }));
  };

  const toggleBookmark = (): void => {
    runToggle(
      isBookmarkPending,
      startBookmarkTransition,
      (input: { idPost: string }): Promise<ToggleResult> =>
        toggleBookmarkAction({ ...input, bookmarked: state.bookmarked }),
      (current) => ({
        ...current,
        bookmarked: !current.bookmarked,
      }),
    );
  };

  return {
    isBookmarkPending,
    isLikePending,
    isRepostPending,
    state,
    toggleBookmark,
    toggleLike,
    toggleRepost,
  };
}
