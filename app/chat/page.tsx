"use client";
import Navbar from "@/components/navbar";
import chatHead from "@/public/chat-head.svg";
import Image from "next/image";
import { useRef, useState } from "react";

export default function ChatPage() {
  const [selected, setSelected] = useState(0);
  const data = [
    {
      title: "Header Generator",
      desc: "Membuat header yang menarik untuk artikel atau postingan blog",
      prompt: 0,
    },
    {
      title: "Social Media Caption",
      desc: "Membuat caption yang menarik untuk media sosial",
      prompt: 1,
    },
    {
      title: "Custom Prompt",
      desc: "Membuat prompt kustom yang sesuai dengan kebutuhan Anda",
      prompt: 2,
    },
  ];

  const handlePromptClick = (promptIndex: number) => {
    console.log(`Prompt ${promptIndex} clicked`);
    setSelected(promptIndex);
  };

  const select = useRef<HTMLDivElement>(null);

  return (
    <div>
      <Navbar />
      <div className="flex-1 flex items-center justify-center w-full max-h-[300px] mt-5 bg-gray-50 rounded-2xl ">
        <div className="flex flex-col items-center justify-center gap-1 h-100">
          <Image
            src={chatHead}
            width={70}
            height={70}
            alt="Header SVG"
            className="w-auto h-auto mb-5"
          />
          <h1 className="text-xl font-semibold text-gray-800">
            Halo? ada yang bisa saya bantu?
          </h1>
          <p className="text-gray-600">Teks apa yang anda butuhkan.</p>
          <div className="flex gap-2 flex-row mt-5 *:cursor-pointer *:max-w-[240px]">
            <div
              className={`p-4 rounded-xl bg-gray-100 hover:bg-gray-300 border-0 ${
                selected === 0 ? "" : ""
              } outline-gray-700 transition-all duration-100 ${
                selected === 0
                  ? "bg-gradient-to-br from-gray-800 to-gray-600 *:text-gray-400"
                  : ""
              }`}
              onClick={() => handlePromptClick(0)}
            >
              <div className={`flex flex-row gap-2 items-center`}>
                <div className="w-3 h-3 rounded-sm bg-radial-t"></div>
                <h3
                  className={`font-semibold text-md ${
                    selected === 0 ? "text-gray-100" : "text-gray-700"
                  }`}
                >
                  Header Generator
                </h3>
              </div>
              <p className="text-gray-600 text-sm">
                Membuat header yang menarik untuk artikel atau postingan blog
              </p>
            </div>
            <div
              className="p-4 rounded-xl bg-gray-100 border-0 hover:outline-2 outline-gray-700 transition-all duration-200 "
              onClick={() => handlePromptClick(1)}
              ref={select}
            >
              <div className="flex flex-row gap-2 items-center">
                <div className="w-3 h-3 rounded-sm bg-radial-t"></div>
                <h3 className="font-semibold text-gray-700 text-md">
                  Social Media Caption
                </h3>
              </div>
              <p className="text-gray-600 text-sm">
                Membuat caption yang menarik untuk media sosial
              </p>
            </div>
            <div
              className="p-4 rounded-xl bg-gray-100 border-0 hover:outline-2 outline-gray-700 transition-all duration-200 "
              onClick={() => handlePromptClick(2)}
              ref={select}
            >
              <div className="flex flex-row gap-2 items-center">
                <div className="w-3 h-3 rounded-sm bg-radial-t"></div>
                <h3 className="font-semibold text-gray-700 text-md">
                  Custom Prompt
                </h3>
              </div>
              <p className="text-gray-600 text-sm">
                Membuat prompt kustom yang sesuai dengan kebutuhan Anda
              </p>
            </div>
          </div>
        </div>
        <div className="max-w-[860px] p-3 fixed bottom-10 rounded-3xl bg-gray-50 border-1 border-gray-100 flex flex-col gap-3 items-center">
          <input
            type="textarea"
            className="p-2 w-[820px] focus:outline-none text-gray-600"
          />
          <div className="flex flex-row w-full justify-between items-center">
            <div className="flex flex-row gap-2 mr-3">
              <select className="p-2 rounded-full bg-gray-100 text-sm text-gray-600 focus:outline-none">
                <option>Bahasa Indonesia</option>
                <option>English</option>
                <option>Español</option>
                <option>Français</option>
                <option>Deutsch</option>
              </select>
            </div>
            <button className="opacity-80 bg-radial-t text-gray-50 shadow-inner rounded-full px-6 py-2 cursor-pointer border-3 border-gray-400 inset-shadow-sm inset-shadow-white hover:opacity-100 transition-opacity duration-300">
              Kirim
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
