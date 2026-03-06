import Link from "next/link";
export default async function FetchApi() {
    const data = await fetch('https://api.vercel.app/blog')
    const posts = await data.json();
    return (

        <><h4>Blog List </h4>
            <ul>
                {posts.map((post) => {

                    return <li key={post.id}> <Link href={`blog/${post.id}`}> {post.title} </Link></li>

                })}
            </ul>

        </>
    )
}