"use client";

import { LiveKitRoom, DisconnectButton, TrackToggle, useTracks, ParticipantTile } from "@livekit/components-react";
import { useEffect, useState } from "react";
import "@livekit/components-styles";
import { useUser } from "@clerk/nextjs";
import { Loader2 } from "lucide-react";
import { Track } from "livekit-client";

type MediaRoomProps = {
  chatId: string;
  video: boolean;
  audio: boolean;
};

export const MediaRoom = ({ chatId, video, audio }: MediaRoomProps) => {
  const { user } = useUser();
  const [token, setToken] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user) return;

    const name =
      [user.firstName, user.lastName].filter(Boolean).join(" ") ||
      user.username ||
      user.primaryEmailAddress?.emailAddress ||
      user.id;

    (async () => {
      try {
        const response = await fetch(
          `/api/livekit?room=${encodeURIComponent(chatId)}&username=${encodeURIComponent(name)}`
        );
        const data = await response.json();
        if (data.error) {
          setError(data.error);
          return;
        }
        setToken(data.token);
      } catch (err) {
        console.error("Failed to get token:", err);
        setError("Failed to connect to video");
      }
    })();
  }, [user, chatId]);

  if (error) {
    return (
      <div className="flex flex-col justify-center items-center flex-1">
        <p className="text-red-500 text-sm">{error}</p>
      </div>
    );
  }

  if (token === "")
    return (
      <div className="flex flex-col justify-center items-center flex-1">
        <Loader2 className="size-7 text-zinc-500 animate-spin my-4" />
        <p className="text-zinc-500 dark:text-zinc-400 text-xs">Loading...</p>
      </div>
    );

  return (
    <LiveKitRoom
      data-lk-theme="default"
      serverUrl={process.env.NEXT_PUBLIC_LIVEKIT_URL}
      token={token}
      connect={true}
      video={video}
      audio={audio}
    >
      <div className="flex flex-col h-full">
        <div className="flex-1">
          <VideoConferenceGrid />
        </div>
        <div className="h-16 border-t border-zinc-700 dark:border-zinc-600 bg-zinc-900 dark:bg-zinc-800 flex items-center justify-center gap-4 px-4">
          <TrackToggle source={Track.Source.Microphone} />
          <TrackToggle source={Track.Source.Camera} />
          <DisconnectButton>
            <div className="bg-red-500 hover:bg-red-600 text-white rounded-md px-4 py-2 text-sm font-medium transition-colors cursor-pointer">
              Leave Call
            </div>
          </DisconnectButton>
        </div>
      </div>
    </LiveKitRoom>
  );
};

function VideoConferenceGrid() {
  const tracks = useTracks(
    [
      { source: Track.Source.Camera, withPlaceholder: false },
      { source: Track.Source.ScreenShare, withPlaceholder: false },
    ]
  );

  return (
    <div className="grid grid-cols-2 gap-2 h-full">
      {tracks.map((track) => (
        <ParticipantTile
          key={`${track.participant.identity}-${track.source}`}
          trackRef={track}
        />
      ))}
    </div>
  );
}
