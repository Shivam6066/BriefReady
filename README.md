# BriefReady – AI-Powered Project Brief Assistant

## About the Project

BriefReady is an AI-powered tool designed to help users understand client project requests and turn vague ideas into structured project briefs.

It analyses the client's requirements, identifies unclear information and highlights important decisions that need to be discussed before starting a project.

## Features

- **Confirmed Requirements:** Identifies clearly stated project requirements.
- **Unclear Requirements:** Highlights vague or confusing statements.
- **Missing Decisions:** Identifies important decisions that have not yet been made.
- **Deliverables Checklist:** Creates a checklist of expected project deliverables.
- **Client Questions:** Generates relevant questions to clarify project requirements.
- **Editable Brief:** Allows users to edit the generated content.
- **Copy Brief:** Copies the complete project brief.
- **PDF Download:** Downloads the generated brief as a PDF.
- **Error Handling:** Displays appropriate messages when the AI service is temporarily unavailable.

## Technology Stack

- Python
- Flask
- Google Gemini API
- HTML
- CSS
- JavaScript
- jsPDF

## How to Run Locally

1. Clone this repository.
2. Install the required Python packages:

   `pip install -r requirements.txt`

3. Create a `.env` file in the project directory.
4. Add your Gemini API key:

   `GEMINI_API_KEY=your_api_key_here`

5. Run the application:

   `python app.py`

6. Open your browser and visit:

   `http://127.0.0.1:5000`

## Project Objective

The objective of BriefReady is to reduce misunderstandings between clients and developers by making project requirements clearer, more organised and easier to communicate.

## Future Improvements

BriefReady aims to introduce intelligent project recommendations, visual project inspiration and interactive client requirement refinement in future versions.