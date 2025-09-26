"use client";

import { create } from "zustand";

const LOREM_WORDS = [
  "lorem",
  "ipsum",
  "dolor",
  "sit",
  "amet",
  "consectetur",
  "adipiscing",
  "elit",
  "sed",
  "do",
  "eiusmod",
  "tempor",
  "incididunt",
  "ut",
  "labore",
  "et",
  "dolore",
  "magna",
  "aliqua",
];

function loremize(text: string, probability = 0.6): string {
  // Replace random words with lorem tokens while keeping punctuation.
  return text.replace(/\p{L}+/gu, (word) => {
    if (Math.random() < probability) {
      const w = LOREM_WORDS[Math.floor(Math.random() * LOREM_WORDS.length)];
      // Preserve capitalization if original looked capitalized
      if (word[0] === word[0].toUpperCase()) {
        return w.charAt(0).toUpperCase() + w.slice(1);
      }
      return w;
    }
    return word;
  });
}

export type Post = { id: number; userId?: number; title: string; body: string };
export type Comment = {
  id: number;
  name: string;
  email: string;
  body: string;
  postId: number;
};

type State = {
  posts: Post[];
  loadingPosts: boolean;
  errorPosts: string | null;

  commentsByPostId: Record<number, Comment[]>;
  loadingComments: Record<number, boolean>;
  errorComments: Record<number, string | null>;

  fetchPosts: () => Promise<void>;
  fetchComments: (postId: number) => Promise<void>;
};

export const usePosts = create<State>((set, get) => ({
  posts: [],
  loadingPosts: false,
  errorPosts: null,

  commentsByPostId: {},
  loadingComments: {},
  errorComments: {},

  fetchPosts: async () => {
    try {
      set({ loadingPosts: true, errorPosts: null });
      const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
        cache: "no-store",
      });
      if (!res.ok) throw new Error("Failed to load posts");
      const data: Post[] = await res.json();

      // Assign 2-4 posts per person by generating a sequence of userIds
      // that repeats each user number 2-4 times until covering all posts.
      const userAssignments: number[] = [];
      let userNo = 1;
      while (userAssignments.length < data.length) {
        const quota = 2 + Math.floor(Math.random() * 3); // 2, 3, or 4
        for (let i = 0; i < quota && userAssignments.length < data.length; i++) {
          userAssignments.push(userNo);
        }
        userNo += 1;
      }

      const transformed = data.map((p, i) => ({
        ...p,
        userId: userAssignments[i],
        title: loremize(p.title, 0.8),
        body: loremize(p.body, 0.7),
      }));
      set({ posts: transformed, loadingPosts: false });
    } catch (e: unknown) {
      const message = e instanceof Error ? e.message : "Unknown error";
      set({ errorPosts: message, loadingPosts: false });
    }
  },

  fetchComments: async (postId: number) => {
    const { commentsByPostId, loadingComments } = get();
    // ถ้ามีอยู่แล้วและไม่กำลังโหลด ก็ไม่ต้องยิงซ้ำ (basic cache)
    if (commentsByPostId[postId] && !loadingComments[postId]) return;

    set({
      loadingComments: { ...loadingComments, [postId]: true },
      errorComments: { ...get().errorComments, [postId]: null },
    });

    try {
      const res = await fetch(
        `https://jsonplaceholder.typicode.com/posts/${postId}/comments`,
        { cache: "no-store" }
      );
      if (!res.ok) throw new Error("Failed to load comments");
      const data: Comment[] = await res.json();

      set({
        commentsByPostId: { ...get().commentsByPostId, [postId]: data },
        loadingComments: { ...get().loadingComments, [postId]: false },
      });
    } catch (e: unknown) {
      const message = e instanceof Error ? e.message : "Unknown error";
      set({
        errorComments: {
          ...get().errorComments,
          [postId]: message,
        },
        loadingComments: { ...get().loadingComments, [postId]: false },
      });
    }
  },
}));
