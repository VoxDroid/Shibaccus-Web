import { NextResponse } from "next/server"

// This would typically come from a database
const blogPosts = [
  {
    id: 1,
    title: "10 Web Design Trends to Watch in 2023",
    excerpt: "Discover the latest web design trends that are shaping the digital landscape this year.",
    content: `
      <p>Web design is constantly evolving, and staying on top of the latest trends is essential for creating modern, engaging websites. Here are the top 10 web design trends to watch in 2023:</p>
      
      <h2>1. Dark Mode</h2>
      <p>Dark mode continues to gain popularity, offering users a more comfortable viewing experience in low-light conditions while also saving battery life on OLED screens.</p>
      
      <h2>2. Micro-interactions</h2>
      <p>These small animations and feedback elements enhance user experience by providing visual cues and making interfaces feel more responsive and interactive.</p>
      
      <h2>3. 3D Elements</h2>
      <p>With improved browser capabilities, 3D elements are becoming more common, adding depth and visual interest to web designs.</p>
      
      <h2>4. Glassmorphism</h2>
      <p>This design trend features frosted glass-like elements with background blur effects, creating a sense of depth and hierarchy.</p>
      
      <h2>5. Minimalist Navigation</h2>
      <p>Simplified navigation menus help users focus on content and improve mobile usability.</p>
      
      <h2>6. Voice User Interface</h2>
      <p>As voice search continues to grow, websites are incorporating voice user interfaces for improved accessibility.</p>
      
      <h2>7. Horizontal Scrolling</h2>
      <p>Breaking from traditional vertical layouts, horizontal scrolling offers a fresh way to navigate content, especially for portfolios and product showcases.</p>
      
      <h2>8. Augmented Reality</h2>
      <p>AR features allow users to visualize products in their own space before purchasing, enhancing the online shopping experience.</p>
      
      <h2>9. Asymmetric Layouts</h2>
      <p>Breaking away from rigid grid systems, asymmetric layouts create visual interest and guide users through content in unique ways.</p>
      
      <h2>10. Accessibility-First Design</h2>
      <p>Designing with accessibility in mind ensures websites are usable by everyone, regardless of abilities or disabilities.</p>
      
      <p>By incorporating these trends thoughtfully, designers can create modern, engaging websites that provide excellent user experiences while standing out from the competition.</p>
    `,
    image: "/logo/Shibaccus.png?height=600&width=800",
    date: "June 15, 2023",
    author: "Alex Johnson",
    authorImage: "/logo/Shibaccus.png?height=100&width=100",
    authorBio:
      "Alex is a senior UI/UX designer with over 10 years of experience in the industry. He specializes in creating user-centered designs that balance aesthetics with functionality.",
    category: "Design",
    readTime: "5 min read",
    featured: true,
    tags: ["Web Design", "UI/UX", "Trends", "Design"],
    relatedPosts: [2, 3, 6],
  },
  {
    id: 2,
    title: "How to Choose the Right Tech Stack for Your Project",
    excerpt: "A comprehensive guide to selecting the perfect technology stack for your next web development project.",
    content: `
      <p>Choosing the right technology stack is one of the most critical decisions you'll make when starting a new web development project. The right stack can set you up for success, while the wrong one can lead to technical debt and development challenges.</p>
      
      <h2>Understanding Your Project Requirements</h2>
      <p>Before selecting technologies, clearly define your project requirements, including:</p>
      <ul>
        <li>Type of application (e-commerce, social media, content management, etc.)</li>
        <li>Expected user base and traffic</li>
        <li>Performance requirements</li>
        <li>Scalability needs</li>
        <li>Security considerations</li>
        <li>Budget and timeline constraints</li>
      </ul>
      
      <h2>Frontend Technologies</h2>
      <p>For the frontend, consider these popular options:</p>
      <ul>
        <li><strong>React</strong>: Ideal for single-page applications with dynamic content</li>
        <li><strong>Vue.js</strong>: Great for progressive enhancement and smaller applications</li>
        <li><strong>Angular</strong>: Well-suited for large enterprise applications</li>
        <li><strong>Next.js</strong>: Perfect for React applications requiring server-side rendering</li>
      </ul>
      
      <h2>Backend Technologies</h2>
      <p>Backend options to consider include:</p>
      <ul>
        <li><strong>Node.js</strong>: JavaScript runtime for building scalable network applications</li>
        <li><strong>Python (Django/Flask)</strong>: Great for data-heavy applications</li>
        <li><strong>Ruby on Rails</strong>: Rapid development with convention over configuration</li>
        <li><strong>PHP (Laravel)</strong>: Wide hosting support and mature ecosystem</li>
        <li><strong>Java (Spring)</strong>: Enterprise-grade security and performance</li>
      </ul>
      
      <h2>Database Selection</h2>
      <p>Choose between:</p>
      <ul>
        <li><strong>Relational databases</strong> (MySQL, PostgreSQL): For structured data with complex relationships</li>
        <li><strong>NoSQL databases</strong> (MongoDB, Firebase): For flexible schema and horizontal scaling</li>
        <li><strong>Graph databases</strong> (Neo4j): For highly connected data</li>
      </ul>
      
      <h2>Hosting and Deployment</h2>
      <p>Consider these hosting options:</p>
      <ul>
        <li><strong>Traditional hosting</strong>: Budget-friendly but less scalable</li>
        <li><strong>Cloud platforms</strong> (AWS, Azure, GCP): Highly scalable with many services</li>
        <li><strong>Platform as a Service</strong> (Heroku, Vercel): Simplified deployment and management</li>
      </ul>
      
      <h2>Team Expertise</h2>
      <p>Always consider your team's expertise when choosing technologies. Using familiar tools can accelerate development, while adopting new technologies may require additional learning time.</p>
      
      <h2>Future Maintenance</h2>
      <p>Consider the long-term maintenance of your project. Choose technologies with:</p>
      <ul>
        <li>Active community support</li>
        <li>Regular updates and security patches</li>
        <li>Good documentation</li>
        <li>Available talent pool for future hiring</li>
      </ul>
      
      <p>By carefully evaluating these factors, you can select a technology stack that aligns with your project goals and sets you up for successful development and maintenance.</p>
    `,
    image: "/logo/Shibaccus.png?height=600&width=800",
    date: "May 28, 2023",
    author: "Sarah Williams",
    authorImage: "/logo/Shibaccus.png?height=100&width=100",
    authorBio:
      "Sarah is a full-stack developer and technical architect with expertise in building scalable web applications. She has helped numerous startups choose and implement their technology stacks.",
    category: "Development",
    readTime: "8 min read",
    featured: false,
    tags: ["Web Development", "Technology", "Programming", "Software Architecture"],
    relatedPosts: [1, 4, 5],
  },
  {
    id: 3,
    title: "The Importance of User Experience in Digital Products",
    excerpt: "Learn why user experience is crucial for the success of your digital products and how to improve it.",
    content: `
      <p>User Experience (UX) has become a critical factor in the success of digital products. In today's competitive market, a great user experience can be the difference between a product that thrives and one that fails.</p>
      
      <h2>What is User Experience?</h2>
      <p>User Experience encompasses all aspects of the end-user's interaction with a company, its services, and its products. It focuses on understanding users' needs, values, abilities, and limitations to create products that are not just functional but also enjoyable to use.</p>
      
      <h2>Why UX Matters</h2>
      
      <h3>Increased User Satisfaction</h3>
      <p>When users find a product easy and pleasant to use, they're more likely to be satisfied with their experience. This satisfaction translates to positive reviews, recommendations, and repeat usage.</p>
      
      <h3>Higher Conversion Rates</h3>
      <p>A well-designed user experience can significantly improve conversion rates. When users can easily navigate your website or app and find what they're looking for without frustration, they're more likely to complete desired actions like making a purchase or signing up for a service.</p>
      
      <h3>Reduced Development Costs</h3>
      <p>Investing in UX early in the development process can actually save money in the long run. By identifying and addressing usability issues before development begins, you can avoid costly redesigns and updates later.</p>
      
      <h3>Brand Loyalty</h3>
      <p>A positive user experience builds trust and fosters loyalty. Users who consistently have good experiences with your product are more likely to become loyal customers and brand advocates.</p>
      
      <h2>Key Elements of Good UX</h2>
      
      <h3>Usability</h3>
      <p>Your product should be easy to use and navigate, with intuitive interfaces that don't require extensive learning.</p>
      
      <h3>Accessibility</h3>
      <p>Design for all users, including those with disabilities. This includes considerations for screen readers, keyboard navigation, and color contrast.</p>
      
      <h3>Performance</h3>
      <p>Fast loading times and smooth interactions are essential for a good user experience. Users quickly abandon slow or laggy applications.</p>
      
      <h3>Visual Design</h3>
      <p>Aesthetically pleasing design that aligns with your brand identity helps create a positive impression and enhances the overall experience.</p>
      
      <h3>Content</h3>
      <p>Clear, concise, and relevant content helps users understand your product and how to use it effectively.</p>
      
      <h2>How to Improve UX</h2>
      
      <h3>User Research</h3>
      <p>Understand your users through interviews, surveys, and analytics to identify their needs, pain points, and behaviors.</p>
      
      <h3>Usability Testing</h3>
      <p>Regularly test your product with real users to identify usability issues and areas for improvement.</p>
      
      <h3>Iterative Design</h3>
      <p>Continuously refine your product based on user feedback and testing results. UX is not a one-time effort but an ongoing process.</p>
      
      <h3>Consistency</h3>
      <p>Maintain consistency in design elements, interactions, and terminology throughout your product to create a cohesive experience.</p>
      
      <p>By prioritizing user experience in your digital products, you can create solutions that not only meet users' needs but also delight them, leading to better business outcomes and long-term success.</p>
    `,
    image: "/logo/Shibaccus.png?height=600&width=800",
    date: "April 12, 2023",
    author: "Michael Chen",
    authorImage: "/logo/Shibaccus.png?height=100&width=100",
    authorBio:
      "Michael is a UX researcher and designer who has worked with companies ranging from startups to Fortune 500 enterprises. He is passionate about creating user-centered designs that solve real problems.",
    category: "UX/UI",
    readTime: "6 min read",
    featured: false,
    tags: ["UX Design", "User Experience", "Product Design", "UI Design"],
    relatedPosts: [1, 6],
  },
  {
    id: 4,
    title: "Optimizing Website Performance for Better Conversion Rates",
    excerpt:
      "Discover how improving your website's performance can lead to higher conversion rates and better user engagement.",
    content: `
      <p>Website performance is a critical factor that directly impacts user experience, search engine rankings, and ultimately, conversion rates. In today's fast-paced digital world, users expect websites to load quickly and respond immediately to their interactions.</p>
      
      <h2>The Impact of Website Performance on Conversions</h2>
      
      <p>Research consistently shows a strong correlation between website performance and business metrics:</p>
      
      <ul>
        <li>A 1-second delay in page load time can result in a 7% reduction in conversions</li>
        <li>53% of mobile users abandon sites that take longer than 3 seconds to load</li>
        <li>Every 100ms improvement in load time can increase conversion rates by 1%</li>
        <li>Faster websites have lower bounce rates and higher average session durations</li>
      </ul>
      
      <h2>Key Performance Metrics to Monitor</h2>
      
      <h3>Core Web Vitals</h3>
      <p>Google's Core Web Vitals have become essential performance metrics:</p>
      <ul>
        <li><strong>Largest Contentful Paint (LCP)</strong>: Measures loading performance. Aim for LCP to occur within 2.5 seconds of page load.</li>
        <li><strong>First Input Delay (FID)</strong>: Measures interactivity. Pages should have an FID of less than 100 milliseconds.</li>
        <li><strong>Cumulative Layout Shift (CLS)</strong>: Measures visual stability. Pages should maintain a CLS of less than 0.1.</li>
      </ul>
      
      <h3>Additional Metrics</h3>
      <ul>
        <li><strong>Time to First Byte (TTFB)</strong>: How quickly the server responds to a request</li>
        <li><strong>Total Blocking Time (TBT)</strong>: The total time the main thread is blocked</li>
        <li><strong>Speed Index</strong>: How quickly content is visually displayed during page load</li>
      </ul>
      
      <h2>Performance Optimization Strategies</h2>
      
      <h3>Image Optimization</h3>
      <p>Images often account for the majority of a webpage's size. Optimize them by:</p>
      <ul>
        <li>Using modern formats like WebP or AVIF</li>
        <li>Implementing responsive images with srcset</li>
        <li>Lazy loading images below the fold</li>
        <li>Properly sizing images to avoid unnecessary downloads</li>
      </ul>
      
      <h3>Code Optimization</h3>
      <ul>
        <li>Minify and compress HTML, CSS, and JavaScript</li>
        <li>Remove unused code and dependencies</li>
        <li>Implement code splitting to load only what's needed</li>
        <li>Use tree shaking to eliminate dead code</li>
      </ul>
      
      <h3>Caching Strategies</h3>
      <ul>
        <li>Implement browser caching with appropriate cache headers</li>
        <li>Use a Content Delivery Network (CDN) to cache content closer to users</li>
        <li>Implement service workers for offline capabilities</li>
      </ul>
      
      <h3>Server Optimization</h3>
      <ul>
        <li>Upgrade to HTTP/2 or HTTP/3</li>
        <li>Enable GZIP or Brotli compression</li>
        <li>Optimize database queries</li>
        <li>Consider serverless architectures for better scaling</li>
      </ul>
      
      <h3>Critical Rendering Path Optimization</h3>
      <ul>
        <li>Inline critical CSS</li>
        <li>Defer non-critical JavaScript</li>
        <li>Preload important resources</li>
        <li>Reduce render-blocking resources</li>
      </ul>
      
      <h2>Measuring and Monitoring Performance</h2>
      
      <p>Regularly test your website's performance using tools like:</p>
      <ul>
        <li>Google PageSpeed Insights</li>
        <li>Lighthouse</li>
        <li>WebPageTest</li>
        <li>Chrome DevTools Performance panel</li>
        <li>Real User Monitoring (RUM) solutions</li>
      </ul>
      
      <h2>Case Studies: Performance Improvements and Conversion Impact</h2>
      
      <p>Many companies have documented significant business improvements after optimizing performance:</p>
      
      <ul>
        <li>Pinterest reduced perceived wait times by 40% and saw a 15% increase in search engine traffic and sign-ups</li>
        <li>Mobify found that each 100ms decrease in homepage load speed resulted in a 1.11% increase in session-based conversion</li>
        <li>The BBC found they lost 10% of users for every additional second their site took to load</li>
      </ul>
      
      <p>By prioritizing website performance optimization, you can significantly improve user experience, increase engagement, and ultimately drive higher conversion rates for your business.</p>
    `,
    image: "/logo/Shibaccus.png?height=600&width=800",
    date: "March 5, 2023",
    author: "Emily Rodriguez",
    authorImage: "/logo/Shibaccus.png?height=100&width=100",
    authorBio:
      "Emily is a performance optimization specialist with a background in front-end development. She helps companies improve their website speed and user experience to drive better business results.",
    category: "Performance",
    readTime: "7 min read",
    featured: false,
    tags: ["Web Performance", "Optimization", "Conversion Rate", "User Experience"],
    relatedPosts: [2, 5],
  },
  {
    id: 5,
    title: "The Future of Mobile App Development",
    excerpt:
      "Explore the emerging trends and technologies that will shape the future of mobile application development.",
    content: `
      <p>Mobile app development continues to evolve at a rapid pace, driven by advances in technology, changing user expectations, and new business requirements. Understanding these trends is essential for developers and businesses looking to stay competitive in the mobile app landscape.</p>
      
      <h2>Cross-Platform Development Evolution</h2>
      
      <p>Cross-platform development has come a long way from its early days:</p>
      
      <h3>React Native and Flutter Maturity</h3>
      <p>React Native and Flutter have matured significantly, offering near-native performance with the efficiency of cross-platform development. These frameworks continue to evolve with better performance optimizations, expanded component libraries, and improved developer experiences.</p>
      
      <h3>Web-Based Mobile Apps</h3>
      <p>Progressive Web Apps (PWAs) continue to gain traction as they offer app-like experiences through the web browser, eliminating the need for app store downloads. With improved capabilities like offline functionality, push notifications, and hardware access, PWAs are becoming viable alternatives for many use cases.</p>
      
      <h2>AI and Machine Learning Integration</h2>
      
      <p>Artificial intelligence and machine learning are transforming mobile apps:</p>
      
      <h3>On-Device ML</h3>
      <p>On-device machine learning is becoming more powerful, allowing apps to perform complex AI tasks without sending data to the cloud. This improves privacy, reduces latency, and enables offline functionality for AI features.</p>
      
      <h3>Personalization</h3>
      <p>AI-driven personalization is creating more engaging user experiences by tailoring content, recommendations, and interfaces to individual preferences and behaviors.</p>
      
      <h3>Computer Vision and AR</h3>
      <p>Advanced computer vision capabilities are enabling new augmented reality experiences, from virtual try-ons for retail to immersive gaming and educational applications.</p>
      
      <h2>5G Impact</h2>
      
      <p>The rollout of 5G networks is opening new possibilities for mobile apps:</p>
      
      <h3>High-Definition Streaming</h3>
      <p>With dramatically increased bandwidth, apps can offer 4K or even 8K video streaming, high-quality audio, and more immersive media experiences.</p>
      
      <h3>Real-Time Applications</h3>
      <p>Ultra-low latency enables truly real-time applications, from cloud gaming to remote control of devices and vehicles.</p>
      
      <h3>IoT Integration</h3>
      <p>5G facilitates better integration with IoT devices, allowing mobile apps to serve as control centers for increasingly complex networks of connected devices.</p>
      
      <h2>Super Apps and Mini Programs</h2>
      
      <p>Following the success of WeChat in China, the concept of super apps is gaining global interest:</p>
      
      <h3>All-in-One Platforms</h3>
      <p>Super apps combine multiple services within a single application, from messaging and social networking to e-commerce, payments, and service booking.</p>
      
      <h3>Mini Programs</h3>
      <p>Lightweight applications that run within a super app without requiring separate downloads are becoming popular, offering a compromise between web and native experiences.</p>
      
      <h2>Privacy and Security Focus</h2>
      
      <p>As privacy regulations tighten globally, mobile app development is adapting:</p>
      
      <h3>Privacy by Design</h3>
      <p>Privacy considerations are being integrated from the earliest stages of app development rather than added as afterthoughts.</p>
      
      <h3>Transparent Data Practices</h3>
      <p>Apps are becoming more transparent about data collection and usage, with clearer user controls and consent mechanisms.</p>
      
      <h3>Enhanced Authentication</h3>
      <p>Biometric authentication, multi-factor authentication, and passwordless login methods are becoming standard security features.</p>
      
      <h2>Low-Code/No-Code Development</h2>
      
      <p>The democratization of app development continues:</p>
      
      <h3>Citizen Developers</h3>
      <p>Low-code and no-code platforms are enabling non-technical users to create functional mobile apps, addressing the developer shortage and accelerating digital transformation.</p>
      
      <h3>Professional Augmentation</h3>
      <p>Professional developers are using these platforms to handle routine aspects of development, allowing them to focus on more complex and creative tasks.</p>
      
      <h2>Foldable and Multi-Screen Devices</h2>
      
      <p>New form factors are creating design challenges and opportunities:</p>
      
      <h3>Adaptive Interfaces</h3>
      <p>Apps need to adapt seamlessly to different screen configurations, from folded to unfolded states and across multiple screens.</p>
      
      <h3>Multi-Tasking Experiences</h3>
      <p>Developers are creating new experiences that take advantage of larger screens and multi-window capabilities.</p>
      
      <p>The future of mobile app development will be shaped by these trends, requiring developers to continuously learn and adapt. Those who embrace these changes will be well-positioned to create innovative, engaging, and successful mobile applications in the coming years.</p>
    `,
    image: "/logo/Shibaccus.png?height=600&width=800",
    date: "February 20, 2023",
    author: "David Kim",
    authorImage: "/logo/Shibaccus.png?height=100&width=100",
    authorBio:
      "David is a mobile app developer and technology strategist who has been building apps for iOS and Android for over a decade. He regularly speaks at technology conferences about the future of mobile development.",
    category: "Mobile",
    readTime: "9 min read",
    featured: false,
    tags: ["Mobile Development", "App Development", "Technology Trends", "Cross-Platform"],
    relatedPosts: [2, 4],
  },
  {
    id: 6,
    title: "Building Accessible Websites: A Complete Guide",
    excerpt: "Learn how to create websites that are accessible to all users, including those with disabilities.",
    content: `
      <p>Web accessibility ensures that websites, tools, and technologies are designed and developed so that people with disabilities can use them. More than just a legal requirement in many jurisdictions, accessibility is a fundamental aspect of inclusive design that benefits all users.</p>
      
      <h2>Understanding Web Accessibility</h2>
      
      <h3>Who Benefits from Accessibility?</h3>
      <p>Accessibility primarily benefits people with disabilities, including those with:</p>
      <ul>
        <li>Visual impairments (blindness, low vision, color blindness)</li>
        <li>Hearing impairments (deafness, hard of hearing)</li>
        <li>Motor impairments (limited fine motor control, slower response time)</li>
        <li>Cognitive impairments (learning disabilities, attention deficit disorders)</li>
      </ul>
      
      <p>However, accessibility features often benefit all users. For example, captions help not only deaf users but also those watching videos in noisy environments or learning a new language.</p>
      
      <h3>Legal and Ethical Considerations</h3>
      <p>Many countries have laws requiring digital accessibility, such as:</p>
      <ul>
        <li>The Americans with Disabilities Act (ADA) in the US</li>
        <li>The Equality Act in the UK</li>
        <li>The European Accessibility Act in the EU</li>
      </ul>
      
      <p>Beyond legal compliance, accessibility is an ethical responsibility to ensure equal access to information and functionality for all users.</p>
      
      <h2>Web Content Accessibility Guidelines (WCAG)</h2>
      
      <p>The Web Content Accessibility Guidelines (WCAG) provide the standard for web accessibility. The guidelines are organized around four principles:</p>
      
      <h3>1. Perceivable</h3>
      <p>Information and user interface components must be presentable to users in ways they can perceive.</p>
      <ul>
        <li>Provide text alternatives for non-text content</li>
        <li>Provide captions and alternatives for multimedia</li>
        <li>Create content that can be presented in different ways</li>
        <li>Make it easier for users to see and hear content</li>
      </ul>
      
      <h3>2. Operable</h3>
      <p>User interface components and navigation must be operable.</p>
      <ul>
        <li>Make all functionality available from a keyboard</li>
        <li>Give users enough time to read and use content</li>
        <li>Do not use content that causes seizures or physical reactions</li>
        <li>Help users navigate and find content</li>
      </ul>
      
      <h3>3. Understandable</h3>
      <p>Information and the operation of the user interface must be understandable.</p>
      <ul>
        <li>Make text readable and understandable</li>
        <li>Make content appear and operate in predictable ways</li>
        <li>Help users avoid and correct mistakes</li>
      </ul>
      
      <h3>4. Robust</h3>
      <p>Content must be robust enough to be interpreted by a wide variety of user agents, including assistive technologies.</p>
      <ul>
        <li>Maximize compatibility with current and future tools</li>
      </ul>
      
      <h2>Practical Implementation Guidelines</h2>
      
      <h3>Semantic HTML</h3>
      <p>Use semantic HTML elements that clearly describe their meaning to browsers and assistive technologies:</p>
      <ul>
        <li>Use <code>&lt;header&gt;</code>, <code>&lt;nav&gt;</code>, <code>&lt;main&gt;</code>, <code>&lt;section&gt;</code>, <code>&lt;article&gt;</code>, <code>&lt;aside&gt;</code>, and <code>&lt;footer&gt;</code> instead of generic <code>&lt;div&gt;</code> elements</li>
        <li>Use heading elements (<code>&lt;h1&gt;</code> through <code>&lt;h6&gt;</code>) in a logical hierarchy</li>
        <li>Use <code>&lt;button&gt;</code> for interactive elements that perform an action</li>
        <li>Use <code>&lt;a&gt;</code> for elements that navigate to a new page or location</li>
      </ul>
      
      <h3>Images and Media</h3>
      <p>Make non-text content accessible:</p>
      <ul>
        <li>Add descriptive alt text to images that convey information</li>
        <li>Use empty alt attributes (alt="") for decorative images</li>
        <li>Provide transcripts for audio content</li>
        <li>Include captions and audio descriptions for video content</li>
      </ul>
      
      <h3>Keyboard Accessibility</h3>
      <p>Ensure all functionality is available using a keyboard alone:</p>
      <ul>
        <li>Make sure all interactive elements are keyboard focusable</li>
        <li>Create a logical tab order</li>
        <li>Provide visible focus indicators</li>
        <li>Avoid keyboard traps where focus cannot move away from an element</li>
      </ul>
      
      <h3>Color and Contrast</h3>
      <p>Ensure sufficient contrast and don't rely solely on color:</p>
      <ul>
        <li>Maintain a contrast ratio of at least 4.5:1 for normal text and 3:1 for large text</li>
        <li>Don't use color as the only visual means of conveying information</li>
        <li>Provide additional indicators like icons, patterns, or text</li>
      </ul>
      
      <h3>Forms</h3>
      <p>Create accessible forms:</p>
      <ul>
        <li>Associate labels with form controls using the <code>for</code> attribute</li>
        <li>Group related form elements with <code>&lt;fieldset&gt;</code> and <code>&lt;legend&gt;</code></li>
        <li>Provide clear error messages and suggestions for correction</li>
        <li>Allow users to recover from errors</li>
      </ul>
      
      <h3>ARIA (Accessible Rich Internet Applications)</h3>
      <p>Use ARIA attributes when HTML semantics are not sufficient:</p>
      <ul>
        <li>Use ARIA landmarks to identify regions of a page</li>
        <li>Add <code>aria-label</code> or <code>aria-labelledby</code> to elements without visible labels</li>
        <li>Use <code>aria-expanded</code>, <code>aria-hidden</code>, and other states to convey dynamic content changes</li>
        <li>Remember: No ARIA is better than bad ARIA</li>
      </ul>
      
      <h2>Testing for Accessibility</h2>
      
      <h3>Automated Testing</h3>
      <p>Use automated tools to catch common issues:</p>
      <ul>
        <li>Lighthouse in Chrome DevTools</li>
        <li>axe by Deque Systems</li>
        <li>WAVE by WebAIM</li>
        <li>Pa11y for continuous integration</li>
      </ul>
      
      <h3>Manual Testing</h3>
      <p>Complement automated testing with manual checks:</p>
      <ul>
        <li>Keyboard navigation testing</li>
        <li>Screen reader testing (NVDA, JAWS, VoiceOver)</li>
        <li>Testing with high contrast and zoom settings</li>
        <li>Testing with reduced motion preferences</li>
      </ul>
      
      <h3>User Testing</h3>
      <p>Involve people with disabilities in your testing process:</p>
      <ul>
        <li>Recruit participants with various disabilities</li>
        <li>Observe how they use your website</li>
        <li>Gather feedback on barriers they encounter</li>
      </ul>
      
      <h2>Conclusion</h2>
      
      <p>Building accessible websites is not just about compliance—it's about creating inclusive experiences that work for everyone. By following these guidelines and making accessibility a priority from the beginning of your development process, you can ensure your websites serve all users effectively.</p>
      
      <p>Remember that accessibility is not a one-time effort but an ongoing commitment. As your website evolves, continue to test and improve its accessibility to provide the best possible experience for all users.</p>
    `,
    image: "/logo/Shibaccus.png?height=600&width=800",
    date: "January 8, 2023",
    author: "Lisa Thompson",
    authorImage: "/logo/Shibaccus.png?height=100&width=100",
    authorBio:
      "Lisa is an accessibility specialist and front-end developer who advocates for inclusive design practices. She conducts accessibility audits and training for organizations committed to making their digital products accessible to all users.",
    category: "Accessibility",
    readTime: "10 min read",
    featured: false,
    tags: ["Accessibility", "Web Development", "Inclusive Design", "WCAG"],
    relatedPosts: [1, 3],
  },
]

export async function GET(request: Request, { params }: { params: { id: string } }) {
  try {
    const id = Number.parseInt(params.id)

    // Find the blog post with the matching ID
    const post = blogPosts.find((post) => post.id === id)

    if (!post) {
      return NextResponse.json({ error: "Blog post not found" }, { status: 404 })
    }

    // Get related posts
    let relatedPosts: any[] = []
    if (post.relatedPosts && post.relatedPosts.length > 0) {
      relatedPosts = post.relatedPosts
        .map((relatedId) => {
          const relatedPost = blogPosts.find((p) => p.id === relatedId)
          if (relatedPost) {
            return {
              id: relatedPost.id,
              title: relatedPost.title,
              excerpt: relatedPost.excerpt,
              image: relatedPost.image,
              category: relatedPost.category,
              date: relatedPost.date,
            }
          }
          return null
        })
        .filter(Boolean)
    }

    // Return the post with related posts
    return NextResponse.json(
      {
        post,
        relatedPosts,
      },
      { status: 200 },
    )
  } catch (error) {
    console.error("Error fetching blog post:", error)
    return NextResponse.json({ error: "Failed to fetch blog post" }, { status: 500 })
  }
}

