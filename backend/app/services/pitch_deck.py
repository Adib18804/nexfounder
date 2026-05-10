from pptx import Presentation
from pptx.util import Inches, Pt
from io import BytesIO

class PitchDeckGenerator:
    def generate(self, data: dict):
        prs = Presentation()
        
        # Title Slide
        title_slide_layout = prs.slide_layouts[0]
        slide = prs.slides.add_slide(title_slide_layout)
        title = slide.shapes.title
        subtitle = slide.placeholders[1]
        title.text = data.get("company_name", "Startup Name")
        subtitle.text = data.get("tagline", "The Future of Innovation")

        # Problem Slide
        self._add_text_slide(prs, "The Problem", data.get("problem", "Describe the problem here."))
        
        # Solution Slide
        self._add_text_slide(prs, "The Solution", data.get("solution", "Describe your solution here."))
        
        # Market Slide
        self._add_text_slide(prs, "Market Opportunity", data.get("market", "Describe the market opportunity."))
        
        # Business Model
        self._add_text_slide(prs, "Business Model", data.get("business_model", "How you make money."))
        
        # Team
        self._add_text_slide(prs, "The Team", data.get("team", "Your amazing team."))

        # Funding Ask
        self._add_text_slide(prs, "The Ask", f"Seeking {data.get('funding_ask', 'N/A')} for {data.get('equity', 'N/A')}% equity.")

        output = BytesIO()
        prs.save(output)
        output.seek(0)
        return output

    def _add_text_slide(self, prs, title_text, body_text):
        slide_layout = prs.slide_layouts[1]
        slide = prs.slides.add_slide(slide_layout)
        title = slide.shapes.title
        title.text = title_text
        content = slide.placeholders[1]
        content.text = body_text

pitch_deck_generator = PitchDeckGenerator()
