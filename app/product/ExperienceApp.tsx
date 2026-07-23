"use client";

import { useMemo, useState } from "react";
import { AppHeader } from "./AppHeader";
import { campaign, copyVariants } from "./demo-data";

type Stage = "choose" | "copy" | "verify" | "reward";

const choices = [
  { icon: "✦", label: "科技体验", hint: "聊聊现场的新鲜体验" },
  { icon: "◌", label: "逛展打卡", hint: "记录今天的逛展路线" },
  { icon: "⌁", label: "生活灵感", hint: "分享打动你的小细节" },
];

export function ExperienceApp() {
  const [stage, setStage] = useState<Stage>("choose");
  const [choice, setChoice] = useState(0);
  const [variant, setVariant] = useState(0);
  const [title, setTitle] = useState(copyVariants[0].title);
  const [body, setBody] = useState(copyVariants[0].body);
  const [copied, setCopied] = useState(false);

  const progress = useMemo(
    () => ({ choose: 1, copy: 2, verify: 3, reward: 4 })[stage],
    [stage],
  );

  function generate() {
    const next = (choice + variant) % copyVariants.length;
    setVariant(next);
    setTitle(copyVariants[next].title);
    setBody(copyVariants[next].body);
    setStage("copy");
    setCopied(false);
  }

  function regenerate() {
    const next = (variant + 1) % copyVariants.length;
    setVariant(next);
    setTitle(copyVariants[next].title);
    setBody(copyVariants[next].body);
    setCopied(false);
  }

  async function copyText() {
    const text = `${title}\n\n${body}\n\n${campaign.tag} #山屿科技`;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      textarea.remove();
    }
    setCopied(true);
  }

  return (
    <main className="app-shell">
      <AppHeader active="experience" />
      <section className="experience-layout">
        <aside className="campaign-panel">
          <span className="eyebrow">A3-18 · 现场打卡任务</span>
          <h1>分享此刻灵感，<br />把限定礼物带走</h1>
          <p className="lead">
            生成一篇属于你的小红书逛展笔记，发布后经工作人员确认，即可领取礼物。
          </p>
          <div className="gift-card">
            <div className="gift-art"><span>GIFT</span></div>
            <div>
              <small>本场礼物</small>
              <strong>{campaign.gift}</strong>
              <p>现场剩余 <b>{campaign.remaining}</b> 份</p>
            </div>
          </div>
          <div className="exhibitor-line">
            <span className="avatar">山</span>
            <div><strong>{campaign.exhibitor}</strong><small>{campaign.event}</small></div>
          </div>
        </aside>

        <section className="phone-card">
          <div className="stepper" aria-label={`当前第 ${progress} 步`}>
            {["选灵感", "生成文案", "发布验证", "领取礼物"].map((label, i) => (
              <div className={i + 1 <= progress ? "step done" : "step"} key={label}>
                <span>{i + 1 < progress ? "✓" : i + 1}</span><small>{label}</small>
              </div>
            ))}
          </div>

          {stage === "choose" && (
            <div className="stage-content">
              <span className="section-kicker">只需约 1 分钟</span>
              <h2>你想分享哪种逛展感受？</h2>
              <p className="muted">选一个方向，我们会为你生成自然、不雷同的初稿。</p>
              <div className="choice-grid">
                {choices.map((item, i) => (
                  <button
                    className={choice === i ? "choice-card selected" : "choice-card"}
                    key={item.label}
                    onClick={() => setChoice(i)}
                  >
                    <span className="choice-icon">{item.icon}</span>
                    <strong>{item.label}</strong>
                    <small>{item.hint}</small>
                  </button>
                ))}
              </div>
              <button className="primary-button" onClick={generate}>生成我的专属文案 <span>→</span></button>
              <p className="privacy-note">无需登录 · 不收集你的小红书账号信息</p>
            </div>
          )}

          {stage === "copy" && (
            <div className="stage-content">
              <span className="section-kicker">文案已生成 · 可自由修改</span>
              <h2>让它更像你的口吻</h2>
              <label className="field-label">标题 <small>{title.length}/20</small></label>
              <input className="copy-title" value={title} onChange={(e) => setTitle(e.target.value)} />
              <label className="field-label">正文 <small>{body.length}/500</small></label>
              <textarea className="copy-body" value={body} onChange={(e) => setBody(e.target.value)} />
              <div className="tags"><span>{campaign.tag}</span><span>#山屿科技</span></div>
              <div className="button-row">
                <button className="secondary-button" onClick={regenerate}>换一版</button>
                <button className="primary-button compact" onClick={copyText}>{copied ? "已复制 ✓" : "复制文案"}</button>
              </div>
              <button className="text-button" onClick={() => setStage("verify")}>
                {copied ? "我已发布，去验证 →" : "已自行发布？去验证 →"}
              </button>
            </div>
          )}

          {stage === "verify" && (
            <div className="stage-content centered">
              <div className="status-illustration"><span>✓</span></div>
              <span className="section-kicker">最后一步</span>
              <h2>带着已发布的笔记<br />去找现场工作人员</h2>
              <p className="muted narrow">工作人员会查看你的公开笔记，确认含有活动话题且内容正常展示。通常不到 30 秒。</p>
              <div className="verify-card">
                <div><small>任务编号</small><strong>XY-A318-0718</strong></div>
                <span className="waiting-dot">等待确认</span>
              </div>
              <button className="primary-button" onClick={() => setStage("reward")}>演示：工作人员已确认</button>
              <button className="text-button" onClick={() => setStage("copy")}>返回修改文案</button>
            </div>
          )}

          {stage === "reward" && (
            <div className="stage-content centered">
              <span className="success-pill">任务已完成</span>
              <h2>太棒了，礼物为你留好啦</h2>
              <p className="muted">请将下面的动态兑奖码出示给工作人员。仅限本次使用，核销后失效。</p>
              <div className="qr-wrap" aria-label="演示兑奖码">
                <div className="qr-demo">
                  {Array.from({ length: 64 }).map((_, i) => <i key={i} className={(i * 7 + i % 5) % 3 ? "on" : ""} />)}
                </div>
                <strong>XY · 7K2P · 91</strong>
                <small>兑奖码每 30 秒自动刷新</small>
              </div>
              <div className="reward-summary">
                <span>可领取</span><strong>{campaign.gift} × 1</strong><small>{campaign.exhibitor} · A3-18</small>
              </div>
              <button className="secondary-button full" onClick={() => setStage("choose")}>重新体验演示</button>
            </div>
          )}
        </section>
      </section>
      <footer className="site-footer">展签 ZHANQIAN · 让每次现场互动都有回响</footer>
    </main>
  );
}
