"use client";

import { usePosts } from "@/store/posts";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { getInitials, getUserName } from "@/lib/user";

export default function Page() {
  const { posts, loadingPosts, errorPosts, fetchPosts } = usePosts();
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 12; // โพสต์ต่อหน้า

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  // การแบ่งหน้า
  const totalPages = Math.ceil(posts.length / pageSize);
  const startIndex = (currentPage - 1) * pageSize;
  const currentItems = posts.slice(startIndex, startIndex + pageSize);

  // ชุดเลขหน้าแบบแบ่งส่วน
  const pagesPerPart = 10;
  const totalParts = Math.ceil(totalPages / pagesPerPart);
  const currentPart = Math.ceil(currentPage / pagesPerPart);
  const startPage = (currentPart - 1) * pagesPerPart + 1;
  const endPage = Math.min(startPage + pagesPerPart - 1, totalPages);
  const pageButtons = Array.from({ length: endPage - startPage + 1 }, (_, i) => startPage + i);

  const cards = useMemo(
    () =>
      currentItems.map((post, index) => {
        const userNo = post.userId ?? ((post.id % 10) + 1);
        const displayName = getUserName(userNo);
        const initials = getInitials(displayName);
        const likes = 100 + ((post.id * 37) % 900);
        return (
          <article key={post.id} className="card-post bg-white rounded-xl border border-gray-200 h-full flex flex-col">
            <header className="p-4 sm:p-5 flex items-start gap-3">
              <div className="h-10 w-10 rounded-full bg-gradient-to-br from-orange-500 to-teal-500 text-white grid place-items-center font-semibold">
                {initials}
              </div>
              <div className="min-w-0 my-auto">
                <div className="font-semibold text-gray-900">{displayName}</div>
              </div>
              <div className="ml-auto text-gray-500">•••</div>
            </header>

            <div className="px-4 sm:px-5 py-3 flex flex-col flex-1">
              <div className="flex items-center gap-2 text-gray-800">
                <button aria-label="like" className="px-2 py-1 rounded hover:bg-gray-50">ถูกใจ</button>
                <button aria-label="comment" className="px-2 py-1 rounded hover:bg-gray-50">แสดงความคิดเห็น</button>
                <button aria-label="share" className="px-2 py-1 rounded hover:bg-gray-50">แชร์</button>
                <button aria-label="save" className="ml-auto px-2 py-1 rounded hover:bg-gray-50">บันทึก</button>
              </div>
              <div className="mt-2 text-sm font-semibold text-orange-600">ถูกใจ {likes.toLocaleString()} คน</div>
              <div className="mt-1 text-sm text-gray-900">
                <span className="font-semibold mr-2">{displayName}</span>
                {index + 1}. {post.title}
              </div>
              <div className="text-sm text-gray-500 mt-1 line-clamp-2">{post.body}</div>
              <Link href={`/post/${post.id}/comments`} className="mt-auto block text-sm text-white border rounded text-center py-2 bg-teal-500 hover:bg-teal-600 duration-200">
                ดูความคิดเห็นทั้งหมด
              </Link>
            </div>
          </article>
        );
      }),
    [currentItems]
  );

  // Intro animation with GSAP
  useEffect(() => {
    if (typeof window === "undefined") return;
    const gsap = (window as any).gsap;
    if (!gsap) return;
    const els = Array.from(document.querySelectorAll<HTMLElement>(".card-post"));
    if (els.length === 0) return;
    gsap.set(els, { opacity: 0, y: 24 });
    gsap.to(els, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out", stagger: 0.06, clearProps: "transform,opacity" });
  }, [currentPage, currentItems.length]);

  if (loadingPosts)
    return (
      <div className="flex justify-center items-center h-screen bg-gray-50">
        <div className="text-center p-6">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-t-teal-500 border-gray-200 mx-auto" />
          <p className="mt-4 text-gray-500 text-lg">กำลังโหลดโพสต์...</p>
        </div>
      </div>
    );

  if (errorPosts)
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-50">
        <div className="text-center p-6 bg-white rounded-lg shadow-md max-w-sm mx-auto">
          <p className="text-red-500 text-lg font-medium mb-2">ไม่สามารถโหลดโพสต์ได้</p>
          <p className="text-gray-500 text-sm">{`ข้อผิดพลาด: ${errorPosts}`}</p>
        </div>
      </div>
    );

  return (
    <div className="min-h-screen py-4 md:py-8">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">{cards}</div>

        {totalPages > 1 && (
          <nav aria-label="Pagination" className="flex justify-center mt-8 md:mt-10">
            <div className="inline-flex items-center gap-1 sm:gap-2 px-2 py-1 bg-white border border-gray-200 rounded-full shadow-sm">
              {/* Prev */}
              <button
                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                disabled={currentPage <= 1}
                className={`px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium ${
                  currentPage <= 1 ? "text-gray-300 cursor-not-allowed" : "text-gray-700 hover:bg-gray-100"
                }`}
                aria-label="ก่อนหน้า"
              >
                ‹
              </button>

              {/* First */}
              <button
                onClick={() => setCurrentPage(1)}
                className={`px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium ${
                  currentPage === 1 ? "bg-teal-600 text-white shadow" : "text-gray-700 hover:bg-gray-100"
                }`}
                aria-current={currentPage === 1 ? "page" : undefined}
              >
                1
              </button>

              {/* Left ellipsis if gap from first to left neighbor */}
              {currentPage > 3 && <span className="px-2 text-gray-400">…</span>}

              {/* Left neighbor */}
              {currentPage > 2 && (
                <button
                  onClick={() => setCurrentPage(currentPage - 1)}
                  className="px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium text-gray-700 hover:bg-gray-100"
                >
                  {currentPage - 1}
                </button>
              )}

              {/* Current (if not first/last) */}
              {currentPage > 1 && currentPage < totalPages && (
                <button
                  onClick={() => setCurrentPage(currentPage)}
                  className="px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium bg-teal-600 text-white shadow"
                  aria-current="page"
                >
                  {currentPage}
                </button>
              )}

              {/* Right neighbor */}
              {currentPage < totalPages - 1 && (
                <button
                  onClick={() => setCurrentPage(currentPage + 1)}
                  className="px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium text-gray-700 hover:bg-gray-100"
                >
                  {currentPage + 1}
                </button>
              )}

              {/* Right ellipsis if gap to last */}
              {currentPage < totalPages - 2 && <span className="px-2 text-gray-400">…</span>}

              {/* Last */}
              <button
                onClick={() => setCurrentPage(totalPages)}
                className={`px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium ${
                  currentPage === totalPages ? "bg-teal-600 text-white shadow" : "text-gray-700 hover:bg-gray-100"
                }`}
                aria-current={currentPage === totalPages ? "page" : undefined}
              >
                {totalPages}
              </button>

              {/* Next */}
              <button
                onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage >= totalPages}
                className={`px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium ${
                  currentPage >= totalPages ? "text-gray-300 cursor-not-allowed" : "text-gray-700 hover:bg-gray-100"
                }`}
                aria-label="ถัดไป"
              >
                ›
              </button>
            </div>
          </nav>
        )}
      </div>
    </div>
  );
}

