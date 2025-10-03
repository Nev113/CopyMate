export default function StartedChat() {
  return (
    <div className="mt-5 p-3 rounded-xl backdrop-blur-xl min-w-2xl">
      <div className="flex flex-row gap-1">
        <input
          className=" focus:outline-none w-full rounded-full py-2 px-3 text-sm bg-gray-50 text-gray-800"
          type="text"
        />
        <button className="opacity-80 bg-radial-t text-gray-50 shadow-inner rounded-full px-6 py-2 cursor-pointer border-3 border-gray-400 inset-shadow-sm inset-shadow-white hover:opacity-100 transition-opacity duration-300">
          Kirim
        </button>
      </div>
    </div>
  );
}
