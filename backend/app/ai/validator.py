import openai
from app.core.config import settings

class IdeaValidator:
    def __init__(self):
        openai.api_key = settings.OPENAI_API_KEY

    async def validate(self, idea_description: str):
        if not settings.OPENAI_API_KEY:
            # Mock response if no API key
            return {
                "summary": "This is a mock validation of your idea: " + idea_description[:50] + "...",
                "market_analysis": "The market shows strong growth in this sector.",
                "competitors": ["Competitor A", "Competitor B"],
                "risks": ["High initial capital", "Regulatory hurdles"],
                "recommendations": ["Start with a MVP", "Focus on niche market"]
            }

        prompt = f"""
        Analyze the following startup idea: {idea_description}
        Provide a detailed validation report including:
        1. Executive Summary
        2. Market Analysis
        3. Competitor Overview
        4. Potential Risks
        5. Strategic Recommendations
        """
        
        # This would be a real call to OpenAI
        # response = await openai.ChatCompletion.acreate(...)
        # return response.choices[0].message.content
        
        return {"report": "AI Validation Report would appear here."}

idea_validator = IdeaValidator()
