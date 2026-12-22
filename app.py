import os
import json
import time
from flask import Flask, render_template, request, jsonify
from dotenv import load_dotenv
from google import genai

load_dotenv()

app = Flask(__name__)

api_key = os.getenv("GEMINI_API_KEY")

if not api_key:
    raise ValueError("Gemini API key not found in .env file")

client = genai.Client(api_key=api_key)


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/generate", methods=["POST"])
def generate():

    try:
        data = request.get_json()
        user_request = data.get("request", "").strip()

        if len(user_request) < 15:
            return jsonify({
                "error": "Please provide a more detailed project request."
            }), 400

        if len(user_request) > 10000:
            return jsonify({
                "error": "Project request is too long. Please shorten it."
            }), 400

        prompt = f"""
You are BriefReady, an intelligent project brief analysis assistant.

Analyse the client's project request and classify information into:

1. confirmed_requirements
2. unclear_requirements
3. missing_decisions
4. deliverables_checklist
5. client_questions

Rules:
- Only classify explicitly stated information as confirmed.
- Never invent requirements.
- Identify vague requirements.
- Identify important missing decisions.
- Make deliverables relevant to the project.
- Generate practical questions for the client.
- Avoid repetition.
- Keep answers clear and concise.

Return ONLY valid JSON in this exact structure:

{{
    "confirmed_requirements": [],
    "unclear_requirements": [],
    "missing_decisions": [],
    "deliverables_checklist": [],
    "client_questions": []
}}

Each item must be a clear string.

CLIENT REQUEST:

{user_request}
"""
        
        start_time = time.time()
        print("Gemini request started")
        response = client.models.generate_content(
            model="gemini-3.5-flash-lite",
            contents=prompt,
            config={
                "response_mime_type": "application/json",
                "temperature": 0.2,
                "max_output_tokens": 1200
            }
        )
        print("Gemini response received in:",
      round(time.time() - start_time, 2), "seconds")

        result = json.loads(response.text)

        sections = [
            "confirmed_requirements",
            "unclear_requirements",
            "missing_decisions",
            "deliverables_checklist",
            "client_questions"
        ]

        for section in sections:
            if not isinstance(result.get(section), list):
                raise ValueError("Invalid AI response structure")

            if not all(isinstance(item, str) for item in result[section]):
                raise ValueError("Invalid item in AI response")

        result["original_request"] = user_request

        return jsonify({
    "error": "AI_SERVICE_BUSY",
    "message": "Our AI service is temporarily unavailable due to high demand. Please try again in a few moments."
}), 503

    except Exception as e:

        print("Error:", str(e))

        return jsonify({
            "error": "Unable to generate the brief right now. Please try again."
        }), 500


if __name__ == "__main__":
    app.run(debug=True)
