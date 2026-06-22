import LeftSideBar from "@/components/common/left-side-bar";
import RightSideBar from "@/components/common/righ-side-bar";
import QueryProviders from "@/provider/QueryProviders";

export default function Layout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <QueryProviders>
        <LeftSideBar />
        <div className="mr-2 md:mr-10 xl:mr-110 lg:ml-100 ml-12 min-h-screen border border-border mb-20">
          {children}
        </div>
        <RightSideBar />
      </QueryProviders>
    </>
  );
}
