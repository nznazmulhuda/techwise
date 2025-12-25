import { routes } from "@/constant/routes";
import { Gift, UserRound, Zap } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

// Header Cta
const HeaderCta = ({
  href,
  label,
  semiLabel,
  icon,
}: {
  href: string;
  label: string;
  semiLabel: string;
  icon: React.ReactNode;
}) => {
  return (
    <Link href={href} className="flex items-center gap-2">
      <span className="text-primary">{icon}</span>

      <aside className="flex flex-col gap-px">
        <span className="text-f-c2 text-base font-medium">{label}</span>
        <span className="text-f-c1 text-sm">{semiLabel}</span>
      </aside>
    </Link>
  );
};

export default function Header() {
  return (
    <header>
      {/* top header */}
      <div className="bg-hf-bg">
        <div className="container py-4 flex items-center justify-between">
          {/* logo */}
          <Image src="/logo.png" alt="logo" width={100} height={100} />

          {/* search */}
          <div className="search max-w-xl w-full ">
            <input
              type="text"
              placeholder="Search"
              className="bg-b-bg rounded-full px-4 py-2 outline-0 w-full"
            />
          </div>

          {/* cta and links */}
          <div className="cta-links flex items-center gap-10">
            <HeaderCta
              href="/"
              label="Offers"
              semiLabel="Latest Offers"
              icon={<Gift />}
            />
            <HeaderCta
              href="/"
              label="Year End Deal"
              semiLabel="Special Deals"
              icon={<Zap />}
            />
            <HeaderCta
              href="/"
              label="Account"
              semiLabel="Register or Login"
              icon={<UserRound />}
            />

            <Link href="/" className="cursor-pointer">
              <button className="bg-linear-120 from-[#00237e] via-[#3749bb] to-[#3749bb] text-white py-2 px-6 rounded-full animate-pulse text-lg hover:animate-none cursor-pointer hover:bg-linear-150 hover:scale-105 transition-all ease-in">
                Pc Builder
              </button>
            </Link>
          </div>
        </div>
      </div>

      {/* down header */}
      <nav className="bg-white py-2 shadow-lg sticky top-0">
        <ul className="container text-sm font-medium leading-6 flex items-center justify-between">
          {routes.map((item: { label: string; href: string }) => (
            <li key={item.label}>
              <Link href={item.href}>{item.label}</Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
