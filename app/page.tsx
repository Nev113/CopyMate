import Navbar from "@/components/navbar";
import Image from "next/image";
import bg1 from "../public/background-1.png";
import StartedChat from "@/components/startedChat";
import frameServ from "../public/frame-serv1.svg";
import bg2 from "../public/background-2.png";
import features2 from "../public/features-2.jpg";
import feature1Items from "../public/items-feature-1.png";
import feature2Items from "../public/items-feature-2.png";
import feature3Items from "../public/items-feature-3.png";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <div>
      <Navbar />
      <Image
        src={bg1}
        alt="Background Image"
        className="absolute w-full h-full top-0 left-0 z-[-1]"
      />
      <div className="w-full min-h-[460px] flex flex-col justify-center items-center">
        <div className="font-semibold text-3xl text-[#1E1E1E] text-center">
          Tingkatkan Kualitas Iklan Anda Dengan
          <br /> Kecerdasan Buatan
          <span className="text-[14px] text-[#3e3e3e] m-auto max-w-[520px] font-normal block pt-3">
            Mendukung UMKM, freelancer dan content creator dalam menghasilkan
            iklan digital yang efektif, cepat dan berorientasi pada hasil
          </span>
        </div>
        <StartedChat />
      </div>
      <Image
        src={bg2}
        alt="Background 2"
        className="w-full h-full absolute z-[-1] left-0"
      />
      <div className="flex flex-col justify-center items-center mt-10 gap-3">
        <div className="py-1 px-3 bg-gray-200 text-gray-400 font-semibold text-sm rounded-full">
          Features
        </div>
        <div className="font-semibold text-xl">
          Apa Saja Yang Anda Butuhkan Disini?
        </div>
        <div className="flex flex-row justify-center items-center gap-6 mt-10">
          <div className="flex flex-col justify-center items-center gap-1">
            <img src={features2.src} sizes="800px" alt="Features 2" />
            <h2 className="text-gray-900 mt-2 font-semibold text-md backdrop-blur-xs text-center">
              AI Copywriting
            </h2>
            <p className="text-sm text-gray-500 text-center">
              Ikuti tren terkini dengan konten yang
              <br /> selalu fresh
            </p>
          </div>
          <div className="flex flex-col justify-center items-center gap-1">
            <div className="bg-slate-300 p-5 pt-10 rounded-3xl min-w-[300px] overflow-hidden max-h-[200px] flex justify-center">
              <div className="w-[230px] h-[200px] bg-gray-100 rounded-4xl rounded-b-none p-5">
                <div className="flex flex-row gap-2">
                  <Image
                    src={frameServ}
                    width={50}
                    height={50}
                    alt="Icon Feature"
                  />
                  <div className="font-semibold text-sm text-gray-300">
                    Headline Produk
                    <span className="block font-semibold text-gray-900 text-xl">
                      Batik Trusmi
                    </span>
                  </div>
                </div>
                <div className="flex flex-col gap-3 mt-2">
                  <div className="h-[10px] w-[100%] bg-gray-300 rounded-full"></div>
                  <div className="h-[10px] w-[100%] bg-gray-300 rounded-full"></div>
                  <div className="h-[10px] w-[70%] bg-gray-300 rounded-full"></div>
                </div>
              </div>
            </div>
            <h2 className="text-gray-900 mt-2 font-semibold text-md backdrop-blur-xs text-center">
              Dukungan Multi-Bahasa
            </h2>
            <p className="text-sm text-gray-500 text-center">
              Jangkauan audiens lebih luas
              <br /> dengan konten dalam berbagai bahasa.
            </p>
          </div>
          <div className="flex flex-col justify-center items-center gap-1">
            <div className="bg-slate-300 p-5 pt-10 rounded-3xl min-w-[300px] overflow-hidden max-h-[200px] flex justify-center">
              <div className="w-[230px] h-[200px] bg-gray-100 rounded-4xl rounded-b-none p-5">
                <div className="flex flex-row gap-2">
                  <Image
                    src={frameServ}
                    width={50}
                    height={50}
                    alt="Icon Feature"
                  />
                  <div className="font-semibold text-sm text-gray-300">
                    Headline Produk
                    <span className="block font-semibold text-gray-900 text-xl">
                      Batik Trusmi
                    </span>
                  </div>
                </div>
                <div className="flex flex-col gap-3 mt-2">
                  <div className="h-[10px] w-[100%] bg-gray-300 rounded-full"></div>
                  <div className="h-[10px] w-[100%] bg-gray-300 rounded-full"></div>
                  <div className="h-[10px] w-[70%] bg-gray-300 rounded-full"></div>
                </div>
              </div>
            </div>
            <h2 className="text-gray-900 mt-2 font-semibold text-md backdrop-blur-xs text-center">
              Kustomisasi Merek
            </h2>
            <p className="text-sm text-gray-500 text-center">
              AI yang mempelajari dan menyesuaikan dengan karakter dan identitas
              merk Anda.
            </p>
          </div>
        </div>
      </div>
      <div className="relative min-h-screen m-auto flex justify-center mt-20">
        <div className="absolute rounded-[36px] p-5 top-[-20px] px-15 py-10 shadow-xl border-1 border-gray-300 m-auto flex items-center flex-col gap-3 bg-white">
          <div className="w-[20%] h-[16px] rounded-full bg-radial-t inset-shadow-white inset-shadow-sm"></div>
          <h3 className="text-gray-900 font-semibold text-xl">
            Layanan Yang Kami Sediakan
          </h3>
          <div className="mt-10 flex flex-row gap-3 *:bg-gradient-to-tl *:from-blue-400 *:to-indigo-500 *:p-2 *:rounded-4xl *:shadow-lg *:border odd:t-[-20px] *:border-gray-300 *:max-w-[240px]">
            <div>
              <Image
                src={feature1Items}
                className="object-cover rounded-3xl w-[100%]"
                alt="prop"
              />
              <div className="text-center font-semibold text-md text-white pt-2">
                Headline Generator
              </div>
            </div>
            <div>
              <Image
                src={feature2Items}
                className="object-cover rounded-3xl w-[100%]"
                alt="prop"
              />
              <div className="text-center font-semibold text-md text-white pt-2">
                Social Media Caption
              </div>
            </div>
            <div>
              <Image
                src={feature3Items}
                className="object-cover rounded-3xl w-[100%]"
                alt="prop"
              />
              <div className="text-center font-semibold text-md text-white pt-2">
                Custom Prompt
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-row gap-[100px] -mt-[150px] mb-[100px]">
        <div className="flex flex-col justify-start items-start">
          <h1 className="font-semibold text-sm leading-12 text-[60px] text-gray-900 mt-20">
            Pertanyaan
            <br />
            Umum
          </h1>
          <p className="text-md text-gray-500">Apa yang ditanyakan?</p>
        </div>
        <div className="flex flex-col gap-3 *:p-3 *:bg-white *:rounded-2xl *:shadow-lg *:min-w-[400px] *:border *:border-gray-300 *:cursor-pointer">
          <div className="flex flex-row gap-4 items-center">
            <span className="w-[40px] h-[40px] font-semibold text-gray-800 text-center flex justify-center items-center rounded-full bg-gray-300">
              1
            </span>
            Apa Itu CopyMate AI?
          </div>
          <div className="flex flex-row gap-4 items-center">
            <span className="w-[40px] h-[40px] font-semibold text-gray-800 text-center flex justify-center items-center rounded-full bg-gray-300">
              1
            </span>
            Apa Itu CopyMate AI?
          </div>
          <div className="flex flex-row gap-4 items-center">
            <span className="w-[40px] h-[40px] font-semibold text-gray-800 text-center flex justify-center items-center rounded-full bg-gray-300">
              1
            </span>
            Apa Itu CopyMate AI?
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
