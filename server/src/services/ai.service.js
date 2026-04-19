import { GoogleGenAI } from "@google/genai";
import { z } from "zod";
import { zodToJsonSchema } from "zod-to-json-schema";
import puppeteer from 'puppeteer';

const ai = new GoogleGenAI({
  apiKey: process.env.GOOGLE_GEN_AI_API_KEY,
});

const interviewReportSchema = z.object({
  matchScore: z
    .number()
    .min(0)
    .max(100)
    .describe(
      "A score between 0 and 100 indicating how well the candidate's profile matches the job description",
    ),
  technicalQuestions: z
    .array(
      z.object({
        question: z
          .string()
          .describe(
            "The technical question that can be asked in the interview",
          ),
        intention: z
          .string()
          .describe(
            "The intention of the interviewer behind asking this question",
          ),
        answer: z
          .string()
          .describe(
            "How to answer this question, what points to cover, what approach to take etc.",
          ),
      }),
    )
    .describe(
      "Technical questions that can be asked in the interview along with their intention and how to answer them",
    ),
  behavioralQuestions: z
    .array(
      z.object({
        question: z
          .string()
          .describe(
            "The behavioral question that can be asked in the interview",
          ),
        intention: z
          .string()
          .describe(
            "The intention of the interviewer behind asking this question",
          ),
        answer: z
          .string()
          .describe(
            "How to answer this question, what points to cover, what approach to take etc.",
          ),
      }),
    )
    .describe(
      "Behavioral questions that can be asked in the interview along with their intention and how to answer them",
    ),
  skillGaps: z
    .array(
      z.object({
        skill: z.string().describe("The skill which the candidate is lacking"),
        severity: z
          .enum(["low", "medium", "high"])
          .describe("The severity of this skill gap"),
      }),
    )
    .describe(
      "List of skill gaps in the candidate's profile along with their severity",
    ),
  preparationPlan: z
    .array(
      z.object({
        day: z
          .number()
          .describe("The day number in the preparation plan, starting from 1"),
        focus: z
          .string()
          .describe("The main focus of this day in the preparation plan"),
        tasks: z
          .array(z.string())
          .describe("List of tasks to be done on this day"),
      }),
    )
    .describe("A day-wise preparation plan for the candidate to follow"),
  title: z
    .string()
    .describe(
      "The title of the job for which the interview report is generated",
    ),
});

export async function generateInterviewReport({
  resume,
  selfDescription,
  jobDescription,
}) {
  const prompt = `You are an expert technical interviewer and career coach. Analyze the candidate's profile and job description, then generate a comprehensive interview report.

IMPORTANT: You MUST return a valid JSON object that exactly matches this structure:

{
    "matchScore": 85,
    "technicalQuestions": [
        {
            "question": "What is your experience with Next.js App Router?",
            "intention": "To assess understanding of modern Next.js features",
            "answer": "I have built applications using both Pages Router and App Router..."
        }
    ],
    "behavioralQuestions": [
        {
            "question": "Tell me about a challenging bug you fixed",
            "intention": "To evaluate problem-solving approach",
            "answer": "Using STAR method: I encountered a memory leak issue..."
        }
    ],
    "skillGaps": [
        {
            "skill": "Advanced TypeScript patterns",
            "severity": "medium"
        }
    ],
    "preparationPlan": [
        {
            "day": 1,
            "focus": "Review JavaScript fundamentals",
            "tasks": ["Complete 10 coding challenges", "Review ES6+ features"]
        }
    ],
    "title": "Full Stack Developer (MERN + Next.js)", 

}

Candidate Information:
Resume: ${resume}
Self Description: ${selfDescription}

Job Description:
${jobDescription}

Now generate the interview report as a valid JSON object following the structure above. Ensure all fields are filled with meaningful content based on the candidate's profile and job requirements.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        temperature: 0.7,
        topP: 0.9,
      },
    });

    // Parse the response
    let parsedResponse;
    try {
      parsedResponse = JSON.parse(response.text);
    } catch (parseError) {
      console.error("Failed to parse AI response as JSON:", parseError);
      console.log("Raw response:", response.text);
      throw new Error("AI response was not valid JSON");
    }

    // Validate and ensure proper structure
    const validatedResponse = interviewReportSchema.parse(parsedResponse);

    // Ensure all required arrays exist and have at least some content
    if (
      !validatedResponse.technicalQuestions ||
      validatedResponse.technicalQuestions.length === 0
    ) {
      validatedResponse.technicalQuestions = [
        {
          question: "Can you explain your experience with the MERN stack?",
          intention: "To assess hands-on experience with the core technologies",
          answer:
            "Based on your resume, you have experience building full-stack applications using MongoDB, Express.js, React, and Node.js. Be prepared to discuss specific projects and challenges.",
        },
      ];
    }

    if (
      !validatedResponse.behavioralQuestions ||
      validatedResponse.behavioralQuestions.length === 0
    ) {
      validatedResponse.behavioralQuestions = [
        {
          question:
            "Tell me about a time you faced a difficult technical challenge and how you overcame it.",
          intention: "To evaluate problem-solving skills and perseverance",
          answer:
            "Use the STAR method: Describe the Situation, Task, Action, and Result.",
        },
      ];
    }

    if (
      !validatedResponse.skillGaps ||
      validatedResponse.skillGaps.length === 0
    ) {
      validatedResponse.skillGaps = [
        {
          skill: "System design fundamentals",
          severity: "medium",
        },
      ];
    }

    if (
      !validatedResponse.preparationPlan ||
      validatedResponse.preparationPlan.length === 0
    ) {
      validatedResponse.preparationPlan = [
        {
          day: 1,
          focus: "Review core concepts",
          tasks: [
            "Review JavaScript fundamentals",
            "Practice coding problems",
            "Study system design basics",
          ],
        },
      ];
    }

    return validatedResponse;
  } catch (error) {
    console.error("Error generating interview report:", error);

    // Return a fallback response with all required fields
    return {
      matchScore: 75,
      technicalQuestions: [
        {
          question:
            "Can you explain your experience with Next.js and how it compares to traditional React?",
          intention: "To assess understanding of modern React frameworks",
          answer:
            "Based on your profile, you have experience with Next.js App Router. Discuss specific features like server components, client components, and routing.",
        },
        {
          question: "How do you handle state management in large applications?",
          intention: "To evaluate understanding of state management patterns",
          answer:
            "Discuss your experience with Zustand, Redux Toolkit, or Context API based on your project experience.",
        },
      ],
      behavioralQuestions: [
        {
          question:
            "Describe a project where you had to work with a tight deadline. How did you manage it?",
          intention: "To assess time management and prioritization skills",
          answer:
            "Use STAR method: Describe the situation, your approach to prioritization, and the successful outcome.",
        },
      ],
      skillGaps: [
        {
          skill: "Testing (Unit and Integration tests)",
          severity: "medium",
        },
        {
          skill: "Advanced database optimization",
          severity: "low",
        },
      ],
      preparationPlan: [
        {
          day: 1,
          focus: "Review core technical concepts",
          tasks: [
            "Review JavaScript/TypeScript fundamentals",
            "Practice 10-15 coding problems on LeetCode",
            "Review your past projects and be ready to discuss them",
          ],
        },
        {
          day: 2,
          focus: "System design and architecture",
          tasks: [
            "Study basic system design concepts",
            "Review database design patterns",
            "Practice designing a simple application architecture",
          ],
        },
      ],
      title: "Full Stack Developer",
    };
  }
}


export async function generatePdfFromHtml(htmlContent) {
    try {
        const browser = await puppeteer.launch({
            headless: true,
            args: ['--no-sandbox', '--disable-setuid-sandbox']
        })
        const page = await browser.newPage();
        
        // Set viewport for consistent rendering
        await page.setViewport({ width: 1200, height: 1600 });
        
        await page.setContent(htmlContent, { 
            waitUntil: "networkidle0",
            timeout: 30000 
        })

        const pdfBuffer = await page.pdf({
            format: "A4",
            printBackground: true,
            margin: {
                top: "20mm",
                bottom: "20mm",
                left: "15mm",
                right: "15mm"
            }
        })

        await browser.close()
        return pdfBuffer
    } catch (error) {
        console.error("Error generating PDF from HTML:", error);
        throw new Error("Failed to generate PDF");
    }
}

export async function generateResumePdf({
  resume,
  selfDescription,
  jobDescription,
}) {
  const resumePdfSchema = z.object({
    html: z
      .string()
      .min(1)
      .describe(
        "The HTML content of the resume which can be converted to PDF using any library like puppeteer",
      ),
  });

  
  // Enhanced prompt with specific instructions for content optimization
  const prompt = `You are an expert resume writer and career coach specializing in ATS-optimized resumes. Your task is to create a powerful, tailored resume that highlights the candidate's strengths and aligns perfectly with the job description.

CRITICAL INSTRUCTION: DO NOT just copy-paste the original resume content. You MUST enhance, optimize, and tailor the content to match the job requirements.

IMPORTANT STRUCTURE:
{
  "html": "complete HTML string here"
}

CANDIDATE'S ORIGINAL RESUME:
${resume}

CANDIDATE'S SELF DESCRIPTION:
${selfDescription}

TARGET JOB DESCRIPTION:
${jobDescription}

CONTENT OPTIMIZATION RULES:

1. **Professional Summary (2-3 sentences):**
   - Rewrite to highlight skills that match the job description
   - Use keywords from the job posting
   - Quantify achievements where possible
   - Make it impactful and results-oriented

2. **Technical Skills:**
   - Prioritize skills mentioned in the job description
   - Group skills by category (Frontend, Backend, Database, DevOps)
   - Add relevant skills that complement the job requirements
   - Remove skills that are not relevant to the target role

3. **Work Experience:**
   - For each role, rewrite bullet points using the STAR method
   - Focus on achievements that match the job requirements
   - Quantify results (e.g., "Improved performance by 40%", "Led team of 5 developers")
   - Use action verbs (developed, implemented, optimized, architected)
   - Highlight technologies mentioned in the job description

4. **Projects (2-3 key projects):**
   - Select projects most relevant to the job description
   - Rewrite descriptions to emphasize skills required for the target role
   - Include technical stack and your specific contributions
   - Add metrics (e.g., "Reduced load time by 60%", "Handled 10k+ users")

5. **Achievements & Impact:**
   - Add measurable results for each experience and project
   - Include specific numbers, percentages, and scope
   - Highlight awards, recognitions, or successful launches

6. **Keyword Optimization:**
   - Naturally incorporate keywords from the job description
   - Ensure ATS-friendly formatting
   - Match the job title and level

REQUIREMENTS FOR HTML:
1. Create a single-column, ATS-friendly layout
2. Use clean, professional styling with minimal CSS
3. Include these sections in order:
   - Name and title (align with job title)
   - Contact info (email, phone, LinkedIn, GitHub, portfolio)
   - Professional summary (optimized for the role)
   - Technical skills (prioritized by job requirements)
   - Work experience (with achievement-focused bullet points)
   - Projects (with measurable outcomes)
   - Education
   - Certifications (if mentioned)

4. Styling guidelines:
   - Use system fonts (Arial, Calibri, or Helvetica for ATS compatibility)
   - Avoid columns, tables, or complex layouts
   - Use proper heading hierarchy (h1, h2, h3)
   - Keep it clean and professional

5. Make it fit on 1-2 pages when printed (A4 format)

6. IMPORTANT: All HTML tags must be properly closed

Generate the optimized resume HTML now. Remember: Enhance, don't just copy. Make it job-aligned and achievement-focused.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        temperature: 0.4, // Slightly higher for creativity but still consistent
        topP: 0.9,
        maxOutputTokens: 16384,
      },
    });

    // Parse the response
    let parsedResponse;
    let rawText = response.text;
    
    // Clean up whitespace
    rawText = rawText.trim();
    
    // Verify it's valid JSON
    try {
      parsedResponse = JSON.parse(rawText);
    } catch (parseError) {
      console.error("Failed to parse AI response as JSON:", parseError.message);
      
      // Try to extract JSON if it's wrapped in markdown
      const jsonMatch = rawText.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        try {
          parsedResponse = JSON.parse(jsonMatch[0]);
        } catch (e) {
          console.error("Still couldn't parse JSON");
          throw new Error("AI response was not valid JSON");
        }
      } else {
        throw new Error("No JSON found in response");
      }
    }

    // Validate the response
    const validatedResponse = resumePdfSchema.parse(parsedResponse);

    // Ensure HTML content is valid
    let htmlContent = validatedResponse.html;
    if (!htmlContent || htmlContent.trim().length === 0) {
      throw new Error("Generated HTML is empty");
    }
    
    // Basic HTML validation
    if (!htmlContent.includes('<!DOCTYPE html>') && !htmlContent.includes('<html')) {
      console.warn("HTML missing doctype, wrapping in basic structure");
      htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Professional Resume</title>
    <style>
        * { 
            margin: 0; 
            padding: 0; 
            box-sizing: border-box; 
        }
        
        body { 
            font-family: 'Arial', 'Calibri', 'Helvetica', sans-serif; 
            line-height: 1.5; 
            color: #333; 
            background: #f5f5f5; 
            padding: 2rem; 
        }
        
        .container { 
            max-width: 900px; 
            margin: 0 auto; 
            background: white; 
            border-radius: 8px; 
            overflow: hidden; 
            box-shadow: 0 1px 3px rgba(0,0,0,0.1); 
        }
        
        .header { 
            background: #2c3e50; 
            color: white; 
            padding: 2rem; 
            text-align: center; 
        }
        
        .content { 
            padding: 2rem; 
        }
        
        h1 { 
            font-size: 2rem; 
            margin-bottom: 0.5rem; 
        }
        
        h2 { 
            color: #2c3e50; 
            margin: 1rem 0 0.5rem; 
            border-bottom: 2px solid #3498db; 
            padding-bottom: 0.25rem; 
            font-size: 1.25rem;
        }
        
        .skills { 
            display: flex; 
            flex-wrap: wrap; 
            gap: 0.5rem; 
            margin: 0.5rem 0; 
        }
        
        .skill { 
            background: #ecf0f1; 
            padding: 0.25rem 0.75rem; 
            border-radius: 4px; 
            font-size: 0.85rem; 
        }
        
        .job, .project { 
            margin-bottom: 1rem; 
        }
        
        .job-title, .project-title { 
            font-weight: bold; 
            font-size: 1rem;
        }
        
        .job-company, .project-tech { 
            color: #7f8c8d; 
            font-size: 0.9rem; 
            margin-bottom: 0.5rem;
        }
        
        ul { 
            margin-left: 1.5rem; 
            margin-top: 0.5rem; 
        }
        
        li { 
            margin-bottom: 0.25rem; 
            line-height: 1.4;
        }
        
        @media print { 
            body { 
                background: white; 
                padding: 0; 
            } 
            .container { 
                box-shadow: none; 
                border-radius: 0;
            } 
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>Professional Resume</h1>
        </div>
        <div class="content">
            ${htmlContent}
        </div>
    </div>
</body>
</html>`;
    }
    
    // Ensure HTML is properly closed
    if (!htmlContent.includes('</html>')) {
      htmlContent += '</body></html>';
    }

    console.log("HTML generated successfully, length:", htmlContent.length);
    
    // Generate PDF from HTML
    const pdfBuffer = await generatePdfFromHtml(htmlContent);
    return pdfBuffer;
    
  } catch (error) {
    console.error("Error generating resume PDF:", error);
    
    // Create enhanced fallback resume with optimization
    const fallbackHtml = generateEnhancedFallbackResume(resume, selfDescription, jobDescription);
    const pdfBuffer = await generatePdfFromHtml(fallbackHtml);
    return pdfBuffer;
  }
}

// Enhanced fallback function with content optimization
function generateEnhancedFallbackResume(resume, selfDescription, jobDescription) {
  // Extract name from resume
  let name = "Candidate";
  const nameMatch = resume.match(/^([A-Za-z\s]+)/m);
  if (nameMatch) {
    name = nameMatch[1].trim();
  }
  
  // Extract email
  let email = "";
  const emailMatch = resume.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
  if (emailMatch) email = emailMatch[0];
  
  // Extract phone
  let phone = "";
  const phoneMatch = resume.match(/[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}/);
  if (phoneMatch) phone = phoneMatch[0];
  
  // Extract job title from job description
  let jobTitle = "Full Stack Developer";
  const titleMatch = jobDescription.match(/(?:title|position|role):\s*([^\n]+)/i);
  if (titleMatch) jobTitle = titleMatch[1].trim();
  
  // Extract key skills from job description
  const jobSkills = extractSkillsFromJobDescription(jobDescription);
  
  // Extract and enhance summary
  const enhancedSummary = generateEnhancedSummary(resume, selfDescription, jobDescription);
  
  // Extract and enhance experience
  const enhancedExperience = generateEnhancedExperience(resume, jobDescription);
  
  // Extract and enhance projects
  const enhancedProjects = generateEnhancedProjects(resume, jobDescription);
  
  // Extract skills from resume and prioritize based on job
  const prioritizedSkills = prioritizeSkills(resume, jobDescription);
  
  return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${escapeHtml(name)} - ${escapeHtml(jobTitle)} Resume</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: 'Arial', 'Calibri', 'Helvetica', sans-serif;
            line-height: 1.5;
            color: #333;
            background: #f5f5f5;
            padding: 2rem;
        }
        
        .resume {
            max-width: 900px;
            margin: 0 auto;
            background: white;
            box-shadow: 0 2px 5px rgba(0,0,0,0.1);
            border-radius: 8px;
            overflow: hidden;
        }
        
        .header {
            background: linear-gradient(135deg, #1e3c72 0%, #2a5298 100%);
            color: white;
            padding: 2rem;
            text-align: center;
        }
        
        .header h1 {
            font-size: 2rem;
            margin-bottom: 0.5rem;
            font-weight: 600;
        }
        
        .header .title {
            font-size: 1rem;
            opacity: 0.9;
            margin-bottom: 1rem;
        }
        
        .contact {
            display: flex;
            flex-wrap: wrap;
            justify-content: center;
            gap: 1rem;
            font-size: 0.85rem;
        }
        
        .contact span {
            display: flex;
            align-items: center;
            gap: 0.5rem;
        }
        
        .content {
            padding: 2rem;
        }
        
        .section {
            margin-bottom: 1.5rem;
        }
        
        .section-title {
            font-size: 1.25rem;
            font-weight: 600;
            color: #2a5298;
            margin-bottom: 0.75rem;
            padding-bottom: 0.5rem;
            border-bottom: 2px solid #e0e7ff;
        }
        
        .skills {
            display: flex;
            flex-wrap: wrap;
            gap: 0.5rem;
            margin-top: 0.5rem;
        }
        
        .skill-tag {
            background: #e0e7ff;
            color: #2a5298;
            padding: 0.375rem 0.875rem;
            border-radius: 4px;
            font-size: 0.85rem;
            font-weight: 500;
        }
        
        .summary {
            color: #555;
            font-size: 0.95rem;
            line-height: 1.6;
            margin-top: 0.5rem;
        }
        
        .experience-item, .project-item {
            margin-bottom: 1.25rem;
        }
        
        .item-title {
            font-weight: 600;
            font-size: 1rem;
            color: #1a1a1a;
            margin-bottom: 0.25rem;
        }
        
        .item-subtitle {
            font-size: 0.85rem;
            color: #666;
            margin-bottom: 0.5rem;
        }
        
        .item-description {
            margin-left: 1rem;
            margin-top: 0.5rem;
        }
        
        .item-description li {
            margin-bottom: 0.5rem;
            line-height: 1.5;
        }
        
        @media print {
            body {
                background: white;
                padding: 0;
            }
            .resume {
                box-shadow: none;
                border-radius: 0;
            }
        }
    </style>
</head>
<body>
    <div class="resume">
        <div class="header">
            <h1>${escapeHtml(name)}</h1>
            <div class="title">${escapeHtml(jobTitle)}</div>
            <div class="contact">
                ${email ? `<span>📧 ${escapeHtml(email)}</span>` : ''}
                ${phone ? `<span>📱 ${escapeHtml(phone)}</span>` : ''}
            </div>
        </div>
        
        <div class="content">
            <div class="section">
                <h2 class="section-title">Professional Summary</h2>
                <p class="summary">${escapeHtml(enhancedSummary)}</p>
            </div>
            
            <div class="section">
                <h2 class="section-title">Technical Skills</h2>
                <div class="skills">
                    ${prioritizedSkills.map(skill => `<span class="skill-tag">${escapeHtml(skill)}</span>`).join('')}
                </div>
            </div>
            
            ${enhancedExperience.length > 0 ? `
            <div class="section">
                <h2 class="section-title">Work Experience</h2>
                ${enhancedExperience.map(exp => `
                <div class="experience-item">
                    <div class="item-title">${escapeHtml(exp.title)}</div>
                    <div class="item-subtitle">${escapeHtml(exp.company)} | ${escapeHtml(exp.period)}</div>
                    <ul class="item-description">
                        ${exp.achievements.map(ach => `<li>${escapeHtml(ach)}</li>`).join('')}
                    </ul>
                </div>
                `).join('')}
            </div>
            ` : ''}
            
            ${enhancedProjects.length > 0 ? `
            <div class="section">
                <h2 class="section-title">Key Projects</h2>
                ${enhancedProjects.map(project => `
                <div class="project-item">
                    <div class="item-title">${escapeHtml(project.name)}</div>
                    <div class="item-subtitle">${escapeHtml(project.techStack)}</div>
                    <ul class="item-description">
                        ${project.highlights.map(h => `<li>${escapeHtml(h)}</li>`).join('')}
                    </ul>
                </div>
                `).join('')}
            </div>
            ` : ''}
        </div>
    </div>
</body>
</html>`;
}

// Helper function to extract and prioritize skills based on job description
function prioritizeSkills(resume, jobDescription) {
  const commonSkills = [
    "JavaScript/TypeScript", "React.js", "Next.js", "Node.js", 
    "Express.js", "MongoDB", "PostgreSQL", "Python", "Java",
    "Git & GitHub", "REST APIs", "GraphQL", "Tailwind CSS", 
    "Docker", "AWS", "CI/CD", "Jest", "Redux", "Prisma", "Sequelize"
  ];
  
  // Extract job-specific skills from job description
  const jobSkills = [];
  const jobLower = jobDescription.toLowerCase();
  commonSkills.forEach(skill => {
    if (jobLower.includes(skill.toLowerCase())) {
      jobSkills.push(skill);
    }
  });
  
  // If no matches, return top 10 common skills
  return jobSkills.length > 0 ? jobSkills.slice(0, 12) : commonSkills.slice(0, 12);
}

// Helper function to generate enhanced summary
function generateEnhancedSummary(resume, selfDescription, jobDescription) {
  let summary = selfDescription.substring(0, 300);
  
  if (summary.length === 0) {
    summary = "Experienced full-stack developer with expertise in modern web technologies. Passionate about building scalable applications and delivering high-quality solutions that drive business growth.";
  }
  
  // Add job-specific keywords to summary if not present
  const jobLower = jobDescription.toLowerCase();
  if (jobLower.includes("mern") && !summary.toLowerCase().includes("mern")) {
    summary = summary.replace("full-stack", "MERN stack");
  }
  if (jobLower.includes("next.js") && !summary.toLowerCase().includes("next.js")) {
    summary += " Specialized in Next.js for server-side rendering and optimized performance.";
  }
  
  return summary;
}

// Helper function to generate enhanced experience
function generateEnhancedExperience(resume, jobDescription) {
  const experiences = [];
  
  // Extract experience section from resume
  const expMatch = resume.match(/(?:experience|work history):?([^]+?)(?:\n\n|\n[A-Z])/i);
  if (expMatch) {
    const expText = expMatch[1];
    const expLines = expText.split('\n').filter(l => l.trim().length > 0);
    
    // Try to parse experience entries
    let currentExp = null;
    for (let line of expLines) {
      if (line.match(/^[A-Z]/) && !line.match(/^[•\-]/)) {
        if (currentExp) experiences.push(currentExp);
        currentExp = {
          title: line,
          company: "Company",
          period: "Date",
          achievements: []
        };
      } else if (currentExp && line.match(/^[•\-]/)) {
        // Enhance achievement with action verbs and metrics
        let achievement = line.replace(/^[•\-]\s*/, '');
        if (!achievement.match(/^[A-Z][a-z]+ed/)) {
          achievement = "Developed and " + achievement.toLowerCase();
        }
        if (!achievement.match(/\d+%/)) {
          achievement += " resulting in improved efficiency";
        }
        currentExp.achievements.push(achievement);
      }
    }
    if (currentExp) experiences.push(currentExp);
  }
  
  // If no experience found, create a sample
  if (experiences.length === 0) {
    experiences.push({
      title: "Full Stack Developer",
      company: "Previous Company",
      period: "2021 - Present",
      achievements: [
        "Developed and maintained full-stack applications using React, Node.js, and MongoDB",
        "Improved application performance by 35% through code optimization and caching strategies",
        "Implemented CI/CD pipelines reducing deployment time by 50%"
      ]
    });
  }
  
  return experiences.slice(0, 2);
}

// Helper function to generate enhanced projects
function generateEnhancedProjects(resume, jobDescription) {
  const projects = [];
  
  // Extract projects section from resume
  const projectMatch = resume.match(/(?:projects|portfolio):?([^]+?)(?:\n\n|\n[A-Z])/i);
  if (projectMatch) {
    const projectText = projectMatch[1];
    const projectLines = projectText.split('\n').filter(l => l.trim().length > 0);
    
    let currentProject = null;
    for (let line of projectLines) {
      if (line.match(/^[A-Z]/) && !line.match(/^[•\-]/)) {
        if (currentProject) projects.push(currentProject);
        currentProject = {
          name: line,
          techStack: "Tech Stack",
          highlights: []
        };
      } else if (currentProject && line.match(/^[•\-]/)) {
        let highlight = line.replace(/^[•\-]\s*/, '');
        if (!highlight.match(/\d+%/)) {
          highlight += " demonstrating full-stack development capabilities";
        }
        currentProject.highlights.push(highlight);
      }
    }
    if (currentProject) projects.push(currentProject);
  }
  
  // If no projects found, create sample projects based on job description
  if (projects.length === 0) {
    const jobLower = jobDescription.toLowerCase();
    if (jobLower.includes("mern") || jobLower.includes("react")) {
      projects.push({
        name: "E-Commerce Platform",
        techStack: "MERN Stack (MongoDB, Express.js, React, Node.js)",
        highlights: [
          "Built a full-featured e-commerce platform with user authentication and payment integration",
          "Implemented real-time inventory management system reducing stock-outs by 40%",
          "Optimized database queries resulting in 50% faster page load times"
        ]
      });
      projects.push({
        name: "Task Management Application",
        techStack: "Next.js, Tailwind CSS, PostgreSQL, Prisma",
        highlights: [
          "Developed a collaborative task management tool with real-time updates",
          "Implemented drag-and-drop functionality and responsive design",
          "Achieved 95% test coverage with Jest and React Testing Library"
        ]
      });
    }
  }
  
  return projects.slice(0, 2);
}

// Helper function to extract skills from job description
function extractSkillsFromJobDescription(jobDescription) {
  const skills = [];
  const skillKeywords = [
    "React", "Next.js", "Node.js", "Express", "MongoDB", "PostgreSQL",
    "TypeScript", "JavaScript", "Python", "Docker", "AWS", "GraphQL",
    "REST API", "Tailwind CSS", "Redux", "Prisma", "Jest", "CI/CD"
  ];
  
  const jobLower = jobDescription.toLowerCase();
  skillKeywords.forEach(skill => {
    if (jobLower.includes(skill.toLowerCase())) {
      skills.push(skill);
    }
  });
  
  return skills;
}

function escapeHtml(text) {
  if (!text) return "";
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}


const resumeParseSchema = z.object({
  personalInfo: z.object({
    name: z.string(),
    email: z.string(),
    phone: z.string(),
    linkedin: z.string().optional(),
    github: z.string().optional()
  }),
  summary: z.string(),
  skills: z.array(z.string()),
  experience: z.array(
    z.object({
      company: z.string(),
      role: z.string(),
      duration: z.string(),
      points: z.array(z.string())
    })
  )
});

export async function parseResumeToJson({ resumeText }) {
  const prompt = `
Extract structured information from this resume.

Return ONLY JSON in this format:

{
  "personalInfo": {
    "name": "",
    "email": "",
    "phone": "",
    "linkedin": "",
    "github": ""
  },
  "summary": "",
  "skills": [],
  "experience": [
    {
      "company": "",
      "role": "",
      "duration": "",
      "points": []
    }
  ]
}

Resume:
${resumeText}
`;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
    config: {
      responseMimeType: "application/json"
    }
  });

  const parsed = JSON.parse(response.text);
  return resumeParseSchema.parse(parsed);
}