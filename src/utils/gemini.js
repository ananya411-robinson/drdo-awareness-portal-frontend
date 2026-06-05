/**
 * Utility helper to make requests to the Gemini API.
 */
export const callGemini = async (prompt, systemInstruction = "") => {
  const apiKey = ""; // Provided by execution environment
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`;

  const payload = {
    contents: [{ parts: [{ text: prompt }] }],
  };
  
  if (systemInstruction) {
    payload.systemInstruction = { parts: [{ text: systemInstruction }] };
  }

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await response.json();
    return data.candidates?.[0]?.content?.parts?.[0]?.text || "Communication secured. I am unable to process that request at this time.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Connection error. Please try checking your network.";
  }
};
