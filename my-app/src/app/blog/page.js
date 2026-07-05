import { title } from "process";
import Link from "next/link";

export default function Blog() {
    const post = [
        {
            id:1,
            title:"Post 1",
            description:"This is post 1"
        },
        {
            id:2,
            title:"Post 2",
            description:"This is post 2"
        }
    ]
    
    return <div>
        <div className="flex h-8 items-center justify-between">
    <nav><Link href="/">Logo</Link></nav>
    <nav><Link href="/about">About</Link></nav>
    <nav><Link href="/contact">Contact</Link></nav>
    <nav><Link href="/blog">Blog</Link></nav>
  </div>
        {post.map((p) => {return <div key={p.id}>
             <Link href={`/blog/${p.id}`}><h2>{p.title}</h2></Link>
            <p>{p.description}</p>
        </div>})}
    </div>
}