import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get('q');
  
  if (!query) {
    return NextResponse.json({ error: 'Query parameter is required' }, { status: 400 });
  }

  const pexelsKey = process.env.PEXELS_API_KEY;

  if (!pexelsKey) {
     // Mock data for UI development
     return NextResponse.json({
       photos: [
         { id: 1, src: { medium: 'https://images.pexels.com/photos/1762578/pexels-photo-1762578.jpeg?auto=compress&cs=tinysrgb&w=400' }, photographer: 'Mock User' },
         { id: 2, src: { medium: 'https://images.pexels.com/photos/2088170/pexels-photo-2088170.jpeg?auto=compress&cs=tinysrgb&w=400' }, photographer: 'Mock User' },
         { id: 3, src: { medium: 'https://images.pexels.com/photos/1036936/pexels-photo-1036936.jpeg?auto=compress&cs=tinysrgb&w=400' }, photographer: 'Mock User' },
         { id: 4, src: { medium: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=400' }, photographer: 'Mock User' },
       ]
     });
  }

  try {
    const response = await fetch(`https://api.pexels.com/v1/search?query=${query}&per_page=12`, {
      headers: {
        Authorization: pexelsKey
      }
    });
    
    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch from Pexels' }, { status: 500 });
  }
}
