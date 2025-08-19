import { NextResponse } from 'next/server';

export async function PUT(request, { params }) {
    const { id } = params;

    const updatedPost = {
        title: 'Updated Title',
        body: 'This is the updated body.',
        userId: 1,
    };

    try {
        const apiRes = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(updatedPost),
        });

        const result = await apiRes.json();

        return NextResponse.json(result);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to update post.' }, { status: 500 });
    }
}