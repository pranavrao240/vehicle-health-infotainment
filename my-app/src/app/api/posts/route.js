export async function GET() {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts');
    const posts = await response.json();
    return Response.json(posts);
}

export async function POST(request) {
    const post = await request.json();
    return Response.json(post);
}