import fetch from 'node-fetch';

export async function DELETE(request, { params }) {
    const { id } = params;

    // Forward the DELETE request to the external API
    const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
        method: 'DELETE',
    });

    // Get the response data (jsonplaceholder returns an empty object)
    const data = await response.json();

    return new Response(JSON.stringify({
        message: `Post with ID ${id} deleted.`,
        apiResponse: data,
    }), {
        status: response.status,
        headers: { 'Content-Type': 'application/json' },
    });
}