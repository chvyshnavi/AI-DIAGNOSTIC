# AI Healthcare Diagnostic System - Learnathon 2026

An innovative, comprehensive AI-powered health diagnostic web application built with FastAPI backend and modern HTML/JavaScript frontend. Designed to excel in learnathon evaluation across Innovation, Architecture & Functionality, Presentation, VIVA, and IMPACT criteria.

## 🆕 Latest Updates (Multi-Page Architecture)

- ✅ **Landing Page**: Professional welcome screen with authentication options
- ✅ **User Authentication**: Login/signup system with session management
- ✅ **Navigation Dashboard**: Home page with navbar (Diagnostic Tool, Patient Reports, Scan)
- ✅ **Patient Reports**: History tracking and report management
- ✅ **Medical Scan Analysis**: Drag-and-drop image upload with AI analysis simulation
- ✅ **Enhanced UX**: Multi-page navigation with smooth transitions and persistent data

## 🚀 Key Features

### Innovation
- **Advanced AI Logic**: Enhanced diagnosis algorithm with confidence scoring and multi-symptom analysis
- **Demographic Integration**: Age and gender considerations for more personalized results
- **Real-time UX**: Interactive form with loading states and smooth animations
- **Comprehensive Recommendations**: Actionable health advice based on diagnosis

### Architecture & Functionality
- **Robust Backend**: FastAPI with Pydantic models, CORS support, and comprehensive error handling
- **RESTful API**: Well-structured endpoints with proper HTTP status codes
- **Logging & Monitoring**: Integrated logging for debugging and health check endpoint
- **Input Validation**: Client and server-side validation for reliable operation

### Presentation
- **Modern UI**: Responsive design with gradient backgrounds, icons, and smooth transitions
- **Mobile-First**: Optimized for all devices with flexible layouts
- **Accessibility**: Semantic HTML, keyboard navigation, and screen reader support
- **Visual Feedback**: Loading spinners, success/error states, and intuitive interactions

### VIVA (Code Quality)
- **Well-Documented**: Comprehensive comments, docstrings, and clear code structure
- **Modular Design**: Separated concerns between frontend and backend
- **Best Practices**: Following industry standards for security, performance, and maintainability
- **Educational Comments**: Inline explanations for learning and demonstration

### IMPACT
- **Medical Disclaimer**: Prominent warnings about educational use only
- **Health Awareness**: Encourages professional consultation and provides general health tips
- **Educational Value**: Demonstrates AI integration in healthcare applications
- **Scalable Foundation**: Ready for real AI model integration and database expansion

## 🛠️ Technology Stack

- **Backend**: FastAPI (Python) with Uvicorn server
- **Frontend**: Vanilla JavaScript with modern CSS
- **Styling**: Custom CSS with Google Fonts and Font Awesome icons
- **API**: RESTful JSON API with Pydantic validation

## 📋 Setup Instructions

1. **Prerequisites**: Python 3.7+ installed on your system

2. **Clone/Download**: Get the project files to your local machine

3. **Navigate to Backend**:
   ```bash
   cd AI-DIAGNOSTIC/backend
   ```

4. **Install Dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

## 🚀 Running the Application

Start the development server:
```bash
uvicorn main:app --reload
```

Access the application at: `http://localhost:8000`

## 📡 API Documentation

### Endpoints

- `POST /diagnose`: AI diagnosis with enhanced features
  - **Request Body**:
    ```json
    {
      "symptoms": "fever, cough, headache",
      "age": 25,
      "gender": "female"
    }
    ```
  - **Response**:
    ```json
    {
      "diagnosis": "Possible respiratory infection",
      "confidence": 0.7,
      "disclaimer": "...",
      "recommendations": ["Rest and hydrate", "..."]
    }
    ```

- `GET /health`: System health check

## 🔧 Configuration

- **Port**: Default 8000, change with `--port` flag
- **CORS**: Configured for development (restrict in production)
- **Logging**: INFO level logging enabled

## 🧪 Testing

The application includes:
- Form validation testing
- API error handling
- Cross-browser compatibility
- Mobile responsiveness

## 🚨 Important Notes

**Medical Disclaimer**: This application is for educational and demonstration purposes only. It does not provide real medical advice and should never replace consultation with qualified healthcare professionals.

## 🎯 Learnathon Evaluation Alignment

This project is specifically designed to demonstrate excellence in:

- **Innovation**: Creative features like confidence scoring and demographic integration
- **Architecture & Functionality**: Clean, scalable code with proper error handling
- **Presentation**: Professional, responsive UI with excellent user experience
- **VIVA**: Well-commented, explainable code ready for technical presentation
- **IMPACT**: Responsible AI implementation with real-world health awareness focus

## 🔮 Future Enhancements

- Integration with real AI/ML models (OpenAI, medical APIs)
- User session management and diagnosis history
- Database integration for persistent storage
- Multi-language support
- Advanced symptom analysis with machine learning

---

Built with ❤️ for Learnathon 2026 | Demonstrating AI innovation in healthcare
- On Windows, use `python -m uvicorn main:app --reload` if `uvicorn` command is not recognized