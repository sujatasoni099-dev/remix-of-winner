import logo from "@/assets/interactup-logo.png";
import { ResilientImage } from "@/components/ResilientImage";

export function Brand() {
  return <span className="flex items-center gap-3"><ResilientImage src={logo} alt="" className="size-10 shrink-0 object-contain" /><span className="font-headline text-2xl font-semibold italic text-foreground">InteractUP</span></span>;
}
