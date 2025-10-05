"use client";

import logoElement from "../../public/logo-el.svg";
import Image from "next/image";
import { signIn, signOut, useSession } from "next-auth/react";
import googleLogo from "../../public/google-logo.svg";
import Cookies from "js-cookie";
import { useState } from "react";
export default function Daftar() {
  const { data: session } = useSession();
  const [username, setUsername] = useState("");
  const handleSetUserData = (userData: any) => {
    Cookies.set("user_data", JSON.stringify(userData), { expires: 7 });
    Cookies.set("username", username, { expires: 7 });
  };

  if (session) {
    handleSetUserData(session.user);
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
      <div className="px-2 py-1 mt-10 flex flex-col min-w-[300px] justify-center">
        <p className="text-gray-600 text-sm pl-2 py-1">Nama Akun</p>
        <input
          type="text"
          className="placeholder:text-sm focus:outline-none h-[40px] text-sm bg-gray-200 rounded-xl w-full px-3 py-2"
          placeholder="John Doe"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <div
          className="w-[100%] cursor-pointer p-3 text-center font-semibold mt-3 text-gray-900 bg-blue-100 text-sm inset-shadow-sm inset-shadow-white rounded-xl flex flex-row justify-center items-center gap-3"
          onClick={() => {
            if (username.trim()) {
              Cookies.set("temp_username", username, { expires: 1 });
              signIn("google");
            } else {
              alert("Mohon isi nama akun terlebih dahulu");
            }
          }}
        >
          <Image src={googleLogo} sizes="20" alt="Google Logo" /> Masuk dengan
          Google
        </div>
        <p className="text-gray-600 text-sm mt-4 text-right">
          Sudah memiliki akun?{" "}
          <a href="/masuk" className="text-blue-500 cursor-pointer">
            Masuk
          </a>
        </p>
      </div>
    </div>
  );
}
