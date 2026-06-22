"use client";

import { useRef, useState } from "react";
import Image from "next/image";

import { FaRegFaceSmile } from "react-icons/fa6";
import { IoLocationOutline } from "react-icons/io5";
import { RiCalendarScheduleLine } from "react-icons/ri";
import { TbPhoto } from "react-icons/tb";
import EmojiPicker, { EmojiClickData, Theme } from "emoji-picker-react";

import { Button } from "../ui/button";
import { RxCross2 } from "react-icons/rx";
import { useGetUser } from "@/customhooks/useGetUser";
import { usePostTweet } from "@/customhooks/useTweets";
import { SpinnerCircularFixed } from "spinners-react";

export default function CreatePosts() {
  const [post, setPost] = useState("");
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [tweetImage, setTweetImage] = useState<File | null>(null);
  const [showPicker, setShowPicker] = useState(false);
  const isDisabled = post.trim() === "" && !imagePreview;
  const fileref = useRef<HTMLInputElement | null>(null);
  const { profile, loading, session, gettingSession } = useGetUser();
  const { mutate, isPending } = usePostTweet();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImagePreview(URL.createObjectURL(file));
      setTweetImage(file);
    }
  };

  const removeImage = () => {
    setImagePreview(null);
    if (fileref.current) fileref.current.value = "";
    setTweetImage(null);
  };

  const onEmojiClick = (emojiData: EmojiClickData) => {
    setPost((prev) => prev + emojiData.emoji);
  };

  const PostTweet = () => {
    if (!post.trim() && !tweetImage) return;
    if (!session?.user.id) return;

    mutate(
      {
        userId: session.user.id,
        content: post || null,
        tweetImage: tweetImage || null,
      },
      {
        onSuccess: () => {
          setPost("");
          setImagePreview(null);
          setTweetImage(null);
        },
        onError: (error) => {
          console.error("Error posting tweet:", error.message);
        },
      },
    );
  };

  if (loading)
    return (
      <div className="flex justify-center items-center py-4">
        <SpinnerCircularFixed color="#1DA1F2" size={25} />
      </div>
    );
  if (gettingSession)
    return (
      <div className="flex justify-center items-center py-4">
        <SpinnerCircularFixed color="#1DA1F2" size={25} />
      </div>
    );
  if (!session) return null;
  if (!profile) return null;

  return (
    <div
      className={`flex gap-4 p-4 border border-border ${isPending ? "opacity-30" : ""}`}
    >
      {profile?.avatar_url && (
        <Image
          src={profile.avatar_url}
          alt="Profile Picture"
          width={40}
          height={40}
          className="w-10 h-10 object-cover rounded-full shrink-0"
        />
      )}
      <div className="w-full">
        <textarea
          placeholder="What's happening?"
          className="w-full bg-transparent outline-none resize-none text-xl text-white placeholder:text"
          value={post}
          onChange={(e) => setPost(e.target.value)}
        />
        {imagePreview && (
          <div className="h-60 md:h-100 rounded-lg overflow-hidden border border-border mb-10 relative">
            <Image
              src={imagePreview}
              alt="Preview Image"
              width={500}
              height={500}
              className="w-full h-full object-cover"
            />
            <Button
              className="absolute top-5 right-5 bg-gray-600 w-10 h-10 text-2xl rounded-full opacity-50 cursor-pointer grid place-items-center"
              onClick={removeImage}
            >
              <RxCross2 />
            </Button>
          </div>
        )}

        <div className="flex items-center justify-between gap-4 border-t border-border py-4">
          <div className="flex gap-4">
            <div
              className="text-primary cursor-pointer"
              onClick={() => fileref.current?.click()}
            >
              <TbPhoto size={20} />
            </div>
            <div
              className="text-primary cursor-pointer"
              onClick={() => setShowPicker(!showPicker)}
            >
              <FaRegFaceSmile size={20} />
            </div>
            <div className="text-primary cursor-pointer">
              <IoLocationOutline size={20} />
            </div>
            <div className="text-primary cursor-pointer">
              <RiCalendarScheduleLine size={20} />
            </div>
          </div>
          {isDisabled ? (
            <Button
              className="bg-secondary-text text-black px-5 py-2 font-semibold rounded-full cursor-pointer"
              disabled
            >
              Post
            </Button>
          ) : (
            <Button
              onClick={PostTweet}
              className="bg-white text-black px-5 py-2 font-semibold rounded-full cursor-pointer"
            >
              Post
            </Button>
          )}
          {showPicker && (
            <div className="fixed z-10 top-50 left-1/2 w-[90%] max-w-2xl -translate-x-1/2">
              <EmojiPicker
                theme={Theme.DARK}
                onEmojiClick={onEmojiClick}
                style={{
                  width: "100%",
                  background: "black",
                }}
              />
            </div>
          )}
        </div>
        <input
          type="file"
          ref={fileref}
          className="hidden"
          onChange={handleFileChange}
        />
      </div>
    </div>
  );
}
