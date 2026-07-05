import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import Posts from "./blog/components/posts";

export default async function Home() {
  const data = await fetch("https://jsonplaceholder.typicode.com/posts",{cache:"no-store"});
  const posts = await data.json();

  // return <div className="flex h-8 items-center justify-between m-13">
  //   {posts.map((post: { id: number; title: string; body: string }) => (
  //     <div key={post.id} className="border border-gray-200 rounded-lg p-4">
  //       <h2 className="text-red-500 text-lg font-bold">{post.title}</h2>
  //       <p className="text-sm">{post.body}</p>
  //     </div>
  //   ))}
   
  // </div>

  //promises passing to another component
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Posts posts={posts} />
    </Suspense>
  );
}
