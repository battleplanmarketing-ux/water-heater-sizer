import { GoogleGenAI, Type } from "@google/genai";
import { CalculatorFormState, RecommendationData } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

export async function getWaterHeaterRecommendation(
  inputs: CalculatorFormState
): Promise<RecommendationData> {
  const prompt = `
    You are an expert plumber specializing in residential tank-style water heater sizing.
    Your task is to provide a water heater recommendation based on the top 5 factors for sizing.
    Your response must be ONLY the valid JSON object specified in the schema. Do not add any other text or markdown.

    Here is the household data:
    1.  **People & Showers:**
        - Number of people: ${inputs.people}
        - Maximum number of showers running simultaneously: ${inputs.simultaneousShowers}
    2.  **High-Demand Fixtures:**
        - Has a dishwasher: ${inputs.dishwasher ? "Yes" : "No"}
        - Has a washing machine: ${inputs.washingMachine ? "Yes" : "No"}
        - Has a large soaking tub (> 60 gallons): ${inputs.soakingTub ? "Yes" : "No"}
        - Has a multi-head shower: ${inputs.multiHeadShower ? "Yes" : "No"}
        - Has body sprayers: ${inputs.bodySprayers ? "Yes" : "No"}
    3.  **Heater Type:**
        - Fuel type: ${inputs.fuelType}
    4.  **Usage Habits:**
        - Household usage pattern: ${inputs.usagePattern} (typical, peak hours, or high continuous demand)
    5.  **Location Factor:**
        - Groundwater Temperature (based on climate zone): ${inputs.climateZone.temperature}°F

    **Your Analysis Task:**

    1.  **Calculate Peak Hour Demand:** Based on all the provided data, estimate the peak one-hour hot water demand in gallons. This is the most critical calculation. A typical shower uses 20-25 gallons. A dishwasher uses 6. A washing machine uses 7. A soaking tub can use 40-80. Multi-head showers or body sprayers can double or triple a normal shower's usage. A '${inputs.usagePattern}' usage pattern further increases this demand.
    
    2.  **Determine Required First Hour Rating (FHR):** The FHR of the water heater must meet or slightly exceed the calculated Peak Hour Demand.
    
    3.  **Recommend Tank Size:** Based on the required FHR and the fuel type, recommend a standard tank size (e.g., 40, 50, 66, 75, 80 gallons).
        - **IMPORTANT:** For the same FHR, a **gas** heater can often have a smaller tank than an **electric** heater because gas heats water much faster (higher recovery rate). Factor this into your recommendation. For example, a 50-gallon gas heater might have a similar FHR to a 75-gallon electric heater.
        - Cold groundwater temperatures (${inputs.climateZone.temperature}°F) mean the heater has to work harder, which reduces its effective output. You may need to upsize the tank slightly in colder climates to compensate.

    4.  **Provide Explanation:** Write a clear, user-friendly explanation. Format the explanation as follows:
        - Start with a single, confident introductory sentence.
        - Follow with 3-4 bullet points (using a "-" prefix for each). Each bullet point should be a short, easy-to-read sentence explaining a key reason for the choice (e.g., handling peak shower usage, accounting for the soaking tub, etc.).
        - Conclude with a final summary sentence about why this is the right choice.
    
    5.  **Analyze Factors:** Briefly categorize the impact of their household size and water usage. Also, provide a sentence about how their climate and fuel type influenced the choice.
  `;
  
  const responseSchema = {
    type: Type.OBJECT,
    properties: {
      peakHourDemand: { type: Type.NUMBER, description: "Calculated peak demand in gallons." },
      recommendedFHR: { type: Type.NUMBER, description: "Recommended First Hour Rating, at or above peak demand." },
      recommendedTankSize: { type: Type.NUMBER, description: "Recommended standard tank size in gallons (e.g., 40, 50, 66, 75)." },
      explanation: { type: Type.STRING, description: "A concise, user-friendly explanation for the recommendation, formatted with bullet points. Explain FHR." },
      factors: {
        type: Type.OBJECT,
        properties: {
          householdSize: { type: Type.STRING, enum: ['Low', 'Medium', 'High', 'Very High'], description: "Impact rating of household size." },
          waterUsage: { type: Type.STRING, enum: ['Low', 'Medium', 'High', 'Very High'], description: "Impact rating of appliances and fixtures." },
          climateImpact: { type: Type.STRING, description: "A brief sentence about how their cold climate and fuel type impacts the recommendation." }
        },
        required: ["householdSize", "waterUsage", "climateImpact"]
      }
    },
    required: ["peakHourDemand", "recommendedFHR", "recommendedTankSize", "explanation", "factors"]
  };
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
      },
    });

    const jsonText = response.text.trim();
    const data = JSON.parse(jsonText);
    
    return data as RecommendationData;

  } catch (error) {
    console.error("Error fetching recommendation from Gemini API:", error);
    throw new Error("Failed to get recommendation from AI service.");
  }
}