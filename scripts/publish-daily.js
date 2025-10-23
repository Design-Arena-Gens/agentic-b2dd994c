const fs = require('fs')
const path = require('path')

// Sample AI topics with full article content
const aiArticles = [
  {
    title: "What is ChatGPT and How Does It Work?",
    excerpt: "Discover how ChatGPT works, explained in the simplest way possible - like you're 5 years old!",
    keywords: ["ChatGPT", "AI chatbot", "language model", "OpenAI", "conversational AI"],
    content: `## The Magic Talking Computer

Imagine you have a really smart friend who has read almost every book in the world. When you ask them a question, they think about all those books and give you an answer. ChatGPT is like that friend, but it's a computer program!

## How Does It Actually Work?

Think of ChatGPT like a super-powered parrot that doesn't just repeat what it hears - it actually understands and can create new sentences by mixing together all the things it learned.

Here's what happens:
- **Step 1:** You type a question or tell it what you want
- **Step 2:** ChatGPT looks at your words and thinks about millions of examples it learned from
- **Step 3:** It predicts the best answer, word by word, like filling in blanks in a story
- **Step 4:** You get a complete, helpful response!

## Why Is This So Cool?

ChatGPT can:
- Answer questions about almost anything
- Help you write stories, emails, or even poetry
- Explain complicated things in simple ways
- Have conversations that feel natural and friendly
- Even help with homework (but always check with your teacher first!)

## 🌟 What This Means for Humans

This means computers can now help us write stories, answer questions, and even help with homework in ways they never could before! It's like having a helpful assistant available 24/7 who never gets tired or grumpy. Whether you need help learning something new, brainstorming ideas, or just want someone to chat with, AI assistants like ChatGPT are here to make life a little easier and more fun!`
  },
  {
    title: "AI Image Generators: From Words to Pictures in Seconds",
    excerpt: "Learn how DALL-E, Midjourney, and other AI tools create stunning images from just a simple description!",
    keywords: ["AI art", "DALL-E", "Midjourney", "image generation", "text-to-image", "AI creativity"],
    content: `## The Magic Art Machine

Remember when you used to draw pictures with crayons? Now imagine if you could just describe what you want to see, and a magic crayon draws it for you instantly. That's what AI image generators do!

## How Do They Create Pictures?

It's like having an invisible artist friend who has seen millions of pictures and can instantly paint whatever you describe.

Here's the magic process:
- **You describe it:** Type something like "a purple elephant playing soccer on Mars"
- **AI imagines it:** The computer looks at patterns from millions of images it learned from
- **Picture appears:** In seconds, you see your idea come to life as a real image!

## Popular AI Art Tools

- **DALL-E:** Made by OpenAI, great for creative and realistic images
- **Midjourney:** Creates beautiful, artistic, dreamy pictures
- **Stable Diffusion:** Free and open for everyone to use
- **Adobe Firefly:** Helps professional designers work faster

## What Can You Create?

The possibilities are endless:
- Fantasy creatures and magical worlds
- Book cover designs
- Logos for your lemonade stand
- Funny memes with your pet as a superhero
- Concept art for your story or game idea

## 🌟 What This Means for Humans

Artists, designers, and even regular people can now create amazing pictures without knowing how to draw. It's making art accessible to everyone! Kids can bring their imaginations to life, students can create projects more easily, and professional artists can work much faster. The barrier between having an idea and seeing it as a picture has almost disappeared!`
  },
  {
    title: "Neural Networks: How Computers Learn Like Your Brain",
    excerpt: "Discover what neural networks are and how they help AI think and learn, explained super simply!",
    keywords: ["neural networks", "deep learning", "artificial neurons", "machine learning", "AI brain"],
    content: `## Your Brain is Amazing (And We Copied It!)

Your brain has tiny things called neurons that work together to help you think, learn, and remember. Scientists looked at how your brain works and said, "Hey, let's make computers do that too!" And that's how neural networks were born!

## What Is a Neural Network?

Think of it like a team of friends passing a ball:
- Each friend (neuron) looks at the ball and decides who to pass it to next
- After lots of practice, they get really good at getting the ball to the goal
- The more they practice, the better they become!

## How Do They Learn?

Just like how you learned to ride a bike:
1. **Try something:** The network makes a guess
2. **Make mistakes:** It gets things wrong at first
3. **Learn from mistakes:** It adjusts and tries again
4. **Get better:** After many tries, it becomes really good!

## What Can Neural Networks Do?

They're behind so many cool things:
- Recognizing your face to unlock your phone
- Understanding when you talk to Siri or Alexa
- Helping doctors spot diseases in X-rays
- Translating languages instantly
- Recommending videos you'll love on YouTube

## The Layers of Learning

Neural networks have layers, like a sandwich:
- **Input layer:** This is where information goes in (like a picture of a cat)
- **Hidden layers:** These do the thinking and learning (the secret sauce!)
- **Output layer:** This gives the answer ("Yes, that's a cat!")

## 🌟 What This Means for Humans

This is how computers learned to recognize your face in photos, understand when you talk to them, and even drive cars! Neural networks are making technology smarter every day. They help make our lives easier, safer, and more fun by solving problems that seemed impossible just a few years ago. It's like we gave computers the ability to learn and improve, just like you do!`
  }
]

function createArticle() {
  const articlesDir = path.join(process.cwd(), 'content', 'articles')

  // Create directory if it doesn't exist
  if (!fs.existsSync(articlesDir)) {
    fs.mkdirSync(articlesDir, { recursive: true })
  }

  // Get a random article template
  const article = aiArticles[Math.floor(Math.random() * aiArticles.length)]

  // Generate filename with current date
  const today = new Date()
  const dateStr = today.toISOString().split('T')[0]
  const slug = article.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')

  const filename = `${dateStr}-${slug}.md`
  const filepath = path.join(articlesDir, filename)

  // Check if article already exists for today
  if (fs.existsSync(filepath)) {
    console.log(`Article already exists for today: ${filename}`)
    return
  }

  // Create article content with frontmatter
  const frontmatter = `---
title: "${article.title}"
date: "${dateStr}"
excerpt: "${article.excerpt}"
keywords: ${JSON.stringify(article.keywords)}
---

${article.content}
`

  // Write the file
  fs.writeFileSync(filepath, frontmatter)
  console.log(`✅ Published new article: ${filename}`)
  console.log(`📝 Title: ${article.title}`)
  console.log(`📅 Date: ${dateStr}`)
}

// Run the script
createArticle()
