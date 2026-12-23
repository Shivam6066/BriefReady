# BriefReady – AI Project Brief Generator

**Turn vague client ideas into clear, structured project briefs.**

BriefReady is an AI-powered project brief generator that helps developers and freelancers understand client requirements before starting a project.

It analyses a client's project description and organises the information into clear sections, helping reduce confusion and making project planning easier.

## 🚀 Live Demo

[Try BriefReady](https://briefready-d4ng.onrender.com/)

## 💡 Problem Statement

Clients often describe their project ideas in vague or incomplete ways. Important details, features, and expectations may be missing, leading to misunderstandings between clients and developers.

Understanding these requirements before starting development can be challenging.

## 💻 Our Solution

BriefReady uses Google's Gemini AI to analyse client requests and convert them into structured project briefs.

It identifies what is already known, highlights unclear information, and suggests questions that developers can ask clients before beginning a project.

## ✨ Key Features

- **Confirmed Requirements:** Identifies the requirements clearly mentioned by the client.
- **Unclear Requirements:** Highlights vague or confusing project details.
- **Missing Decisions:** Identifies important decisions that still need to be made.
- **Deliverables Checklist:** Creates a checklist of expected project deliverables.
- **Client Questions:** Generates useful questions to clarify project requirements.
- **Editable Results:** Allows users to edit generated brief content.
- **Copy Brief:** Copy the entire generated project brief.
- **Download PDF:** Download the project brief as a PDF.
- **Regenerate Brief:** Generate a fresh analysis using the same project description.

## 🛠️ Technologies Used

| Technology | Purpose |

| Python | Backend programming |
| Flask | Web application framework |
| HTML | Website structure |
| CSS | Website styling |
| JavaScript | Frontend interactions |
| Google Gemini API | AI-powered requirement analysis |
| jsPDF | PDF generation |
| Gunicorn | Production server |
| Render | Application deployment |
| GitHub | Version control and source code hosting |

## ⚙️ Run Locally

Follow these steps to run BriefReady on your computer.

### 1. Clone the repository

bash
git clone https://github.com/Shivam6066/BriefReady.git


### 2. Open the project folder

bash
cd BriefReady


### 3. Create a virtual environment

bash
python -m venv venv


Activate it:

**Windows:**
bash
venv\Scripts\activate


### 4. Install dependencies

bash
pip install -r requirements.txt


### 5. Configure your Gemini API key

Create a `.env` file in the project root directory.

Add:

env
GEMINI_API_KEY=gemini_api_key


Replace the placeholder with your own API key.

**Important:** Never upload your actual API key or `.env` file to GitHub.

### 6. Start the application

bash
python app.py


Open your browser and visit:

text
http://127.0.0.1:5000/


## 🔮 Future Improvements

We plan to introduce additional features to make BriefReady more useful:

- **AI-Powered Project Recommendations:- Suggest relevant features, technologies, and ideas based on the client's project.
- **Visual Project Inspiration:- Display example designs and visual references based on the project category.
- **Interactive Requirement Refinement:- Ask follow-up questions to help clients clarify incomplete project requirements.

## 👨‍💻 Developer

**Shivam Bhosale**

Individual Developer | Student | Hackathon Participant

## 📌 Project Links

- **Live Application:** https://briefready-d4ng.onrender.com/
- **GitHub Repository:** https://github.com/Shivam6066/BriefReady

---

*BriefReady – Making project requirements clearer, one brief at a time.*