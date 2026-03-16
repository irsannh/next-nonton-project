import { SearchInput } from "@/components/search-input";
import VideoList from "@/components/videos/video-list";
import { apiKey } from "@/constant";

async function fetchVideos(query: string) {
  const url = new URL(
    `https://www.googleapis.com/youtube/v3/search?q=${query}&key=${apiKey}`,
  );

  url.searchParams.set("maxResults", "20");
  url.searchParams.set("part", "snippet");
  url.searchParams.set("type", "video");

  try {
    const videos = await fetch(url);

    return videos.json();
  } catch (error) {
    console.error(error);
  }
}

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string }>;
}) {
  const { query } = await searchParams;
  const videos = await fetchVideos(query);
  console.log(videos);
  return (
    <div>
      <div className="w-[50%]">
        <SearchInput />
      </div>
      <div className="mt-8">
        {/* Video List */}
        <VideoList videos={videos.items} />
      </div>
    </div>
  );
}
