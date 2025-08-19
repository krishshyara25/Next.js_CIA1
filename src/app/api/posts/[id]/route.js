export async function GET(request, { params }) {
    const { id } = params;

    const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);

    if (!response.ok) {
        return new Response(
            JSON.stringify({ error: 'Post not found' }),
            {
                status: response.status,
                headers: { 'Content-Type': 'application/json' },
            }
        );
    }

    const data = await response.json();

    return new Response(
        JSON.stringify({
            title: data.title,
            body: data.body,
        }),
        {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
        }
    );
}