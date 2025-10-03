"use client";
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
        <div onClick={() => (window.location.href = "/")}>Home</div>
        <div onClick={() => (window.location.href = "/chat")}>Chat</div>
        <div onClick={() => (window.location.href = "/tentang-kami")}>
          Tentang Kami
        </div>
        <div
          onClick={() => (window.location.href = "/daftar")}
          className="cursor-pointer p-2 px-4 rounded-2xl border-4 border-gray-400 bg-slate-900 text-gray-50 font-semibold bg-gradient-to-b from-[#0f172a]  to-[#535c69] inset-shadow-sm inset-shadow-white hover:from-[#111827] hover:to-[#3b82f6] transition-colors duration-300"
        >
          Daftar
        </div>
      </div>
    </div>
  );
}
