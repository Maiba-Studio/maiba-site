import Image from "next/image";

export default function MothSvg({ size = 48 }: { size?: number }) {
  return (
    <Image src="/maiba-moth.svg" alt="" width={size} height={Math.round(size * 638.63 / 1199.528)}
      unoptimized className="inline-block shrink-0 align-middle" />
  );
}
