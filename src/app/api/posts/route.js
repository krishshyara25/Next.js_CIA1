import React from 'react';
import { useEffect, useState } from 'react';

export async function GET() {
    const res = await fetch('https://jsonplaceholder.typicode.com/posts');
    const posts = await res.json();
    return Response.json(posts.slice(0, 5));
}

