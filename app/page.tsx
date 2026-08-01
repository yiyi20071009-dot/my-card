import type { CSSProperties } from "react";
import Avatar from "./Avatar";

type Hobby = {
  label: string;
  top: string;
  left: string;
  r: string;
};

// 爱好便签：错落「贴」在卡片上沿，可超出边界、可轻微旋转
const hobbies: Hobby[] = [
  { label: "音乐", top: "-22px", left: "6%", r: "-5deg" },
  { label: "玄学", top: "-30px", left: "40%", r: "4deg" },
  { label: "文字", top: "-18px", left: "68%", r: "-3deg" },
];

export default function Home() {
  return (
    <div className="page">
      <div className="card">
        {/* 像素胶带贴纸 */}
        <span className="tape tape-1" aria-hidden="true" />
        <span className="tape tape-2" aria-hidden="true" />

        {/* 爱好便签（错落贴于上沿） */}
        {hobbies.map((h) => (
          <span
            key={h.label}
            className="note"
            style={
              { top: h.top, left: h.left, "--r": h.r } as CSSProperties
            }
          >
            <span className="note-inner">{h.label}</span>
          </span>
        ))}

        {/* 名片主体 */}
        <div className="card-inner">
          <span className="accent-bar" aria-hidden="true" />
          <Avatar />
          <h1 className="name">林一一一一</h1>
          <p className="bio">这人很懒，没有留下介绍</p>

          <div className="contact">
            <div className="contact-row">
              <span className="contact-label">微信</span>
              <span className="contact-value">15361141665</span>
            </div>
            <div className="contact-row">
              <span className="contact-label">邮箱</span>
              <span className="contact-value">1134287046@qq.com</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
