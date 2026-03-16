/* eslint-disable @typescript-eslint/no-explicit-any */
import VideoItem from "./video-item";

export default function VideoList({ videos }: { videos: any }) {
  return (
    <div className="grid grid-cols-4 gap-8">
      {videos.map((video: any) => (
        <div key={video.id.videoId ?? video.etag}>
          <VideoItem video={video} />
        </div>
      ))}
    </div>
  );
}
