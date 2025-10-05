"use client";
import logoElement from "../public/logo-el.svg";
import Image from "next/image";
import { signOut, useSession } from "next-auth/react";
import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
export default function Navbar() {
  const { data: session } = useSession();
  const [isLogoutVisible, setIsLogoutVisible] = useState(false);
  const profileRef = useRef<HTMLImageElement>(null);
  const logoutBtnRef = useRef<HTMLDivElement>(null);

  return (
    <div className="flex flex-row justify-between items-center transition-all duration-300">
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
        {session?.user ? (
          <div className="">
            {session.user?.image ? (
              <div className="flex flex-row gap-3 items-center">
                <Image
                  src={session.user.image}
                  alt="User Avatar"
                  width={46}
                  height={46}
                  className="rounded-full p-1 border-2 border-gray-300 cursor-pointer bg-slate-50 hover:scale-105 transition-transform duration-200"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src =
                      "../public/background-1.png";
                  }}
                  onClick={() => setIsLogoutVisible(!isLogoutVisible)}
                  ref={profileRef}
                />
                <AnimatePresence>
                  {session && isLogoutVisible && (
                    <motion.div
                      onClick={() => signOut()}
                      className="p-2 px-3 text-md rounded-xl bg-red-400 text-red-50 font-semibold hover:bg-red-500 cursor-pointer"
                      initial={{ x: 80, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      exit={{ x: 80, opacity: 0 }}
                      transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 25,
                      }}
                    >
                      Keluar
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <div className="w-8 h-8 rounded-full bg-gray-300" />
            )}
          </div>
        ) : (
          <div
            onClick={() => (window.location.href = "/daftar")}
            className="cursor-pointer p-2 px-4 rounded-2xl border-4 border-gray-400 bg-slate-900 text-gray-50 font-semibold bg-gradient-to-b from-[#0f172a]  to-[#535c69] inset-shadow-sm inset-shadow-white hover:from-[#111827] hover:to-[#3b82f6] transition-colors duration-300"
          >
            Daftar
          </div>
        )}
      </div>
    </div>
  );
}
