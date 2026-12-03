import { invitation } from "../invitation";
import { Flourish } from "./Ornaments";
import { asset } from "../asset";

type TitleLockupProps = { compact?: boolean; heading?: boolean; invite?: boolean };

// Composición del título: corona, "Mis XV Años" (caligrafía + romana), filigrana y nombre.
export default function TitleLockup({ compact = false, heading = false, invite = false }: TitleLockupProps) {
  const Name = heading ? "h1" : "p";

  return (
    <div className={`title-lockup ${compact ? "is-compact" : ""}`}>
      <img src={asset("/img/corona.webp")} alt="" aria-hidden="true" className="crown mx-auto" />
      {invite && <p className="type-invite">Te invito a</p>}
      <p className="flex items-baseline justify-center gap-3">
        <span className="type-script">{invite ? "mis" : "Mis"}</span>
        <span className="type-xv">XV</span>
        <span className="type-script">{invite ? "años" : "Años"}</span>
      </p>
      <Flourish className="my-2 scale-90" />
      <Name className="type-name">{invitation.firstName}</Name>
      <p className="type-script -mt-1">{invitation.lastName}</p>
    </div>
  );
}
