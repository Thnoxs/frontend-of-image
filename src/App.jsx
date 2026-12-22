import { useState } from "react";
import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

export default function App() {
  const [data, setdata] = useState(null);
  const [info, setInfo] = useState({
    id: null,
    loading: false,
    message: "Please Upload Your file",
  });
  const upload = async (e) => {
    e.preventDefault();
    setInfo({ ...info, loading: true, message: "Uploading...🚀" });
    try {
      const req = await fetch(`https://i-299w.onrender.com`, {
        method: "POST",
        body: data,
      });
      const res = await req.json();
      setInfo({
        ...info,
        loading: res.isLoading,
        message: "The file has been uploaded! ✅",
        id: Number(res.messageId),
      });
    } catch (error) {
      setInfo({ ...info, message: `⚠️: ${error.message}` });
      console.log(`⚠️: ${error.message}`);
    }
  };
  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const formData = new FormData();
    formData.append("image", file);
    setdata(formData);
  };

  return (
    <main className="h-screen w-screen bg-slate-900 text-white">
      <section className="w-full h-full flex flex-col justify-center items-center">
        <form onSubmit={upload}>
          <input
            className="w-100 bg-slate-700 py-2 px-10 cursor-pointer text-white/80 hover:text-white"
            type="file"
            accept="image/*"
            required
            onChange={(e) => handleUpload(e)}
          />
          <input type="submit" className="bg-sky-500 px-5 py-2" />
        </form>
        <div className="mt-10">{info.id !== null && <h1>{`https://i-299w.onrender.com/image/${info.id}`}</h1>}</div>
      </section>
    </main>
  );
}
