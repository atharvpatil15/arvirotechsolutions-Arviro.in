import { NextResponse } from 'next/server';
import { createClient } from 'next-sanity';
import { apiVersion, dataset, projectId } from '../../../sanity/env';

const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: false,
  token: process.env.SANITY_API_TOKEN,
});

export async function POST(req: Request) {
  try {
    if (!process.env.SANITY_API_TOKEN) {
      console.error('CRITICAL: SANITY_API_TOKEN is missing from environment variables.');
      return NextResponse.json({ message: 'Server configuration error' }, { status: 500 });
    }

    const body = await req.json();
    const { name, email, service, challenge, message } = body;

    if (!name || !email) {
      return NextResponse.json({ message: 'Name and email are required' }, { status: 400 });
    }

    const doc = {
      _type: 'contactSubmission',
      name,
      email,
      service,
      challenge,
      message,
      status: 'new',
    };

    await client.create(doc);
    return NextResponse.json({ message: 'Success' }, { status: 200 });
  } catch (err: unknown) {
    const error = err as { message?: string; statusCode?: number; responseBody?: unknown };
    console.error('Submission error details:', {
      message: error.message,
      statusCode: error.statusCode,
      response: error.responseBody
    });

    if (error.statusCode === 403) {
      console.error('HELPFUL HINT: Your SANITY_API_TOKEN likely lacks "create" permissions. Please ensure it has at least the "Editor" or "Contributor" role.');
    }

    return NextResponse.json({ message: 'Error submitting form' }, { status: 500 });
  }
}
