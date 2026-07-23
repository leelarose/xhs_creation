import Link from "next/link";

type AppHeaderProps = {
  active: "experience" | "staff" | "admin";
};

export function AppHeader({ active }: AppHeaderProps) {
  return (
    <header className="topbar">
      <Link className="brand" href="/">
        <span className="brand-mark">展</span>
        <span>展签</span>
        <small>现场传播助手</small>
      </Link>
      <nav className="nav-tabs" aria-label="产品端切换">
        <Link className={active === "experience" ? "active" : ""} href="/">
          用户体验
        </Link>
        <Link className={active === "staff" ? "active" : ""} href="/staff">
          核销端
        </Link>
        <Link className={active === "admin" ? "active" : ""} href="/admin">
          展商后台
        </Link>
      </nav>
      <span className="demo-badge">本地演示版</span>
    </header>
  );
}
