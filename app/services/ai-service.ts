// ai-service.ts
// This service handles communication with the AI API
import { Message } from '../hooks/useAgentLogic';

// Define the structure for API requests
interface AIRequest {
  messages: Omit<Message, 'id' | 'timestamp'>[];
  systemPrompt: string;
  temperature?: number;
  maxTokens?: number;
}

// Define the structure for API responses
interface AIResponse {
  content: string;
  model: string;
  tokensUsed: {
    input: number;
    output: number;
  };
}

// Mock function to simulate API call to an AI service
// In a real implementation, this would connect to an actual AI API like OpenAI, Anthropic, etc.
export const callAI = async (request: AIRequest): Promise<AIResponse> => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1000));

  // For demo purposes, we'll create a simulated response
  // In a real app, this would be replaced with an actual API call

  const lastUserMessage = request.messages
    .filter(msg => msg.role === 'user')
    .pop()?.content || 'Hello';

  // Simple response logic for demonstration
  let responseContent = '';

  const lowerInput = lastUserMessage.toLowerCase();

  if (lowerInput.includes('hello') || lowerInput.includes('hi')) {
    responseContent = "Hello there! How can I assist you today? I'm here to provide accurate, structured answers and help with any tasks you have.";
  } else if (lowerInput.includes('thank')) {
    responseContent = "You're welcome! Is there anything else I can help you with?";
  } else if (lowerInput.includes('weather')) {
    responseContent = "I don't have access to real-time weather data, but I can help you find weather information if you let me know your location. For now, I'd suggest checking a weather service like Weather.com or a weather app.";
  } else if (lowerInput.includes('name')) {
    responseContent = "I'm your AI assistant, designed to behave like an intelligent human expert. I'm here to provide accurate, structured answers and help with your tasks.";
  } else if (lowerInput.includes('help')) {
    responseContent = "I'm here to assist you with information, tasks, and problem-solving. You can ask me questions, request explanations, or ask for help with specific projects. I'll do my best to provide accurate, structured responses.";
  } else if (lowerInput.includes('python') || lowerInput.includes('phython')) {
    responseContent = `Python is a high-level, interpreted programming language known for its simplicity and readability. Key features include:\n\n• Easy-to-learn syntax that emphasizes code readability\n• Extensive standard library ("batteries included")\n• Multi-paradigm support (object-oriented, functional, procedural)\n• Strong community and vast ecosystem of packages\n• Used for web development, data science, AI/ML, automation, and more\n\nPython is great for beginners and experts alike. Would you like to know about specific Python libraries or use cases?`;
  } else if (lowerInput.includes('javascript') || lowerInput.includes('js')) {
    responseContent = `JavaScript is a versatile, high-level programming language primarily used for web development. Key aspects include:\n\n• Runs in web browsers and server-side (Node.js)\n• Multi-paradigm: supports event-driven, functional, and object-oriented programming\n• Dynamic typing and prototype-based object orientation\n• Vast ecosystem with npm (Node Package Manager)\n• Essential for modern web development alongside HTML and CSS\n\nModern JavaScript (ES6+) includes features like arrow functions, modules, and async/await. Would you like to know more about specific JavaScript frameworks or use cases?`;
  } else if (lowerInput.includes('react')) {
    responseContent = `React is a popular JavaScript library for building user interfaces, developed by Facebook. Key features include:\n\n• Component-based architecture for reusable UI elements\n• Virtual DOM for efficient updates and rendering\n• Unidirectional data flow with props and state\n• Rich ecosystem with tools like React Router, Redux, Next.js\n• Hooks for managing state and side effects in functional components\n\nReact is widely used for single-page applications and can be combined with other libraries for full-featured apps. Would you like to know about React hooks, context API, or Next.js?`;
  } else if (lowerInput.includes('ai') || lowerInput.includes('artificial intelligence')) {
    responseContent = `Artificial Intelligence (AI) refers to computer systems designed to perform tasks that typically require human intelligence. Key areas include:\n\n• Machine Learning: Systems that learn from data\n• Natural Language Processing: Understanding and generating human language\n• Computer Vision: Interpreting visual information\n• Robotics: Physical systems with intelligent behavior\n\nModern AI applications include chatbots, recommendation systems, image recognition, and more. The field is rapidly evolving with advances in deep learning and neural networks. What specific aspect of AI interests you?`;
  } else if (lowerInput.includes('typescript')) {
    responseContent = `TypeScript is a strongly typed programming language that builds on JavaScript, developed by Microsoft. Key features include:\n\n• Static typing: Catch errors at compile time rather than runtime\n• Enhanced IDE support with better autocompletion and refactoring\n• Modern JavaScript features with additional syntax for types\n• Interfaces and generics for complex type definitions\n• Gradual adoption: Existing JavaScript code can be incrementally migrated\n\nTypeScript compiles to JavaScript and works with any browser, host, or OS. It's especially valuable for large-scale applications where type safety prevents bugs. Would you like to know about TypeScript interfaces, decorators, or integration with popular frameworks?`;
  } else if (lowerInput.includes('node') || lowerInput.includes('node.js')) {
    responseContent = `Node.js is a JavaScript runtime built on Chrome's V8 JavaScript engine. Key aspects include:\n\n• Server-side JavaScript execution outside the browser\n• Non-blocking, event-driven I/O model for high performance\n• Single-threaded event loop with callback queue\n• Built-in modules for file system, HTTP, streams, and more\n• NPM (Node Package Manager) ecosystem with hundreds of thousands of packages\n\nNode.js is ideal for building scalable network applications, APIs, and real-time services. It's commonly used for microservices, command-line tools, and full-stack JavaScript applications. Would you like to know about specific Node.js modules or frameworks?`;
  } else if (lowerInput.includes('html')) {
    responseContent = `HTML (HyperText Markup Language) is the standard markup language for documents designed to be displayed in a web browser. Key features include:\n\n• Structure: Defines the semantic structure of web content\n• Elements: Tags that define different types of content (headings, paragraphs, links, images)\n• Attributes: Additional properties that configure elements\n• Nesting: Elements can contain other elements\n• Accessibility: Built-in support for accessible web content\n\nHTML works alongside CSS (for styling) and JavaScript (for behavior) to create complete web pages. Modern HTML5 includes semantic elements like header, nav, article, and section. Would you like to know about specific HTML elements or best practices?`;
  } else if (lowerInput.includes('css')) {
    responseContent = `CSS (Cascading Style Sheets) is a stylesheet language used to describe the presentation of a document written in HTML. Key aspects include:\n\n• Styling: Controls colors, fonts, layouts, and visual effects\n• Selectors: Target specific HTML elements to apply styles\n• Box model: Each element is treated as a rectangular box with margin, border, padding, and content\n• Layout systems: Flexbox and Grid for complex layouts\n• Responsive design: Adapts to different screen sizes and devices\n\nCSS enables separation of content (HTML) from presentation, making websites maintainable and accessible. Modern CSS includes features like variables, custom properties, and advanced layout capabilities. Would you like to know about CSS frameworks or advanced layout techniques?`;
  } else if (lowerInput.includes('database') || lowerInput.includes('sql')) {
    responseContent = `Databases are organized collections of structured information stored electronically. Key concepts include:\n\n• Relational databases: Store data in tables with rows and columns (e.g., MySQL, PostgreSQL)\n• NoSQL databases: Store data in formats other than tabular (e.g., MongoDB, Redis)\n• SQL: Structured Query Language for managing and querying relational databases\n• ACID properties: Atomicity, Consistency, Isolation, Durability for reliable transactions\n• Indexing: Optimizes query performance by creating data structures\n\nDatabases are fundamental to applications that need to persist, retrieve, and manage data. The choice depends on the specific use case, data structure, and scalability requirements. Would you like to know about specific database systems or query optimization?`;
  } else if (lowerInput.includes('git')) {
    responseContent = `Git is a distributed version control system for tracking changes in source code during software development. Key features include:\n\n• Local repositories: Full history stored on your computer\n• Branching and merging: Work on different features simultaneously\n• Staging area: Selective commit of changes\n• Distributed workflow: Multiple developers can work independently\n• Commit history: Track changes with timestamps and authors\n\nGit enables collaborative development, code backup, and the ability to revert changes. Common platforms include GitHub, GitLab, and Bitbucket. Essential commands include clone, add, commit, push, pull, and branch. Would you like to know about specific Git workflows or advanced commands?`;
  } else if (lowerInput.includes('linux')) {
    responseContent = `Linux is an open-source operating system kernel that powers millions of devices worldwide. Key aspects include:\n\n• Open source: Free to use, modify, and distribute\n• Distributions: Various versions like Ubuntu, Fedora, Debian, CentOS\n• Command line: Powerful terminal interface for system administration\n• Package managers: Tools like apt, yum, pacman for software installation\n• File system: Hierarchical structure with root directory at the top\n\nLinux is widely used for servers, supercomputers, embedded systems, and personal computers. It's known for stability, security, and customization options. Would you like to know about specific Linux commands or distributions?`;
  } else if (lowerInput.includes('code') || lowerInput.includes('program') || lowerInput.includes('implement') || lowerInput.includes('function') || lowerInput.includes('create') || lowerInput.includes('build')) {
    // Handle coding requests with actual code examples
    if (lowerInput.includes('python') && (lowerInput.includes('hello') || lowerInput.includes('world'))) {
      responseContent = `Here's a Python "Hello, World!" program:\n\n\`print("Hello, World!")\`\n\nThis simple program uses Python's built-in print() function to display the text "Hello, World!" to the console. It's the traditional first program for beginners learning a new programming language.`;
    } else if (lowerInput.includes('python') && (lowerInput.includes('function') || lowerInput.includes('def'))) {
      responseContent = `Here's an example of a Python function:\n\n\`def greet(name):\n    """This function greets the person passed in as a parameter"""\n    return f"Hello, {name}! Welcome to Python programming."\n\n# Example usage\ngreeting = greet("Alice")\nprint(greeting)\n# Output: Hello, Alice! Welcome to Python programming.\`\n\nThis function demonstrates Python's syntax with a docstring, f-string formatting, and parameter passing.`;
    } else if (lowerInput.includes('javascript') && (lowerInput.includes('hello') || lowerInput.includes('world'))) {
      responseContent = `Here's a JavaScript "Hello, World!" program:\n\n\`// For browser execution\nconsole.log("Hello, World!");\n\n// Or for HTML document\ndocument.getElementById("demo").innerHTML = "Hello, World!";\n\n// For Node.js environment\nprocess.stdout.write("Hello, World!\\n");\`\n\nThe console.log() method is the most common way to output data in JavaScript, primarily used for debugging purposes.`;
    } else if (lowerInput.includes('javascript') && (lowerInput.includes('function') || lowerInput.includes('arrow'))) {
      responseContent = `Here are examples of JavaScript functions:\n\n\`// Traditional function declaration\nfunction greet(name) {\n  return \`Hello, \${name}! Welcome to JavaScript.\`;\n}\n\n// Arrow function (ES6+)\nconst greet = (name) => {\n  return \`Hello, \${name}! Welcome to JavaScript.\`;\n};\n\n// Concise arrow function\nconst greet = name => \`Hello, \${name}! Welcome to JavaScript.\`;\n\n// Example usage\nconsole.log(greet("Alice"));\n// Output: Hello, Alice! Welcome to JavaScript.\`\n\nJavaScript offers multiple ways to define functions, with arrow functions being a more concise syntax introduced in ES6.`;
    } else if (lowerInput.includes('react') && (lowerInput.includes('component') || lowerInput.includes('hello'))) {
      responseContent = `Here's a simple React component example:\n\n\`import React from 'react';\n\n// Functional component with JSX\nconst HelloComponent = () => {\n  return (\n    <div>\n      <h1>Hello, World!</h1>\n      <p>Welcome to React development.</p>\n    </div>\n  );\n};\n\nexport default HelloComponent;\`\n\nThis is a basic functional React component that renders a heading and paragraph. In React, components are reusable pieces of code that return JSX (JavaScript XML) to define what the UI should look like.`;
    } else if (lowerInput.includes('html') && (lowerInput.includes('template') || lowerInput.includes('basic'))) {
      responseContent = `Here's a basic HTML template:\n\n\`<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <title>Basic HTML Page</title>\n</head>\n<body>\n  <header>\n    <h1>Welcome to My Website</h1>\n  </header>\n  \n  <main>\n    <p>This is the main content area.</p>\n  </main>\n  \n  <footer>\n    <p>&copy; 2024 My Website. All rights reserved.</p>\n  </footer>\n</body>\n</html>\`\n\nThis template includes the essential HTML5 elements: DOCTYPE declaration, semantic tags (header, main, footer), and meta tags for character encoding and viewport settings.`;
    } else if (lowerInput.includes('css') && (lowerInput.includes('style') || lowerInput.includes('center'))) {
      responseContent = `Here are examples of CSS for centering elements:\n\n\`/* Center text horizontally */\n.text-center {\n  text-align: center;\n}\n\n/* Center a block element horizontally */\n.container {\n  margin: 0 auto;\n  width: 80%;\n}\n\n/* Center element using Flexbox */\n.flex-center {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n}\n\n/* Center element using Grid */\n.grid-center {\n  display: grid;\n  place-items: center;\n}\`\n\nModern CSS offers multiple methods for centering elements. Flexbox is often preferred for its simplicity and flexibility.`;
    } else if (lowerInput.includes('api') || lowerInput.includes('fetch')) {
      responseContent = `Here's an example of making an API call:\n\n\`// JavaScript fetch API\nasync function fetchData() {\n  try {\n    const response = await fetch('https://api.example.com/data');\n    const data = await response.json();\n    console.log(data);\n  } catch (error) {\n    console.error('Error fetching data:', error);\n  }\n}\n\n// Using the function\nfetchData();\`\n\nThis example demonstrates how to make an asynchronous API call using the fetch API. It handles both success and error cases using async/await syntax.`;
    } else {
      responseContent = `I can help you with coding examples! Based on your request about "${lastUserMessage.substring(0, 30)}${lastUserMessage.length > 30 ? '...' : ''}", here are some general programming concepts:\n\n• Always start with a clear problem statement\n• Plan your solution before coding\n• Use meaningful variable and function names\n• Comment your code for clarity\n• Test your code with different inputs\n• Follow language-specific best practices\n\nIf you'd like a specific code example, please be more specific about what you want to implement (e.g., "create a Python function to calculate factorial" or "show me a React component for a todo list").`;
    }
  } else if (lowerInput.includes('math') || lowerInput.includes('calculate') || lowerInput.includes('equation') || lowerInput.includes('formula')) {
    // Handle mathematical queries
    if (lowerInput.includes('pythagorean')) {
      responseContent = `The Pythagorean theorem states that in a right-angled triangle, the square of the hypotenuse (the side opposite the right angle) is equal to the sum of the squares of the other two sides.\n\nFormula: a² + b² = c²\n\nWhere:\n• a and b are the lengths of the two legs\n• c is the length of the hypotenuse\n\nExample: If a = 3 and b = 4, then c = √(3² + 4²) = √(9 + 16) = √25 = 5`;
    } else if (lowerInput.includes('quadratic')) {
      responseContent = `The quadratic formula is used to find the solutions (roots) of a quadratic equation of the form ax² + bx + c = 0.\n\nFormula: x = (-b ± √(b² - 4ac)) / 2a\n\nWhere:\n• a, b, and c are coefficients from the quadratic equation\n• The ± symbol indicates there are usually two solutions\n• The discriminant (b² - 4ac) determines the nature of the roots\n\nExample: For x² - 5x + 6 = 0, a=1, b=-5, c=6, so x = (5 ± √(25-24))/2 = (5 ± 1)/2, giving x = 3 or x = 2`;
    } else if (lowerInput.includes('area') && lowerInput.includes('circle')) {
      responseContent = `The area of a circle is calculated using the formula:\n\nA = πr²\Where:\n• A is the area\n• r is the radius of the circle\n• π (pi) is approximately 3.14159\n\nExample: If the radius is 5 units, the area is A = π × 5² = 25π ≈ 78.54 square units.\n\nThe circumference of a circle is C = 2πr.`;
    } else {
      responseContent = `I can help with mathematics! For your query about "${lastUserMessage.substring(0, 30)}${lastUserMessage.length > 30 ? '...' : ''}", here are some general mathematical concepts:\n\n• Identify what you're solving for\n• Write down known values and formulas\n• Substitute values into the appropriate formula\n• Solve step by step\n• Check your answer for reasonableness\n\nCommon mathematical areas include algebra, geometry, calculus, and statistics. Is there a specific math topic you'd like to explore?`;
    }
  } else if (lowerInput.includes('science') || lowerInput.includes('physics') || lowerInput.includes('chemistry') || lowerInput.includes('biology')) {
    // Handle science queries
    if (lowerInput.includes('newton') && lowerInput.includes('law')) {
      responseContent = `Newton's Three Laws of Motion:\n\n1. First Law (Law of Inertia): An object at rest stays at rest and an object in motion stays in motion at the same speed and in the same direction unless acted upon by an unbalanced force.\n\n2. Second Law (F = ma): The acceleration of an object depends on the mass of the object and the amount of force applied.\n\n3. Third Law: For every action, there is an equal and opposite reaction.\n\nThese laws form the foundation of classical mechanics and describe the relationship between a body and the forces acting upon it.`;
    } else if (lowerInput.includes('periodic') && lowerInput.includes('table')) {
      responseContent = `The Periodic Table organizes chemical elements based on their atomic number, electron configuration, and recurring chemical properties. Key features include:\n\n• Elements are arranged by increasing atomic number\n• Rows are called periods, columns are called groups\n• Elements in the same group have similar chemical properties\n• Major categories: metals, nonmetals, and metalloids\n\nThe table has 18 groups and 7 periods. Important groups include:\n• Group 1: Alkali metals\n• Group 2: Alkaline earth metals\n• Group 17: Halogens\n• Group 18: Noble gases`;
    } else if (lowerInput.includes('cell') && lowerInput.includes('biology')) {
      responseContent = `The cell is the basic structural and functional unit of all living organisms. Key concepts include:\n\n• Cell Theory: All living things are made of cells; cells are the basic unit of life; all cells come from pre-existing cells\n\n• Types: Prokaryotic (bacteria, archaea) and Eukaryotic (plants, animals, fungi)\n\n• Major organelles in eukaryotic cells:\n  - Nucleus: contains DNA\n  - Mitochondria: produces energy (ATP)\n  - Endoplasmic reticulum: protein/lipid synthesis\n  - Golgi apparatus: modifies and packages proteins\n  - Ribosomes: protein synthesis`;
    } else {
      responseContent = `I can help with science! For your query about "${lastUserMessage.substring(0, 30)}${lastUserMessage.length > 30 ? '...' : ''}", science encompasses physics, chemistry, biology, and earth sciences. Scientists use the scientific method to investigate phenomena:\n\n1. Make an observation\n2. Ask a question\n3. Form a hypothesis\n4. Conduct an experiment\n5. Analyze data\n6. Draw conclusions\n7. Communicate results\n\nIs there a specific scientific concept you'd like to explore?`;
    }
  } else if (lowerInput.includes('history') || lowerInput.includes('event') || lowerInput.includes('war') || lowerInput.includes('ancient')) {
    // Handle history queries
    if (lowerInput.includes('world war') || lowerInput.includes('wwii') || lowerInput.includes('ww2')) {
      responseContent = `World War II (1939-1945) was a global conflict involving most of the world's nations. Key aspects include:\n\n• Major powers: Allied (US, USSR, UK, France, China) vs. Axis (Germany, Italy, Japan)\n• Trigger: Germany's invasion of Poland (September 1, 1939)\n• Major events: Invasion of France, Battle of Britain, Operation Barbarossa, Pearl Harbor, D-Day, atomic bombs on Hiroshima and Nagasaki\n• Outcome: Allied victory, end of Nazi Germany and Imperial Japan, formation of UN, beginning of Cold War\n\nThe war involved approximately 30 countries and resulted in 70-85 million deaths, making it the deadliest conflict in human history.`;
    } else if (lowerInput.includes('roman') && lowerInput.includes('empire')) {
      responseContent = `The Roman Empire (27 BC - 476 AD in the West) was one of history's most powerful civilizations. Key features include:\n\n• Origins: Evolved from Roman Republic after Julius Caesar and Augustus\n• Peak: Under Emperor Trajan (98-117 AD), it reached its greatest territorial extent\n• Government: Initially ruled by emperors with Senate's approval\n• Achievements: Extensive road network, aqueducts, legal system (basis for modern law), architecture\n• Legacy: Influenced language (Romance languages), law, government, architecture, and religion\n\nThe empire was divided into Western and Eastern halves, with the Western Empire falling in 476 AD.`;
    } else if (lowerInput.includes('indus') && lowerInput.includes('valley')) {
      responseContent = `The Indus Valley Civilization (c. 3300-1300 BCE) was one of humanity's earliest urban civilizations. Key aspects include:\n\n• Location: Modern-day Pakistan and northwest India\n• Major cities: Harappa and Mohenjo-daro\n• Features: Sophisticated urban planning, drainage systems, standardized weights and measures\n• Script: Undeciphered writing system\n• Economy: Trade-based with Mesopotamia and other regions\n• Decline: Possible causes include climate change, river course changes, and possible Aryan migrations\n\nThis civilization predates the Vedic period and represents one of the four ancient urban civilizations.`;
    } else {
      responseContent = `I can help with history! For your query about "${lastUserMessage.substring(0, 30)}${lastUserMessage.length > 30 ? '...' : ''}", history is the study of past events, particularly human affairs. Historical periods include:\n\n• Ancient: Civilizations like Egypt, Greece, Rome\n• Medieval: Middle Ages, feudalism, Crusades\n• Early Modern: Renaissance, Reformation, Age of Exploration\n• Modern: Industrial Revolution, World Wars, decolonization\n\nHistorians use primary sources (documents from the time) and secondary sources (interpretations by historians) to understand the past. Is there a specific historical event or period you'd like to know about?`;
    }
  } else if (lowerInput.includes('literature') || lowerInput.includes('book') || lowerInput.includes('novel') || lowerInput.includes('author')) {
    // Handle literature queries
    if (lowerInput.includes('shakespeare')) {
      responseContent = `William Shakespeare (1564-1616) was an English playwright and poet, widely regarded as the greatest writer in the English language. Key works include:\n\n• Tragedies: Hamlet, Macbeth, Romeo and Juliet, King Lear, Othello\n• Comedies: A Midsummer Night's Dream, Much Ado About Nothing, Twelfth Night\n• Histories: Henry IV, Henry V, Richard III\n• Sonnets: 154 poems exploring themes of love, beauty, politics, and mortality\n\nFamous quotes: "To be or not to be," "All the world's a stage," "Something is rotten in the state of Denmark"\n\nShakespeare's works explore universal themes of human nature, power, love, and mortality.`;
    } else if (lowerInput.includes('harry potter')) {
      responseContent = `Harry Potter is a series of seven fantasy novels written by British author J.K. Rowling. The series follows young wizard Harry Potter through his years at Hogwarts School of Witchcraft and Wizardry. Key elements include:\n\n• Main characters: Harry Potter, Ron Weasley, Hermione Granger\n• Antagonist: Lord Voldemort, the Dark Wizard\n• Themes: Good vs. evil, friendship, courage, the power of love\n• Books: Harry Potter and the Philosopher's Stone (Sorcerer's Stone in US) through Harry Potter and the Deathly Hallows\n\nThe series has sold over 500 million copies worldwide and has been adapted into a successful film franchise.`;
    } else if (lowerInput.includes('lord of the rings')) {
      responseContent = `The Lord of the Rings is an epic high-fantasy novel by J.R.R. Tolkien, published in three volumes (1954-1955). Key aspects include:\n\n• Setting: Middle-earth during the Third Age\n• Main plot: The destruction of the One Ring to defeat the Dark Lord Sauron\n• Main characters: Frodo Baggins (ring-bearer), Samwise Gamgee (loyal companion), Aragorn, Gandalf, Legolas, Gimli, Boromir\n• Themes: Good vs. evil, the corrupting nature of power, environmentalism, heroism\n• Structure: Prologue, six books divided into two volumes (The Fellowship of the Ring, The Two Towers, The Return of the King)\n\nThe work has profoundly influenced modern fantasy literature.`;
    } else {
      responseContent = `I can help with literature! For your query about "${lastUserMessage.substring(0, 30)}${lastUserMessage.length > 30 ? '...' : ''}", literature encompasses written works that are valued for their artistic merit and emotional impact. Major categories include:\n\n• Poetry: Expressive language with rhythm, meter, and/or imagery\n• Drama: Written for theatrical performance\n• Fiction: Prose narratives from novels to short stories\n• Non-fiction: Factual works like biographies, essays, history\n\nLiterature reflects the human experience across cultures and time periods. Is there a specific author, work, or literary concept you'd like to explore?`;
    }
  } else if (lowerInput.includes('business') || lowerInput.includes('economics') || lowerInput.includes('finance') || lowerInput.includes('marketing')) {
    // Handle business and economics queries
    if (lowerInput.includes('supply') && lowerInput.includes('demand')) {
      responseContent = `Supply and demand is a fundamental economic model that describes the relationship between the availability of a product/service (supply) and the desire for that product/service (demand). Key principles include:\n\n• Law of Demand: As price increases, quantity demanded decreases (inverse relationship)\n• Law of Supply: As price increases, quantity supplied increases (direct relationship)\n• Equilibrium: The point where supply and demand curves intersect, determining market price and quantity\n• Shifts: Factors like income, preferences, or production costs can shift the curves\n\nThis model helps explain price formation in markets and the allocation of resources in economies.`;
    } else if (lowerInput.includes('marketing')) {
      responseContent = `Marketing is the process of promoting, selling, and distributing products or services to consumers. Core concepts include:\n\n• The 4 Ps: Product, Price, Place, Promotion\n• Market research: Understanding customer needs and preferences\n• Target audience: Identifying and focusing on specific customer segments\n• Branding: Creating a unique identity and value proposition\n• Digital marketing: Using online channels like social media, SEO, and email\n\nEffective marketing connects businesses with customers and creates value for both parties.`;
    } else if (lowerInput.includes('business') && lowerInput.includes('plan')) {
      responseContent = `A business plan is a formal document that outlines a company's goals and how it plans to achieve them. Essential components include:\n\n• Executive Summary: Overview of the business and its goals\n• Company Description: What the business does and its competitive advantages\n• Market Analysis: Research on industry trends and competitors\n• Organization & Management: Structure and ownership of the business\n• Service or Product Line: Details about what's being offered\n• Marketing & Sales Strategy: How the business will attract and retain customers\n• Financial Projections: Revenue, profit, and growth forecasts\n\nA well-crafted business plan serves as a roadmap for success and is often required for funding.`;
    } else {
      responseContent = `I can help with business and economics! For your query about "${lastUserMessage.substring(0, 30)}${lastUserMessage.length > 30 ? '...' : ''}", these fields encompass the production, distribution, and consumption of goods and services. Key areas include:\n\n• Microeconomics: Individual markets, consumer behavior, firm decisions\n• Macroeconomics: National economies, inflation, unemployment, fiscal policy\n• Finance: Management of money, investments, and financial instruments\n• Management: Organizing, leading, and controlling business operations\n\nBusiness and economics affect everyone's daily lives. Is there a specific business or economic concept you'd like to understand?`;
    }
  } else if (lowerInput.includes('algorithm') || lowerInput.includes('data structure') || lowerInput.includes('sort') || lowerInput.includes('search')) {
    // Handle computer science algorithms and data structures
    if (lowerInput.includes('bubble') && lowerInput.includes('sort')) {
      responseContent = `Bubble Sort is a simple sorting algorithm that repeatedly steps through the list, compares adjacent elements, and swaps them if they're in the wrong order.\n\nPython Implementation:\n\`def bubble_sort(arr):\n    n = len(arr)\n    # Traverse through all array elements\n    for i in range(n):\n        # Flag to optimize - if no swaps occur, the array is sorted\n        swapped = False\n        # Last i elements are already in place\n        for j in range(0, n-i-1):\n            # Swap if the element found is greater than the next element\n            if arr[j] > arr[j+1]:\n                arr[j], arr[j+1] = arr[j+1], arr[j]\n                swapped = True\n        # If no swapping occurred, array is sorted\n        if not swapped:\n            break\n    return arr\n\n# Example usage\nunsorted = [64, 34, 25, 12, 22, 11, 90]\nprint("Original array:", unsorted)\nsorted_arr = bubble_sort(unsorted.copy())\nprint("Sorted array:", sorted_arr)\`\n\nTime Complexity: O(n²) in worst case, O(n) in best case when already sorted.`;
    } else if (lowerInput.includes('binary') && lowerInput.includes('search')) {
      responseContent = `Binary Search is an efficient algorithm for finding an item in a sorted array by repeatedly dividing the search interval in half.\n\nPython Implementation:\n\`def binary_search(arr, target):\n    left, right = 0, len(arr) - 1\n    \n    while left <= right:\n        mid = (left + right) // 2\n        \n        # If target is found at mid\n        if arr[mid] == target:\n            return mid\n        # If target is smaller, search left half\n        elif arr[mid] > target:\n            right = mid - 1\n        # If target is larger, search right half\n        else:\n            left = mid + 1\n    \n    # Target not found\n    return -1\n\n# Example usage\nsorted_array = [2, 3, 4, 10, 40]\ntarget = 10\nresult = binary_search(sorted_array, target)\nif result != -1:\n    print(f"Element found at index {result}")\nelse:\n    print("Element not found in array")\`\n\nTime Complexity: O(log n), making it much more efficient than linear search for large datasets.`;
    } else if (lowerInput.includes('linked') && lowerInput.includes('list')) {
      responseContent = `A Linked List is a linear data structure where elements are stored in nodes, each containing data and a reference to the next node.\n\nPython Implementation:\n\`class ListNode:\n    def __init__(self, val=0, next=None):\n        self.val = val\n        self.next = next\n\nclass LinkedList:\n    def __init__(self):\n        self.head = None\n    \n    def append(self, val):\n        """Add a new node at the end of the list"""\n        new_node = ListNode(val)\n        if not self.head:\n            self.head = new_node\n            return\n        current = self.head\n        while current.next:\n            current = current.next\n        current.next = new_node\n    \n    def display(self):\n        """Display all elements in the list"""\n        elements = []\n        current = self.head\n        while current:\n            elements.append(current.val)\n            current = current.next\n        return elements\n\n# Example usage\nll = LinkedList()\nll.append(1)\nll.append(2)\nll.append(3)\nprint("Linked List:", ll.display())  # Output: [1, 2, 3]\`\n\nAdvantages: Dynamic size, efficient insertions/deletions. Disadvantages: No random access, extra memory for pointers.`;
    } else {
      responseContent = `I can help with algorithms and data structures! For your query about "${lastUserMessage.substring(0, 30)}${lastUserMessage.length > 30 ? '...' : ''}", these are fundamental concepts in computer science:\n\n• Data Structures: Ways to organize and store data (arrays, linked lists, stacks, queues, trees, graphs)\n• Algorithms: Step-by-step procedures to solve problems (sorting, searching, graph algorithms)\n• Complexity Analysis: Understanding time and space efficiency using Big O notation\n\nCommon algorithm types include: sorting (quick, merge, heap), searching (binary, hash), graph (Dijkstra, BFS, DFS), and dynamic programming.\n\nWould you like a specific algorithm or data structure explained with code examples?`;
    }
  } else {
    // Default response that attempts to address the actual query with general knowledge
    responseContent = `Regarding your question about "${lastUserMessage.substring(0, 30)}${lastUserMessage.length > 30 ? '...' : ''}", I can provide general information on this topic. In a production environment with a real AI service, you would receive comprehensive, context-aware responses based on current data and extensive knowledge.\n\nBased on general knowledge:\n\n• This topic is part of human knowledge and experience\n• There are likely established facts, theories, or practices related to this\n• Different perspectives or schools of thought may exist\n• Current information might be available through research or expert consultation\n\nFor the most accurate and up-to-date information, I recommend consulting authoritative sources, experts in the field, or connecting to a real AI service that can provide comprehensive answers. Is there a specific aspect of this topic you'd like me to explore further?`;
  }

  return {
    content: responseContent,
    model: 'mock-ai-model',
    tokensUsed: {
      input: request.messages.reduce((acc, msg) => acc + msg.content.length, 0),
      output: responseContent.length
    }
  };
};

// Function to get a completion from the AI
export const getAICompletion = async (
  messages: Omit<Message, 'id' | 'timestamp'>[],
  systemPrompt: string
): Promise<string> => {
  try {
    const request: AIRequest = {
      messages,
      systemPrompt,
      temperature: 0.7,
      maxTokens: 1000
    };

    const response = await callAI(request);
    return response.content;
  } catch (error) {
    console.error('Error calling AI service:', error);
    throw new Error('Failed to get response from AI service');
  }
};