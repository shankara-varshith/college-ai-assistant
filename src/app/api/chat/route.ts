import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const userMessage = body.message;

    // Simulate network delay for AI thinking (1.5 seconds)
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Mock responses based on keywords
    let reply = "That's an interesting question! As an AI, I'm here to help you navigate college life. How else can I assist you?";
    
    const lowerMsg = userMessage.toLowerCase();
    if (lowerMsg.includes('schedule') || lowerMsg.includes('classes')) {
      reply = "I see you're asking about your schedule. Don't forget that your Intro to Computer Science class is tomorrow at 10:00 AM in Room 304. Would you like me to add a reminder to your tasks?";
    } else if (lowerMsg.includes('task') || lowerMsg.includes('assignment')) {
      reply = "Staying on top of assignments is key! You can switch over to the Task Manager view to organize your To-Do list. Let me know if you need help breaking down a large project into smaller steps.";
    } else if (lowerMsg.includes('hello') || lowerMsg.includes('hi')) {
      reply = "Hello! I hope you're having a great semester. What's on your mind today?";
    }

    return NextResponse.json({ reply });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to process request' }, { status: 500 });
  }
}
