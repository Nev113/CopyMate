"use client";
import logoElement from "../public/logo-el.svg";
import Image from "next/image";
export default function Footer() {
  return (
    <div className="my-5 flex flex-col justify-center items-center">
      <div className="flex flex-row gap-2 font-semibold text-xl text-gray-900">
        <Image
          src={logoElement}
          className="w-[28px] h-[28px]"
          alt="Logo Element"
        />
        CopyMate
      </div>
      <p className="text-sm text-gray-400 mt-1">Partner Kreatif UMKM Digital</p>
      <div className="flex flex-col gap-[60px]">
        <ul className="flex flex-row gap-5 mt-5">
          <li
            onClick={() => {
              window.location.href = "/";
            }}
          >
            Home
          </li>
          <li
            onClick={() => {
              window.location.href = "/chats";
            }}
          >
            Chat
          </li>
          <li
            onClick={() => {
              "/daftar";
            }}
          >
            Daftar
          </li>
        </ul>
      </div>
    </div>
  );
}
