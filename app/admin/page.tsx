import { AppHeader } from "../product/AppHeader";
import { campaign } from "../product/demo-data";

const funnel = [
  ["扫码访问", "1,286", "100%"],
  ["生成文案", "1,042", "81.0%"],
  ["申请验证", "638", "49.6%"],
  ["完成核销", "527", "41.0%"],
];

export default function AdminPage() {
  return (
    <main className="app-shell dashboard-bg">
      <AppHeader active="admin" />
      <section className="admin-layout">
        <div className="page-heading">
          <div><span className="eyebrow">展商工作台</span><h1>上午好，山屿科技</h1><p>这里是「{campaign.event}」A3-18 展位的实时表现。</p></div>
          <button className="outline-button">编辑活动设置</button>
        </div>
        <div className="metric-grid">
          <article><span>今日扫码</span><strong>1,286</strong><small className="up">↑ 18.6% 较昨日</small></article>
          <article><span>生成文案</span><strong>1,042</strong><small>转化率 81.0%</small></article>
          <article><span>完成核销</span><strong>527</strong><small>完成率 41.0%</small></article>
          <article><span>剩余礼品</span><strong>128</strong><small>预计可用 2.4 小时</small></article>
        </div>
        <div className="admin-grid">
          <section className="panel">
            <div className="panel-title"><div>任务转化漏斗</div><span>今日 09:00 至今</span></div>
            <div className="funnel">
              {funnel.map(([label, count, rate], i) => (
                <div className="funnel-row" key={label}>
                  <div><span>{label}</span><small>{rate}</small></div>
                  <strong>{count}</strong>
                  <div className="bar"><i style={{ width: rate }} /></div>
                  {i < funnel.length - 1 && <b>↓ {Math.round((Number(funnel[i + 1][1].replace(",", "")) / Number(count.replace(",", ""))) * 100)}%</b>}
                </div>
              ))}
            </div>
          </section>
          <section className="panel campaign-config">
            <div className="panel-title"><div>当前活动</div><span className="status-online">进行中</span></div>
            <div className="config-hero"><span className="avatar large">山</span><div><strong>{campaign.exhibitor}</strong><small>{campaign.event} · {campaign.booth}</small></div></div>
            <dl>
              <div><dt>官方话题</dt><dd>{campaign.tag}</dd></div>
              <div><dt>活动礼品</dt><dd>{campaign.gift}</dd></div>
              <div><dt>验证方式</dt><dd>工作人员人工确认</dd></div>
              <div><dt>单人限制</dt><dd>每人限领 1 次</dd></div>
            </dl>
            <button className="secondary-button full">查看活动二维码</button>
          </section>
        </div>
        <section className="panel recent-panel">
          <div className="panel-title"><div>最近核销记录</div><span>自动刷新</span></div>
          <table>
            <thead><tr><th>任务编号</th><th>生成方向</th><th>确认时间</th><th>核销人员</th><th>状态</th></tr></thead>
            <tbody>
              <tr><td>XY-A318-0712</td><td>逛展打卡</td><td>11:42:08</td><td>工作人员 02</td><td><span className="table-status">已核销</span></td></tr>
              <tr><td>XY-A318-0709</td><td>生活灵感</td><td>11:39:51</td><td>工作人员 01</td><td><span className="table-status">已核销</span></td></tr>
              <tr><td>XY-A318-0705</td><td>科技体验</td><td>11:36:17</td><td>工作人员 02</td><td><span className="table-status waiting">待领取</span></td></tr>
            </tbody>
          </table>
        </section>
      </section>
    </main>
  );
}
