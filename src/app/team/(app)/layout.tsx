import SideNav from "@/components/team/SideNav";
import IdleLogout from "@/components/team/IdleLogout";
import { requireTeamMember } from "@/lib/team-auth";
import { countNew } from "@/lib/team-data";

export default async function TeamAppLayout({ children }: { children: React.ReactNode }) {
  const member = await requireTeamMember();
  const newCount = await countNew();

  return (
    <div className="app">
      <aside className="side">
        <div className="plate-s">
          <img src="/logo.png" alt="Della Foundation" />
        </div>
        <SideNav newCount={newCount} />
        <form action="/team/sign-out" method="post" style={{ marginTop: "auto" }}>
          <button type="submit" className="signout">
            Sign out
          </button>
        </form>
      </aside>
      <div className="content">
        <div className="top">
          <span style={{ fontSize: 20, fontWeight: 700, color: "var(--navy)" }}>Team area</span>
          <div className="who">
            <span className="tag tag-type">Two-factor on</span>
            <span>{member.name}</span>
          </div>
        </div>
        <div className="main">{children}</div>
      </div>
      <IdleLogout />
    </div>
  );
}
