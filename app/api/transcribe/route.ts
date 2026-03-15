import { NextResponse } from 'next/server';
import OpenAI from 'openai';

// This will use the OPENAI_API_KEY environment variable if defined
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || 'mock-key-for-ui',
});

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File;
    
    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 });
    }

    if (!process.env.OPENAI_API_KEY) {
      // Mock mode for local testing without key
      console.log("MOCK MODE: Simulating Whisper API call for", file.name);
      await new Promise(resolve => setTimeout(resolve, 3000));
      return NextResponse.json({ 
        text: `(This is a simulated transcription because OPENAI_API_KEY is not set in .env.local). \n\nWelcome to My Tools platform! This is a demonstration of the Speech-to-Text capability. The actual implementation uses OpenAI's Whisper API, which provides highly accurate transcription across dozens of languages including Arabic and English.` 
      });
    }

    // Actual API Call
    const transcription = await openai.audio.transcriptions.create({
      file: file,
      model: 'whisper-1',
    });

    return NextResponse.json({ text: transcription.text });
    
  } catch (error: any) {
    console.error('Transcription error:', error);
    return NextResponse.json({ error: error.message || 'Error processing audio' }, { status: 500 });
  }
}
