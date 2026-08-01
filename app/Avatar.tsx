"use client";

import { useState } from "react";

export default function Avatar() {
  const [failed, setFailed] = useState(false);

  return (
    <div className="avatar">
      {failed ? (
        // 图片不存在时：纸色圆形占位 + 墨线像素小人
        <div className="avatar-ph" aria-label="头像占位">
          <svg
            width="48"
            height="48"
            viewBox="0 0 48 48"
            shapeRendering="crispEdges"
            aria-hidden="true"
          >
            <rect x="17" y="9" width="14" height="14" fill="#1c1911" />
            <rect x="10" y="28" width="28" height="16" fill="#1c1911" />
          </svg>
        </div>
      ) : (
        // 引用 public/avatar.jpg；加载失败则回退到占位
        // eslint-disable-next-line @next/next/no-img-element
        <img src="/avatar.jpg" alt="头像" onError={() => setFailed(true)} />
      )}
    </div>
  );
}
