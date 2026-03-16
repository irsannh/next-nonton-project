import { apiKey } from "@/constant";
import type { Metadata } from "next";

async function fetchVideo(id: string) {
  const url = new URL(
    `https://www.googleapis.com/youtube/v3/videos?id=${id}&key=${apiKey}`,
  );

  url.searchParams.set("part", "snippet");
  url.searchParams.set("type", "video");

  try {
    const video = await fetch(url);

    return video.json();
  } catch (error) {
    console.error(error);
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const video = await fetchVideo(id);

  return {
    title: video.items[0].snippet.title,
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const videoSrc = `https://www.youtube.com/embed/${id}`;
  const video = await fetchVideo(id);

  return (
    <div className="px-8 grid grid-cols-10 gap-4">
      <div className="col-span-7">
        <div className="w-full">
          <iframe src={videoSrc} className="w-full h-[35rem]" />
        </div>
        <div className="flex flex-col gap-1">
          <h2 className="font-bold text-lg">{video.items[0].snippet.title}</h2>
          <h5 className="font-bold text-sm">
            {video.items[0].snippet.channelTitle}
          </h5>
          <p className="text-slate-400 text-base">
            {video.items[0].snippet.description}
          </p>
        </div>
      </div>
    </div>
  );
}
