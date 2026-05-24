
import { GoogleGenAI, Type } from "@google/genai";
import { LearningContent, Subject, Language, ProgrammingLanguage, StandardContent, CodingContent, CareerContent, ClassLevel, Stream, CompetitiveExam } from "../types";

const apiKey = process.env.API_KEY;
const ai = new GoogleGenAI({ apiKey: apiKey });

export const generateLesson = async (
  subject: Subject | null, 
  topic: string, 
  language: Language,
  classLevel: ClassLevel | null,
  stream: Stream | null, 
  programmingLanguage?: string, // Changed from Enum to string to support WebTech
  exam?: CompetitiveExam | null, // Added Exam
  questionCount: number = 10 // Added Question Count, default 10
): Promise<LearningContent> => {
  
  if (!apiKey) {
    throw new Error("API Key is missing. Please check your environment configuration.");
  }

  // --- LOGIC FOR CAREER GUIDANCE ---
  if (subject === Subject.Career) {
    const prompt = `
      You are GenLearn AI — an expert Tech Career Mentor.
      The user wants guidance on: "${topic}".
      Context: Tech Industry (Software, Data, AI, etc.).
      Language: ${language}.

      STRICT RULES:
      1. Be professional, encouraging, and clear.
      2. Use bullet points for readability.
      3. NO QUIZ.
      4. If the topic is "Internship Guidance":
         - Suggest specific, real-world websites for finding internships (e.g., LinkedIn, Internshala, AngelList, Glassdoor, etc.).
         - Explain how to use them effectively.
      5. If the topic is "Resume Tips":
         - Provide actionable do's and don'ts.
         - Mention ATS (Applicant Tracking Systems).
      6. If the topic is "Roadmaps":
         - Provide a clear, step-by-step path (Beginner -> Intermediate -> Advanced).

      Output JSON format only.
    `;

    try {
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: {
                type: Type.STRING,
                description: "A clear title for the career guidance."
              },
              guidance: {
                type: Type.STRING,
                description: "The main roadmap, advice, or strategy detailed in bullet points."
              },
              recommendedWebsites: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "List of 3-5 specific websites or tools relevant to the request (especially for internships)."
              },
              proTips: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "3-4 professional tips, hacks, or mistakes to avoid."
              }
            },
            required: ["title", "guidance", "recommendedWebsites", "proTips"]
          }
        }
      });

      const text = response.text;
      if (!text) throw new Error("No content generated.");

      const data = JSON.parse(text) as CareerContent;
      data.type = 'career';
      return data;

    } catch (error) {
      console.error("Gemini API Error (Career):", error);
      throw new Error("Failed to generate career guidance. Please try again.");
    }
  }

  // --- LOGIC FOR CODING SUBJECT (Legacy/Direct) ---
  if (subject === Subject.Coding && programmingLanguage) {
    const prompt = `
      You are GenLearn AI — an expert AI Coding Tutor.
      The student wants to learn how to solve: "${topic}".
      Target Technology/Language: ${programmingLanguage}.
      Explanation Language: ${language}.

      STRICT RULES:
      1. Use very easy language.
      2. Explain step-by-step.
      3. Use bullet points for every explanation.
      4. Keep answers short and clear.
      5. Avoid long paragraphs.
      6. Give examples whenever helpful.

      Your task is to provide a complete coding lesson in the following format:
      1. TITLE: A short clear title of what this program does.
      2. ALGORITHM: Step-by-step instructions (simple for school students).
      3. EXPLANATION: Explain the logic in simple words using clear bullet points.
      4. CODE: Clean, well-formatted, working source code in ${programmingLanguage}. Add comments.
      5. SAMPLE INPUT: Example input data.
      6. SAMPLE OUTPUT: Example output data.
      7. COMMON MISTAKES: List 2-3 mistakes beginners often make with this problem.
      8. IMPROVED VERSION: (Optional) A better or optimized version of the code.
      9. NOTES: (Optional) Extra small tips.

      Output JSON format only.
    `;

    try {
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: {
                type: Type.STRING,
                description: "A short clear title of the program."
              },
              algorithm: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "Step by step algorithm instructions."
              },
              explanation: {
                type: Type.STRING,
                description: "Simple explanation of the logic in bullet points."
              },
              code: {
                type: Type.STRING,
                description: `Full working source code in ${programmingLanguage}`
              },
              sampleInput: {
                type: Type.STRING,
                description: "Example input data."
              },
              sampleOutput: {
                type: Type.STRING,
                description: "Expected output data."
              },
              commonMistakes: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "List of common beginner mistakes."
              },
              improvedCode: {
                type: Type.STRING,
                description: "Optional optimized version of the code.",
                nullable: true
              },
              notes: {
                type: Type.STRING,
                description: "Optional extra tips.",
                nullable: true
              }
            },
            required: ["title", "algorithm", "explanation", "code", "sampleInput", "sampleOutput", "commonMistakes"]
          }
        }
      });

      const text = response.text;
      if (!text) throw new Error("No content generated.");

      const data = JSON.parse(text) as CodingContent;
      data.type = 'coding';
      data.programmingLanguage = programmingLanguage;
      return data;

    } catch (error) {
      console.error("Gemini API Error (Coding):", error);
      throw new Error("Failed to generate code solution. Please try again.");
    }
  }

  // --- LOGIC FOR COMPETITIVE EXAMS ---
  if (exam) {
    const prompt = `
      You are GenLearn AI — an AI tutor for students of all ages.
      You are acting as an expert Competitive Exam Mentor for ${exam}.
      Topic/Request: "${topic}"
      Language: ${language}

      If the user asks for 'Syllabus', provide the official syllabus summary.
      If the user asks for 'Strategy', provide a study plan.
      If the user asks a subject topic, explain it relevant to ${exam} difficulty level.

      STRICT RULES:
      1. Use very easy language.
      2. Explain step-by-step.
      3. Use bullet points for every explanation.
      4. Keep answers short and clear.
      5. Avoid long paragraphs or summaries.
      6. Give examples whenever helpful.
      7. If it is a problem, show steps → answer.
      8. If it is a theory concept, give a short definition + simple explanation.
      9. If user asks for exam preparation, give short tips and practice questions.
      
      IMPORTANT:
      - FORMAT THE EXPLANATION AS BULLET POINTS.
      - DO NOT USE LARGE WALLS OF TEXT.
      - KEEP IT PROFESSIONAL BUT SIMPLE.

      Your goal: Make learning extremely simple and super clear.

      Structure your response as JSON:
      1. explanation: Detailed explanation, strategy, or syllabus summary in clear bullet points.
      2. examples: 2 relevant examples or previous year question trends.
      3. quiz: 3 practice questions relevant to ${exam} (MCQ style).
      4. revisionTips: 3 high-yield revision points or shortcuts.
      5. focusAreas: 3 critical concepts or syllabus areas covered here that a student must master.
    `;
    
    // Reuse standard content fetcher logic below
    return fetchStandardContent(prompt);
  }

  // --- LOGIC FOR SCHOOL SUBJECTS (CLASSES 1-12) ---
  let classContext = classLevel ? `The student is in ${classLevel}.` : "The student is a beginner.";
  
  if ((classLevel === 'Class 11' || classLevel === 'Class 12') && stream) {
    classContext += ` They are in the ${stream} Stream.`;
  }
  
  const prompt = `
    You are GenLearn AI — an AI tutor for students of all ages.
    ${classContext}
    Subject: ${subject}
    Topic/Question: "${topic}"
    Language: ${language}
    Requested Quiz Question Count: ${questionCount}

    STRICT RULES:
    1. Use very easy language.
    2. Explain step-by-step.
    3. Use bullet points for every explanation.
    4. Keep answers short and clear.
    5. Avoid long paragraphs or summaries.
    6. Give examples whenever helpful.
    7. If it is a problem, show steps → answer.
    8. If it is a theory concept, give a short definition + simple explanation.
    9. If user asks for exam preparation, give short tips and practice questions.
    
    FORMATTING RULE:
    - Use bullet points for the main explanation.
    - Do not use long paragraphs.
    - QUIZ SECTION: You MUST generate exactly ${questionCount} questions.
    - QUIZ SOLUTIONS: Explain the answer in one single sentence.

    Your goal: Make learning extremely simple and super clear.

    Adjust the complexity suitable for a student in ${classLevel}.
    
    Structure your response as JSON:
    1. explanation: A clear step-by-step explanation in bullet points.
    2. examples: 2 real-life examples.
    3. quiz: Exactly ${questionCount} multiple-choice questions for practice.
    4. revisionTips: 3 short revision points to remember.
    5. focusAreas: 3 key syllabus topics or concepts to focus on if the student struggles.
  `;

  return fetchStandardContent(prompt);
};

// Helper to avoid duplicating the standard content fetch code
async function fetchStandardContent(prompt: string): Promise<StandardContent> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            explanation: {
              type: Type.STRING,
              description: "A clear step-by-step explanation formatted as bullet points. Keep it short and simple."
            },
            examples: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "2 examples or relevant points."
            },
            quiz: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  question: { type: Type.STRING },
                  options: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                    description: "3 options"
                  },
                  correctAnswer: { type: Type.STRING, description: "The correct option text" },
                  solution: { type: Type.STRING, description: "A single sentence explaining the correct answer." }
                },
                required: ["question", "options", "correctAnswer"]
              },
              description: "The list of quiz questions."
            },
            revisionTips: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "3 short revision tips."
            },
            focusAreas: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "List 3-4 specific sub-topics or concepts covered in this lesson that are critical for understanding. These will be shown to students who score low on the quiz to help them study."
            }
          },
          required: ["explanation", "examples", "quiz", "revisionTips", "focusAreas"]
        }
      }
    });

    const text = response.text;
    if (!text) {
      throw new Error("No content generated.");
    }

    const data = JSON.parse(text) as StandardContent;
    data.type = 'standard';
    return data;

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to generate the lesson. Please try again.");
  }
}
