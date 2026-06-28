const Groq = require('groq-sdk');

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

// @route   POST /api/ai/chat
// @desc    Chat with AI Assistant
// @access  Private
const chatWithAI = async (req, res) => {
  const { message, context } = req.body;

  try {
    const completion = await groq.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: 'You are a helpful and concise productivity assistant for a Task Tracker application. Answer the user\'s questions about productivity, or help them manage their tasks. Keep your answers brief and encouraging.'
        },
        ...context, // Previous conversation history if any
        {
          role: 'user',
          content: message
        }
      ],
      model: 'llama-3.1-8b-instant',
    });

    res.json({ reply: completion.choices[0].message.content });
  } catch (error) {
    console.error('Groq AI Error:', error);
    res.status(500).json({ message: 'Failed to communicate with AI' });
  }
};

// @route   POST /api/ai/breakdown
// @desc    Generate subtasks for a given task
// @access  Private
const generateSubtasks = async (req, res) => {
  const { title, description } = req.body;

  try {
    const prompt = `Break down the following task into 3 to 5 actionable subtasks. Return ONLY a JSON array of strings, where each string is a subtask. Do not return any other text, markdown, or explanation.\n\nTask Title: ${title}\nDescription: ${description || 'N/A'}`;
    
    const completion = await groq.chat.completions.create({
      messages: [
        {
          role: 'user',
          content: prompt
        }
      ],
      model: 'llama-3.1-8b-instant',
      response_format: { type: 'json_object' } // Some models support this, if not we parse it manually. We'll stick to a simple string parse to be safe.
    });

    const reply = completion.choices[0].message.content;
    let subtasks = [];
    
    // Attempt to parse JSON array from the response string
    try {
      // Find the first '[' and last ']' to extract JSON array
      const start = reply.indexOf('[');
      const end = reply.lastIndexOf(']');
      if (start !== -1 && end !== -1) {
        subtasks = JSON.parse(reply.substring(start, end + 1));
      } else {
        // Fallback: split by newlines if the AI didn't format as JSON
        subtasks = reply.split('\n').map(s => s.replace(/^[-\d.\s]+/, '').trim()).filter(Boolean);
      }
    } catch (e) {
      // Fallback: split by newlines
      subtasks = reply.split('\n').map(s => s.replace(/^[-\d.\s]+/, '').trim()).filter(Boolean);
    }

    res.json({ subtasks });
  } catch (error) {
    console.error('Groq AI Error:', error);
    res.status(500).json({ message: 'Failed to generate subtasks' });
  }
};

// @route   POST /api/ai/categorize
// @desc    Auto-categorize and prioritize a task based on its title
// @access  Private
const autoCategorize = async (req, res) => {
  const { title } = req.body;

  try {
    const prompt = `Analyze the following task title and determine its Category and Priority. 
    Allowed Categories: 'Work', 'Personal', 'Shopping', 'Health', 'Finance', 'Other'.
    Allowed Priorities: 'Low', 'Medium', 'High', 'Urgent'.
    
    Task Title: "${title}"
    
    Return ONLY a JSON object with two keys: "category" and "priority". Example: {"category": "Work", "priority": "High"}`;

    const completion = await groq.chat.completions.create({
      messages: [
        { role: 'user', content: prompt }
      ],
      model: 'llama-3.1-8b-instant',
    });

    const reply = completion.choices[0].message.content;
    let result = { category: 'Other', priority: 'Medium' };

    try {
      const start = reply.indexOf('{');
      const end = reply.lastIndexOf('}');
      if (start !== -1 && end !== -1) {
        result = JSON.parse(reply.substring(start, end + 1));
      }
    } catch (e) {
      console.error('Failed to parse categorization JSON');
    }

    // Validate enum values
    const validCategories = ['Work', 'Personal', 'Shopping', 'Health', 'Finance', 'Other'];
    const validPriorities = ['Low', 'Medium', 'High', 'Urgent'];
    
    if (!validCategories.includes(result.category)) result.category = 'Other';
    if (!validPriorities.includes(result.priority)) result.priority = 'Medium';

    res.json(result);
  } catch (error) {
    console.error('Groq AI Error:', error);
    res.status(500).json({ message: 'Failed to categorize task' });
  }
};

module.exports = {
  chatWithAI,
  generateSubtasks,
  autoCategorize,
};
