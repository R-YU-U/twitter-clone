"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import { FaRegFaceSmile } from "react-icons/fa6";
import { IoLocationOutline } from "react-icons/io5";
import { RiCalendarScheduleLine } from "react-icons/ri";
import { TbPhoto } from "react-icons/tb";
import { Button } from "../ui/button";
import { RxCross2 } from "react-icons/rx";
import EmojiPicker, { EmojiClickData, Theme } from "emoji-picker-react";
import { Input } from "../ui/input";
import { useCreateComment } from "@/customhooks/useComments";
import { useUserSession } from "@/customhooks/useUserSession";

export default function ReplyPost( {tweetId}: {tweetId: string} ) {
  const [reply, setReply] = useState("");
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [showPicker, setShowPicker] = useState(false);
  const isDisabled = reply.trim() === "" && !imagePreview;
  const fileRef = useRef<HTMLInputElement | null>(null);
  const { session } = useUserSession();
  const { mutate, isPending } = useCreateComment();
  const userId = session?.user.id;

  const removeImage = () => {
    setImagePreview(null);
  };

  const onEmojiClick = (emojiData: EmojiClickData) => {
    setReply((prev) => prev + emojiData.emoji);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const PostComment = () => {
    if(!reply.trim()) return;
    if(!userId) return; 

    mutate({
      userId,
      tweetId,
      content:reply
    }, {
      onSuccess: () => {
        setReply("");
        setImagePreview(null);
      }
    })
  }

  if (!session) return null;
  
  return (
    <div className={`flex gap-4 p-4 border border-border ${isPending ? "opacity-30" : ""}`}>
      <Image
        src="/profile.jpg"
        alt="Profile Picture"
        width={40}
        height={40}
        className="w-10 h-10 object-cover rounded-full shrink-0"
      />
      <div className="w-full">
        <span className="text-secondary-text">Replying to </span>
        <span className="text-blue-400">@johndoe</span>
        <textarea
          placeholder="Post your reply"
          className="w-full bg-transparent outline-none resize-none text-xl text-white placeholder:text"
          value={reply}
          onChange={(e) => setReply(e.target.value)}
        />
        {imagePreview && (
          <div className="h-60 md:h-100 rounded-lg overflow-hidden border border-border mb-10 relative">
            <Image
              src="/profile.jpg"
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
        <div className="flex py-4 justify-between items-center border-t border-border">
          <div className="flex gap-3">
            <div className="text-primary cursor-pointer">
              <TbPhoto size={20} />
            </div>
            <div className="text-primary cursor-pointer">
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
              Reply
            </Button>
          ) : (
            <Button onClick={PostComment} className="bg-white text-black px-5 py-2 font-semibold rounded-full cursor-pointer">
              Reply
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
        <Input
          className="hidden"
          type="file"
          ref={fileRef}
          onChange={handleFileChange}
        />
      </div>
    </div>
  );
}
