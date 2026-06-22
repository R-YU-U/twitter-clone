import CreatePosts from "@/components/common/create-posts";
import Posts from "@/components/common/posts";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div>
      <div className="grid grid-cols-2 border border-border h-14 text-white">
        <Button className="h-full font-semibold cursor-pointer bg-transparent hover:bg-hover">
          For You
        </Button>
        <Button className="h-full font-semibold cursor-pointer bg-transparent hover:bg-hover">
          Following
        </Button>
      </div>
      <CreatePosts />
      <Posts />
    </div>
  );
}
