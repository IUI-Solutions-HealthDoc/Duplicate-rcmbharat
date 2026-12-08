import {
  BillingIcon,
  CycleIcon,
  ShieldIcon,
  LayersIcon,
  CheckCircleIcon,
  InvoiceIcon,
  MicIcon,
  ScaleIcon,
  IdCardIcon,
} from "./icons";

export function ServiceIcon({ name, className }: { name: string; className?: string }) {
  switch (name) {
    case "billing":
      return <BillingIcon className={className} />;
    case "cycle":
      return <CycleIcon className={className} />;
    case "shield":
      return <ShieldIcon className={className} />;
    case "layers":
      return <LayersIcon className={className} />;
    case "check":
      return <CheckCircleIcon className={className} />;
    case "invoice":
      return <InvoiceIcon className={className} />;
    case "mic":
      return <MicIcon className={className} />;
    case "scale":
      return <ScaleIcon className={className} />;
    case "idcard":
      return <IdCardIcon className={className} />;
    default:
      return <BillingIcon className={className} />;
  }
}
