import logoElement from "../public/logo-el.svg";
import Image from "next/image";
export default function Navbar() {
  return (
    <div className="flex flex-row justify-between items-center">
      <div className="flex flex-row gap-1">
        <Image src={logoElement} width={20} height={20} alt="Logo CopyMate" />
        <span className="font-semibold text-md font-second">CopyMate</span>{" "}
        <span className="p-1 bg-gray-50 rounded-2xl font-second text-[10px] text-gray-600">
          Beta
        </span>
      </div>
      <div className="flex flex-row gap-5 *:text-md *:font-normal *:text-md *:cursor-pointer items-center">
        <div className="">Home</div>
        <div className="">Layanan</div>
        <div className="">Tentang Kami</div>
        <div className="cursor-pointer p-2 px-4 rounded-2xl border-4 border-gray-400 bg-slate-900 text-gray-50 font-semibold bg-gradient-to-b from-[#0f172a]  to-[#535c69]">
          Daftar
        </div>
      </div>
    </div>
  );
}
