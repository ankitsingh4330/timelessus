export default async function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    const { theme } = req.body;
    
    if (!theme) {
        return res.status(400).json({ error: 'Theme is required' });
    }

    const prompt = `Write a short, whimsical, and heartwarming romantic story about a couple named Kushal and Manya based on the theme: ${theme}. Keep it under 150 words. Focus on the beauty of their love and how deeply they care about each other despite the distance.`;

    try {
        const apiKey = process.env.GEMINI_API_KEY;
        if (!apiKey) {
            return res.status(500).json({ error: 'Server misconfiguration: missing API key' });
        }

        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                contents: [{ parts: [{ text: prompt }] }],
                generationConfig: {
                    temperature: 0.7,
                }
            })
        });

        if (!response.ok) {
            throw new Error(`API returned ${response.status}`);
        }

        const data = await response.json();
        
        if (data.candidates && data.candidates[0].content.parts[0].text) {
            return res.status(200).json({ story: data.candidates[0].content.parts[0].text });
        } else {
            throw new Error("Invalid response format from Gemini");
        }

    } catch (error) {
        console.error('Error generating story:', error);
        return res.status(500).json({ error: 'Failed to generate story' });
    }
}
