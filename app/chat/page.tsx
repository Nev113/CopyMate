"use client";
import Navbar from "@/components/navbar";
import chatHead from "@/public/chat-head.svg";
import Image from "next/image";
import { useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { CopyIcon, CheckIcon, TrashIcon } from "@/components/icons";
import { useSearchParams } from "next/navigation";
import { text } from "stream/consumers";

export default function ChatPage() {
  const [selected, setSelected] = useState(0);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [messages, setMessages] = useState<{ role: string; content: string }[]>(
    []
  );
  const [copyStatus, setCopyStatus] = useState<{ [key: number]: boolean }>({});
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { textArgs } = useSearchParams();
  if (textArgs) {
    console.log(textArgs.get("text"));
  } 
  const clearChat = () => {
    setMessages([]);
    setCopyStatus({});
  };

  const copyToClipboard = async (text: string, index: number) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopyStatus((prev) => ({ ...prev, [index]: true }));
      setTimeout(() => {
        setCopyStatus((prev) => ({ ...prev, [index]: false }));
      }, 2000);
    } catch (err) {
      console.error("Failed to copy text: ", err);
    }
  };

  const removeFile = () => {
    setSelectedFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };
  const [inputMessage, setInputMessage] = useState("");
  const [promptType, setPromptType] = useState("Header Generator");
  const [language, setLanguage] = useState("Bahasa Indonesia");
  const [tone, setTone] = useState("Formal");
  const [isUploading, setIsUploading] = useState(false);

  const sendMessage = async () => {
    if (!inputMessage.trim() && !selectedFile) return;

    const formData = new FormData();
    formData.append(
      "messages",
      JSON.stringify([...messages, { role: "user", content: inputMessage }])
    );
    formData.append(
      "config",
      JSON.stringify({
        promptType,
        language,
        tone,
        hasAttachment: !!selectedFile,
      })
    );

    if (selectedFile) {
      formData.append("file", selectedFile);
      setIsUploading(true);
    }

    const newMessage = { role: "user", content: inputMessage };
    setMessages((prev) => [...prev, newMessage]);
    setInputMessage("");

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        body: formData,
      });
      setSelectedFile(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }

      const data = await response.json();
      if (data.text) {
        setMessages((prev) => [
          ...prev,
          { role: "assistant", content: data.text },
        ]);
      }
    } catch (error) {
      console.error("Error sending message:", error);
    }
  };

  const handlePromptClick = (promptIndex: number) => {
    setSelected(promptIndex);
  };

  return (
    <div>
      <Navbar />
      <div className="flex-1 flex w-full max-h-[300px] rounded-2xl">
        {messages.length > 0 && (
          <button
            onClick={clearChat}
            className="fixed top-20 cursor-pointer mt-3 p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors duration-200 flex items-center gap-2"
          >
            <TrashIcon className="w-5 h-5" />
            Hapus Chat
          </button>
        )}
        {messages.length === 0 ? (
          <div className="flex flex-col w-full items-center justify-center gap-1 h-100">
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
                  <div className="w-3 h-3 rounded-sm bg-radial-t outline-3 outline-gray-200"></div>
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
                className={`p-4 rounded-xl bg-gray-100 hover:bg-gray-300 border-0 ${
                  selected === 1 ? "" : ""
                } outline-gray-700 transition-all duration-100 ${
                  selected === 1
                    ? "bg-gradient-to-br from-gray-800 to-gray-600 *:text-gray-400"
                    : ""
                }`}
                onClick={() => handlePromptClick(1)}
              >
                <div className="flex flex-row gap-2 items-center">
                  <div className="w-3 h-3 rounded-sm bg-radial-t outline-3 outline-gray-200"></div>
                  <h3
                    className={`font-semibold text-md ${
                      selected === 1 ? "text-gray-100" : "text-gray-700"
                    }`}
                  >
                    Social Media Caption
                  </h3>
                </div>
                <p className="text-gray-600 text-sm">
                  Membuat caption yang menarik untuk media sosial
                </p>
              </div>
              <div
                className={`p-4 rounded-xl bg-gray-100 hover:bg-gray-300 border-0 ${
                  selected === 2 ? "" : ""
                } outline-gray-700 transition-all duration-100 ${
                  selected === 2
                    ? "bg-gradient-to-br from-gray-800 to-gray-600 *:text-gray-400"
                    : ""
                }`}
                onClick={() => handlePromptClick(2)}
              >
                <div className="flex flex-row gap-2 items-center">
                  <div className="w-3 h-3 rounded-sm bg-radial-t outline-3 outline-gray-200"></div>
                  <h3
                    className={`font-semibold text-md ${
                      selected === 2 ? "text-gray-100" : "text-gray-700"
                    }`}
                  >
                    Custom Prompt
                  </h3>
                </div>
                <p className="text-gray-600 text-sm">
                  Membuat prompt kustom yang sesuai dengan kebutuhan Anda
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex flex-col w-full overflow-y-scroll max-h-[800px] pt-5 scroll-hide">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`p-3 rounded-2xl mb-3 ${
                  message.role === "user"
                    ? "bg-gray-100 self-end mr-5"
                    : "self-start ml-5"
                }`}
              >
                <div className="text-gray-700 prose">
                  <ReactMarkdown remarkPlugins={[remarkGfm]}>
                    {message.content}
                  </ReactMarkdown>
                </div>
                {message.role === "assistant" && (
                  <button
                    onClick={() => copyToClipboard(message.content, index)}
                    className="mt-2 text-sm text-gray-500 hover:text-gray-700 flex items-center gap-1"
                  >
                    {copyStatus[index] ? (
                      <>
                        <CheckIcon className="w-4 h-4 cursor-pointer" />
                        Tersalin!
                      </>
                    ) : (
                      <>
                        <CopyIcon className="w-4 h-4 cursor-pointer" />
                        Salin teks
                      </>
                    )}
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
        <div className="max-w-[860px] p-3 fixed bottom-10 rounded-3xl bg-gray-50 border-1 border-gray-100 flex flex-col gap-3 items-center">
          <input
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && sendMessage()}
            placeholder="Ketik pesan..."
            className="p-2 w-[820px] focus:outline-none text-gray-600"
          />
          <div className="flex flex-row w-full justify-between items-center flex-wrap">
            <div className="flex flex-row gap-2 mr-3">
              <input
                ref={fileInputRef}
                type="file"
                id="fileInput"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    setSelectedFile(file);
                  }
                }}
              />
              <div className="flex items-center gap-2">
                <label htmlFor="fileInput" className="cursor-pointer">
                  <div className="p-2 px-3 rounded-full bg-gray-100 text-sm text-gray-600 focus:outline-none focus:rounded-2xl hover:bg-gray-200 transition-colors duration-200">
                    {selectedFile ? selectedFile.name : "Upload File"}
                  </div>
                </label>
                {selectedFile && (
                  <button
                    onClick={removeFile}
                    className="p-1 rounded-full hover:bg-gray-200 transition-colors duration-200"
                    title="Remove file"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <line x1="18" y1="6" x2="6" y2="18" />
                      <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                  </button>
                )}
              </div>
              <select
                value={promptType}
                onChange={(e) => setPromptType(e.target.value)}
                className="p-2 px-3 rounded-full bg-gray-100 text-sm text-gray-600 focus:outline-none focus:rounded-2xl"
              >
                <option>Header Generator</option>
                <option>Social Media Caption</option>
                <option>Custom Prompt</option>
              </select>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="p-2 px-3 rounded-full bg-gray-100 text-sm text-gray-600 focus:outline-none focus:rounded-2xl"
              >
                <option>Bahasa Indonesia</option>
                <option>English</option>
                <option>Español</option>
                <option>Français</option>
                <option>Deutsch</option>
              </select>
              <select
                value={tone}
                onChange={(e) => setTone(e.target.value)}
                className="p-2 px-3 rounded-full bg-gray-100 text-sm text-gray-600 focus:outline-none focus:rounded-2xl"
              >
                <option>Formal</option>
                <option>Informal</option>
                <option>Optimistic</option>
                <option>Witty</option>
                <option>Professional</option>
              </select>
            </div>
            <button
              onClick={sendMessage}
              className="opacity-80 bg-radial-t text-gray-50 shadow-inner rounded-full px-6 py-2 cursor-pointer border-3 border-gray-400 inset-shadow-sm inset-shadow-white hover:opacity-100 transition-opacity duration-300"
            >
              Kirim
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
