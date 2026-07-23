"use client";

import { useState } from "react";
import { AppHeader } from "../product/AppHeader";
import { campaign } from "../product/demo-data";

export default function StaffPage() {
  const [status, setStatus] = useState<"waiting" | "passed" | "redeemed">("waiting");

  return (
    <main className="app-shell dashboard-bg">
      <AppHeader active="staff" />
      <section className="staff-layout">
        <div className="page-heading">
          <div><span className="eyebrow">工作人员核销端</span><h1>任务确认与礼品发放</h1></div>
          <div className="inventory-chip"><span>礼品库存</span><strong>{status === "redeemed" ? 127 : 128}</strong><small>/ {campaign.total} 份</small></div>
        </div>
        <div className="staff-grid">
          <section className="panel task-panel">
            <div className="panel-title"><div><span className="live-dot" /> 待确认任务</div><span>刚刚提交</span></div>
            <div className="visitor-card">
              <span className="avatar coral">访</span>
              <div><strong>任务 XY-A318-0718</strong><small>来自现场扫码用户 · 未收集账号</small></div>
              <span className="tag-muted">科技体验</span>
            </div>
            <div className="note-preview">
              <small>用户出示的公开笔记</small>
              <h3>在展会上遇见了一种更轻盈的未来生活</h3>
              <p>今天逛到山屿科技的展位，被他们对“轻盈生活”的理解打动了……</p>
              <div className="tags"><span>{campaign.tag}</span><span>#山屿科技</span></div>
            </div>
            <ul className="checklist">
              <li><span>✓</span> 笔记已公开发布且可正常查看</li>
              <li><span>✓</span> 含指定大会话题与展商品牌词</li>
              <li><span>✓</span> 内容与现场活动相关</li>
            </ul>
            {status === "waiting" && (
              <div className="button-row">
                <button className="secondary-button">不通过</button>
                <button className="primary-button compact" onClick={() => setStatus("passed")}>确认通过</button>
              </div>
            )}
            {status !== "waiting" && <div className="approved-banner">✓ 已确认通过，用户端已生成兑奖码</div>}
          </section>
          <aside className="panel redeem-panel">
            <div className="panel-title"><div>兑奖核销</div><span>动态码</span></div>
            <div className="scanner"><span className="corner tl" /><span className="corner tr" /><span className="corner bl" /><span className="corner br" /><div>将用户兑奖码<br />对准此区域</div></div>
            <span className="or-line">或手动输入兑奖码</span>
            <input className="code-input" defaultValue={status === "passed" ? "XY7K2P91" : ""} placeholder="8 位兑奖码" />
            <button
              className="primary-button"
              disabled={status !== "passed"}
              onClick={() => setStatus("redeemed")}
            >
              {status === "redeemed" ? "已核销，不可重复使用" : "确认发放礼品"}
            </button>
            <p className="privacy-note">核销操作会记录工作人员、时间与礼品库存变化</p>
          </aside>
        </div>
      </section>
    </main>
  );
}
