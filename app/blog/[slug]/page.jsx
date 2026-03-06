
import Link from "next/link";
import Image from "next/image";
import db from "@/lib/db";

export default async function Page({ params }) {


    const { slug } = await params;   // important


    const data = await fetch(`https://api.vercel.app/blog/${slug}`)
    const post = await data.json();

    //const data2 = await fetch('http://localhost:3000/api/posts')
    //const posts2 = await data2.json();

    const [posts2] = await db.query("SELECT * FROM posts");


    return (
        <>
            <Link href='/blog' className="link">Back</Link>
            <Image src='/download.jfif' width={100} height ={100} alt ='Hello Image'></Image>
               <section className="blog-post">

                <h2>Title: {post.title}</h2>
                <p>
                    <strong>Description:</strong> {post.content}
                </p>
                <p>
                    <strong>Author:</strong> {post.author}
                </p>
                <p>
                    <strong>Date:</strong> {post.date}
                </p>
                <p>
                    <strong>Category:</strong> {post.category}
                </p>
            </section>



            <div className="container">
                <h2>My Blog Posts</h2>

                {posts2.map(post => (
                    <div key={post.id}>
                    <h4>{post.title}</h4>
                    <p>{post.content}</p>
                    </div>
                ))}
                </div>
        </>
    )
}