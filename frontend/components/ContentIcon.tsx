import {
  StarIcon,
  ShieldIcon,
  HandshakeIcon,
  BulbIcon,
  ClipboardIcon,
  LinkIcon,
  CycleIcon,
  BillingIcon,
  CheckCircleIcon,
  LayersIcon,
  ScaleIcon,
} from "./icons";

const icons = {
  Star: StarIcon,
  Shield: ShieldIcon,
  Handshake: HandshakeIcon,
  Bulb: BulbIcon,
  Clipboard: ClipboardIcon,
  Link: LinkIcon,
  Cycle: CycleIcon,
  Billing: BillingIcon,
  CheckCircle: CheckCircleIcon,
  Layers: LayersIcon,
  Scale: ScaleIcon,
};

export default function ContentIcon({ name, className }: { name: string; className?: string }) {
  const Icon = icons[name as keyof typeof icons] ?? StarIcon;
  return <Icon className={className} />;
}
