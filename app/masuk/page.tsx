"use client";
import logoElement from "../../public/logo-el.svg";
import Image from "next/image";
import googleLogo from "../../public/google-logo.svg";
import { signIn, signOut, useSession } from "next-auth/react";
export default function Masuk() {
  const { data: session } = useSession();
  if (session) {
    window.location.href = "/";
    return null;
  }
  return (
    <div className="flex flex-col justify-center items-center min-h-screen overflow-hidden w-full">
      <div className="flex flex-row gap-3 justify-center items-center text-gray-800 font-semibold text-2xl">
        <Image
          src={logoElement}
          className="w-[26px] h-[26px]"
          sizes="80"
          alt="Logo Element"
        />
        CopyMate
      </div>
      <div className="flex flex-col gap-3 justify-center items-center mt-4  ">
        <h1 className="text-2xl font-bold">Buat Akun Baru</h1>
        <p className="text-gray-600 text-sm -mt-4">
          Awal Kemajuan Anda Ada Disini
        </p>
      </div>
      <div className="px-2 py-1 mt-5 flex flex-col min-w-[300px] justify-center">
        <div
          className="w-[100%] cursor-pointer p-3 text-center font-semibold mt-3 text-gray-900 bg-blue-100 text-sm inset-shadow-sm inset-shadow-white rounded-xl flex flex-row justify-center items-center gap-3"
          onClick={() => signIn("google")}
        >
          <Image src={googleLogo} sizes="20" alt="Google Logo" /> Masuk dengan
          Google
        </div>
        <p className="text-gray-600 text-sm mt-4 text-right">
          Belum memiliki akun?{" "}
          <a href="/daftar" className="text-blue-500 cursor-pointer">
            Daftar
          </a>
        </p>
      </div>
    </div>
  );
}
