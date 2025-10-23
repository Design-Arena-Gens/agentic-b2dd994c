export interface AITopic {
  title: string
  simpleExplanation: string
  metaphor: string
  whyItMatters: string
  keywords: string[]
}

// Sample AI topics that can be used for article generation
export const aiTopics: AITopic[] = [
  {
    title: "What is ChatGPT and How Does It Work?",
    simpleExplanation: "Imagine you have a really smart friend who has read almost every book in the world. When you ask them a question, they think about all those books and give you an answer. ChatGPT is like that friend, but it's a computer program!",
    metaphor: "Think of ChatGPT like a super-powered parrot that doesn't just repeat what it hears - it actually understands and can create new sentences by mixing together all the things it learned.",
    whyItMatters: "This means computers can now help us write stories, answer questions, and even help with homework in ways they never could before!",
    keywords: ["ChatGPT", "AI chatbot", "language model", "OpenAI", "conversational AI"]
  },
  {
    title: "Understanding AI Image Generators Like DALL-E and Midjourney",
    simpleExplanation: "Remember when you used to draw pictures with crayons? Now imagine if you could just describe what you want to see, and a magic crayon draws it for you instantly. That's what AI image generators do!",
    metaphor: "It's like having an invisible artist friend who has seen millions of pictures and can instantly paint whatever you describe - whether it's a purple elephant playing soccer or a castle made of cheese!",
    whyItMatters: "Artists, designers, and even regular people can now create amazing pictures without knowing how to draw. It's making art accessible to everyone!",
    keywords: ["AI art", "DALL-E", "Midjourney", "image generation", "text-to-image"]
  },
  {
    title: "What Are Neural Networks? Your Brain's Digital Twin",
    simpleExplanation: "Your brain has tiny things called neurons that work together to help you think. Scientists made computer programs that work the same way - they're called neural networks!",
    metaphor: "Think of it like a team of friends passing a ball. Each friend looks at the ball and decides who to pass it to next. After lots of practice, they get really good at getting the ball to the goal!",
    whyItMatters: "This is how computers learned to recognize your face in photos, understand when you talk to them, and even drive cars!",
    keywords: ["neural networks", "deep learning", "artificial neurons", "machine learning basics"]
  },
  {
    title: "Machine Learning: Teaching Computers Like Teaching a Puppy",
    simpleExplanation: "When you teach a puppy tricks, you show them what to do many times and give them treats when they get it right. Machine learning teaches computers the exact same way!",
    metaphor: "Instead of treats, we give computers 'good job!' signals. After seeing thousands of examples, they learn patterns - just like how you learned that a red light means stop!",
    whyItMatters: "This is how Netflix knows what shows you'll like, how your email blocks spam, and how Spotify finds music you'll enjoy!",
    keywords: ["machine learning", "AI training", "pattern recognition", "supervised learning"]
  },
  {
    title: "AI in Self-Driving Cars: Robot Drivers on the Road",
    simpleExplanation: "Imagine if your car had eyes to see the road, a brain to make decisions, and hands to steer - all without a human driver. That's what self-driving cars are learning to do!",
    metaphor: "It's like playing a really advanced video game, but the car is playing it in real life. It sees other cars, pedestrians, and traffic lights, then decides the safest way to drive.",
    whyItMatters: "Self-driving cars could make roads much safer because computers don't get distracted, tired, or text while driving!",
    keywords: ["self-driving cars", "autonomous vehicles", "AI driving", "Tesla autopilot", "computer vision"]
  }
]

export function getRandomTopic(): AITopic {
  return aiTopics[Math.floor(Math.random() * aiTopics.length)]
}
