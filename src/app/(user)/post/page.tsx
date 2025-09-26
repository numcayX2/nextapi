"use client";

import { useEffect, useState } from "react";
import { usePosts } from "@/store/posts";
import { getInitials, getUserName } from "@/lib/user";
import { formatDisplayName } from "@/lib/text";

export default function PostsPage() {
  const {
    posts,
    loadingPosts,
    errorPosts,
    commentsByPostId,
    loadingComments,
    errorComments,
    fetchPosts,
    fetchComments,
  } = usePosts();

  const [expanded, setExpanded] = useState<Record<number, boolean>>({});

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  const toggleComments = async (postId: number) => {
    const next = !expanded[postId];
    setExpanded((s) => ({ ...s, [postId]: next }));
    if (next && !commentsByPostId[postId]) {
      await fetchComments(postId);
    }
  };

  if (loadingPosts)
    return (
      <main className="min-h-screen grid place-items-center bg-gray-50">
        <div className="text-center p-6">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-t-teal-500 border-gray-200 mx-auto" />
          <p className="mt-4 text-gray-500 text-lg">กำลังโหลดโพสต์...</p>
        </div>
      </main>
    );
  if (errorPosts)
    return (
      <main className="min-h-screen grid place-items-center bg-gray-50">
        <div className="text-center p-6 bg-white rounded-lg shadow-md max-w-sm mx-auto">
          <p className="text-red-500 text-lg font-medium mb-2">ไม่สามารถโหลดโพสต์ได้</p>
          <p className="text-gray-500 text-sm">{`ข้อผิดพลาด: ${errorPosts}`}</p>
        </div>
      </main>
    );

  return (
    <main className="min-h-screen bg-gray-50 py-8 md:py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">โพสต์</h1>

        <div className="grid gap-4 sm:gap-6">
          {posts.slice(0, 20).map((p) => {
            const userNo = p.userId ?? ((p.id % 10) + 1);
            const displayName = getUserName(userNo);
            const initials = getInitials(displayName);
            return (
              <article
                key={p.id}
                className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden"
              >
                <button
                  onClick={() => toggleComments(p.id)}
                  className="w-full text-left p-4 sm:p-5 hover:bg-gray-50 transition-colors"
                  aria-expanded={!!expanded[p.id]}
                  aria-controls={`comments-${p.id}`}
                >
                  <div className="flex items-start gap-3 mb-2">
                    <div className="h-10 w-10 rounded-full bg-gradient-to-br from-orange-500 to-teal-500 text-white grid place-items-center font-semibold">
                      {initials}
                    </div>
                    <div className="min-w-0">
                      <div className="font-semibold text-gray-900 leading-tight truncate">{displayName}</div>
                      <div className="text-xs text-gray-500">แตะเพื่อ {expanded[p.id] ? "ซ่อนความคิดเห็น" : "แสดงความคิดเห็น"}</div>
                    </div>
                  </div>
                  <div className="font-bold mb-1 text-gray-900">#{p.id} {p.title}</div>
                  <p className="m-0 text-gray-700">{p.body.length > 140 ? p.body.slice(0, 140) + "..." : p.body}</p>
                </button>

                {expanded[p.id] && (
                  <div id={`comments-${p.id}`} className="bg-gray-50 px-4 sm:px-5 py-4 border-t border-gray-100">
                    {loadingComments[p.id] && <p className="text-gray-500">กำลังโหลดความคิดเห็น...</p>}
                    {errorComments[p.id] && <p className="text-red-600">{`โหลดไม่สำเร็จ: ${errorComments[p.id]}`}</p>}
                    {!loadingComments[p.id] && !errorComments[p.id] && (
                      <ul className="grid gap-3 list-none p-0 m-0">
                    {(commentsByPostId[p.id] ?? []).map((c) => (
                      <li key={c.id} className="border border-gray-200 rounded-lg p-3 bg-white">
                        <div className="font-semibold">
                          {formatDisplayName(c.name)} <span className="text-gray-500">({c.email})</span>
                        </div>
                        <p className="mt-2 text-gray-700">{c.body}</p>
                      </li>
                    ))}
                        {(commentsByPostId[p.id] ?? []).length === 0 && (
                          <li className="text-gray-500">ไม่พบความคิดเห็น</li>
                        )}
                      </ul>
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </main>
  );
}
