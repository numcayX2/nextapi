"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect } from "react";
import { usePosts } from "@/store/posts";
import { formatDisplayName } from "@/lib/text";

export default function PostCommentsPage() {
  const params = useParams<{ id: string }>();
  const postId = Number(params?.id);

  const {
    commentsByPostId,
    loadingComments,
    errorComments,
    fetchComments,
  } = usePosts();

  useEffect(() => {
    if (!Number.isFinite(postId)) return;
    if (commentsByPostId[postId]) return;
    fetchComments(postId);
  }, [postId, commentsByPostId, fetchComments]);

  if (!Number.isFinite(postId)) {
    return (
      <main className="p-6">
        <p className="text-red-600">รหัสโพสต์ไม่ถูกต้อง</p>
      </main>
    );
  }

  const isLoading = !!loadingComments[postId];
  const error = errorComments[postId] ?? null;
  const comments = commentsByPostId[postId] ?? [];

  return (
    <main className="min-h-screen bg-gray-50 py-8 md:py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <nav className="mb-4 text-sm text-teal-700">
          <Link href="/post" className="hover:underline">
            โพสต์
          </Link>
          <span className="mx-2">/</span>
          <span>ความคิดเห็นของโพสต์ #{postId}</span>
        </nav>

        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
          ความคิดเห็นของโพสต์ #{postId}
        </h1>

        {isLoading && <div className="p-6 text-teal-700">กำลังโหลดความคิดเห็น...</div>}

        {error && <div className="p-6 text-red-600">โหลดไม่สำเร็จ: {error}</div>}

        {!isLoading && !error && (
          <ul className="grid gap-3">
            {comments.map((c) => (
              <li key={c.id} className="border border-gray-200 p-3 rounded-lg bg-white">
                <div className="font-semibold text-green-600">
                  {formatDisplayName(c.name)} <span className="text-gray-500">({c.email})</span>
                </div>
                <p className="mt-2 text-gray-700">{c.body}</p>
              </li>
            ))}
            {comments.length === 0 && (
              <li className="text-gray-500">ไม่พบความคิดเห็น</li>
            )}
          </ul>
        )}
      </div>
    </main>
  );
}
