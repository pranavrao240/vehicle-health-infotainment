"use client";


export default function Posts({ posts }) {
    console.log(posts);
    const postsData = posts;
    return (
        <div className="flex h-8 items-center justify-between m-13">
            {postsData.map((post) => (
                <div key={post.id} className="border border-gray-200 rounded-lg p-4">
                    <h2 className="text-red-500 text-lg font-bold">{post.title}</h2>
                    <p className="text-sm">{post.body}</p>
                </div>
            ))}
        </div>
    );
}