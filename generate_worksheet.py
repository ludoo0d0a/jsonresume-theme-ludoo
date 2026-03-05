from docx import Document
from docx.shared import Cm

def create_documents():
    # --- DATA ---
    title = "Worksheet: The Language of Advertising (B1/B2)"
    subtitle = "Target: BUT 1 TC - Duration: 1 hour (including correction)"

    sections = [
        {
            "title": "Part 1: Key Vocabulary Matching",
            "instructions": "Match the advertising terms on the left with their definitions on the right.",
            "type": "matching",
            "items": [
                ("1. Brand Awareness", "A. A short and striking or memorable phrase used in advertising."),
                ("2. Target Audience", "B. The extent to which consumers are familiar with the qualities or image of a particular brand."),
                ("3. Slogan", "C. A celebrity's public support of a product."),
                ("4. Endorsement", "D. A specific group of consumers at which a product or service is aimed."),
                ("5. USP (Unique Selling Point)", "E. The factor or consideration presented by a seller as the reason that one product or service is different from and better than that of the competition."),
                ("6. Niche Market", "F. A small, specialized section of the population that a product or service is aimed at.")
            ],
            "answers": "1-B, 2-D, 3-A, 4-C, 5-E, 6-F"
        },
        {
            "title": "Part 2: Persuasive Adjectives",
            "instructions": "Choose the most appropriate persuasive adjective from the list to complete the sentences.\n(Catchy, Cutting-edge, Eco-friendly, Cost-effective, High-end, Trustworthy)",
            "type": "gap_fill",
            "items": [
                "1. This ___________ smartphone features the latest AI technology available on the market.",
                "2. Our new cleaning product is ___________, made from 100% natural ingredients.",
                "3. We need a ___________ jingle that people won't be able to stop humming.",
                "4. Luxury cars are marketed as ___________ products for a wealthy clientele.",
                "5. This advertising campaign is very ___________; we reached 1 million people with a small budget.",
                "6. Consumers prefer buying from a ___________ brand with a long history of reliability."
            ],
            "answers": [
                "1. Cutting-edge",
                "2. Eco-friendly",
                "3. Catchy",
                "4. High-end",
                "5. Cost-effective",
                "6. Trustworthy"
            ]
        },
        {
            "title": "Part 3: Describing an Advertisement",
            "instructions": "Read the description of the advertisement below and answer the questions.",
            "text": "The ad shows a close-up of a rugged hiker standing on a mountain peak at sunrise. He is wearing a bright orange waterproof jacket. In the bottom right corner, the brand logo—a stylized mountain—is visible next to the slogan: 'Conquer Your Limits'. The background is slightly blurred to make the product stand out. The colors are vibrant and inspiring.",
            "items": [
                "1. What is the 'focal point' of this advertisement?",
                "2. Who is the likely target audience for this product?",
                "3. Describe the 'layout' and 'visual impact' mentioned in the text.",
                "4. What values does the slogan 'Conquer Your Limits' try to evoke?"
            ],
            "answers": [
                "1. The hiker in the orange jacket (the product).",
                "2. Outdoor enthusiasts, hikers, or people who enjoy adventure and high-quality gear.",
                "3. Layout: Close-up on the subject, blurred background, logo and slogan in the corner. Visual impact: Vibrant colors, inspiring sunrise setting.",
                "4. Achievement, resilience, strength, and personal growth."
            ]
        },
        {
            "title": "Part 4: Creative Task (Short Writing)",
            "instructions": "Briefly describe how you would promote a new 'Zero-Waste Energy Drink' to university students. Mention the target audience, the tone of voice, and a possible slogan.",
            "type": "open",
            "answers": "Open-ended. Encourage students to use vocabulary like 'eco-conscious', 'on-the-go', 'revitalizing', etc."
        }
    ]

    def setup_doc(doc):
        # Set margins to 1cm
        sections = doc.sections
        for section in sections:
            section.top_margin = Cm(1)
            section.bottom_margin = Cm(1)
            section.left_margin = Cm(1)
            section.right_margin = Cm(1)

    # --- CREATE WORKSHEET ---
    doc = Document()
    setup_doc(doc)
    doc.add_heading(title, 0)
    doc.add_paragraph(subtitle)

    for sec in sections:
        doc.add_heading(sec['title'], level=1)
        doc.add_paragraph(sec['instructions'])

        if 'text' in sec:
            p = doc.add_paragraph()
            p.add_run(sec['text']).italic = True

        if 'items' in sec:
            for item in sec['items']:
                if isinstance(item, tuple):
                    doc.add_paragraph(f"{item[0]} \t {item[1]}", style='List Bullet')
                else:
                    doc.add_paragraph(item, style='List Bullet')
        elif sec['type'] == 'open':
            doc.add_paragraph("\n" + "_"*50 + "\n" + "_"*50)

    doc.save('Advertising_Worksheet.docx')

    # --- CREATE CORRECTION ---
    doc_corr = Document()
    setup_doc(doc_corr)
    doc_corr.add_heading(f"CORRECTION: {title}", 0)

    for sec in sections:
        doc_corr.add_heading(sec['title'], level=1)
        if isinstance(sec['answers'], list):
            for ans in sec['answers']:
                doc_corr.add_paragraph(ans, style='List Bullet')
        else:
            doc_corr.add_paragraph(str(sec['answers']))

    doc_corr.save('Advertising_Correction.docx')

if __name__ == "__main__":
    create_documents()
    print("Documents generated successfully.")
