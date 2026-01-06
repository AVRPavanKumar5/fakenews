from flask import Flask, request, jsonify
from flask_cors import CORS
from transformers import AutoTokenizer, AutoModelForSequenceClassification
from bs4 import BeautifulSoup
import bleach
import requests
import torch
import joblib
import torch.nn.functional as F
import re
import hashlib
from cachetools import TTLCache
import nltk
from nltk.corpus import stopwords
from nltk.tokenize import word_tokenize
import numpy as np

# Download required NLTK data
nltk.download('punkt')
nltk.download('stopwords')

app = Flask(__name__)
CORS(app)

# Initialize cache (TTL of 1 hour)
cache = TTLCache(maxsize=1000, ttl=3600)

# Paths to your models
ROBERTA_MODEL_PATH = "saved_model1/fine_tuned"
NB_MODEL_PATH = "newtrainnb.pkl"

# Device setup
device = torch.device("cuda" if torch.cuda.is_available() else "cpu")

# Load RoBERTa model
tokenizer = AutoTokenizer.from_pretrained(ROBERTA_MODEL_PATH)
roberta_model = AutoModelForSequenceClassification.from_pretrained(ROBERTA_MODEL_PATH)
roberta_model.to(device)
roberta_model.eval()

# Load Naive Bayes model
nb_model = joblib.load(NB_MODEL_PATH)
fake_class_index_nb = 1
if hasattr(nb_model, 'classes_'):
    try:
        fake_class_index_nb = list(nb_model.classes_).index('Fake')
    except ValueError:
        pass

def preprocess_text(text):
    """Preprocess text for better prediction accuracy"""
    if not isinstance(text, str):
        text = str(text)
    
    # Convert to lowercase
    text = text.lower()
    
    # Remove special characters and extra whitespace, but keep numbers
    text = re.sub(r'[^\w\s\d]', ' ', text)
    text = re.sub(r'\s+', ' ', text).strip()
    
    # Remove stopwords, but keep short words and numbers
    stop_words = set(stopwords.words('english'))
    words = word_tokenize(text)
    text = ' '.join(word for word in words if word not in stop_words)
    
    return text

def generate_content_hash(text):
    """Generate a unique hash for the content"""
    return hashlib.md5(text.encode('utf-8')).hexdigest()

def extract_text_from_url(url):
    try:
        # Check cache first
        url_hash = generate_content_hash(url)
        if url_hash in cache:
            return cache[url_hash]
        
        headers = {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
        }
        response = requests.get(url, timeout=10, headers=headers)
        response.raise_for_status()
        
        soup = BeautifulSoup(response.text, "html.parser")
        
        # Remove scripts, styles, and boilerplate elements
        for element in soup(["script", "style", "nav", "footer", "header", "aside", "form", "iframe"]):
            element.decompose()
            
        # Try specific selectors for known websites
        article = None
        if 'indiatoday.in' in url:
            # India Today specific selectors
            article = (soup.find('div', class_=re.compile('Story_description__fzTgg|description|content|body|text|detail', re.I)) or
                       soup.find('article') or
                       soup.find('section', class_=re.compile('story|content', re.I)))
        elif 'hindustantimes.com' in url:
            # Hindustan Times specific selectors
            article = (soup.find('div', class_=re.compile('storyDetail|story-details|content|body|text', re.I)) or
                       soup.find('article') or
                       soup.find('div', class_=re.compile('detail|story', re.I)))
        
        # General fallback selectors
        if not article:
            article = (soup.find('article') or 
                       soup.find('div', class_=re.compile('article|story|content|post|main|description|body|text|detail', re.I)))

        if article:
            # Extract text from the article
            text = article.get_text(separator=" ", strip=True)
        else:
            # Fallback to broader content extraction
            content = soup.find('div', class_=re.compile('content|main|body', re.I))
            text = content.get_text(separator=" ", strip=True) if content else soup.get_text(separator=" ", strip=True)
        
        # Log the raw extracted text for debugging
        print(f"📜 Raw extracted text: {text[:500]}... (total length: {len(text)} chars)")

        cleaned_text = bleach.clean(text, tags=[], strip=True)
        if not cleaned_text:
            raise ValueError("No text extracted after cleaning")
        
        # Preprocess and cache the text
        processed_text = preprocess_text(cleaned_text)
        if not processed_text:
            raise ValueError("No text extracted after preprocessing")
        
        word_count = len(processed_text.split())
        print(f"📝 Processed text word count: {word_count}")
        if word_count < 10:  # Lowered threshold for debugging
            raise ValueError(f"Extracted text is too short after preprocessing ({word_count} words)")
        
        cache[url_hash] = processed_text
        return processed_text
    except requests.exceptions.RequestException as e:
        print(f"❌ URL request error: {e}")
        return None
    except Exception as e:
        print(f"❌ URL processing error: {e}")
        return None

def predict_with_roberta(text):
    inputs = tokenizer(text, return_tensors="pt", truncation=True, max_length=512, padding=True).to(device)
    with torch.no_grad():
        outputs = roberta_model(**inputs)
        logits = outputs.logits
        probs = F.softmax(logits, dim=1)
        return probs[0, 0].item()  # Probability of Fake

def predict_with_nb(text):
    if not isinstance(text, str):
        text = str(text)
    probs = nb_model.predict_proba([text])[0]
    return probs[fake_class_index_nb]

def calibrate_confidence(prob):
    """Simple confidence calibration using logistic scaling"""
    return 1 / (1 + np.exp(-(10 * (prob - 0.5))))

@app.route("/api/predict", methods=["POST"])
def predict():
    print("🔥 /api/predict HIT")
    try:
        data = request.get_json()
        print("📨 Received data:", data)

        input_type = data.get("input_type", "")
        raw_input = data.get("input_text", "")

        if not raw_input:
            return jsonify({"error": "Missing input_text"}), 400

        # Process input based on type
        if input_type == "url":
            text = extract_text_from_url(raw_input)
        else:
            text = preprocess_text(raw_input.strip())
            
        if not text:
            return jsonify({"error": "Failed to extract valid text from URL. The URL might be inaccessible, require JavaScript rendering, or contain insufficient content."}), 400

        # Generate unique content identifier
        content_hash = generate_content_hash(text)
        
        # Check if this content was processed before
        if content_hash in cache and 'prediction' in cache[content_hash]:
            return jsonify(cache[content_hash]['prediction'])

        # Get predictions
        fake_prob_nb = predict_with_nb(text)
        fake_prob_roberta = predict_with_roberta(text)

        print(f"🤖 RoBERTa fake prob: {fake_prob_roberta}")
        print(f"📊 NB fake prob: {fake_prob_nb}")

        # Cap RoBERTa probability to reduce overconfidence
        if fake_prob_roberta > 0.95:
            fake_prob_roberta = 0.95
        elif fake_prob_roberta < 0.05:
            fake_prob_roberta = 0.05

        # Detect model disagreement
        disagreement = abs(fake_prob_roberta - fake_prob_nb) > 0.5
        message = "Weighted fusion of RoBERTa and Naive Bayes models with dynamic weighting."
        if disagreement:
            message += " Warning: Models show significant disagreement, indicating uncertainty."

        # Dynamic weighting based on text length and disagreement
        text_length = len(text.split())
        if text_length < 100:
            roberta_weight = 0.8
            nb_weight = 0.2
        else:
            # Reduce RoBERTa weight if significant disagreement
            roberta_weight = 0.4 if disagreement else 0.6
            nb_weight = 0.6 if disagreement else 0.4

        combined_fake_prob = roberta_weight * fake_prob_roberta + nb_weight * fake_prob_nb
        # Calibrate combined probability
        combined_fake_prob = calibrate_confidence(combined_fake_prob)

        # Enhanced confidence scaling
        if combined_fake_prob >= 0.5:
            confidence = 60 + (combined_fake_prob - 0.5) * (30 / 0.5)  # 60-90% for Fake
        else:
            confidence = 50 + combined_fake_prob * (9 / 0.5)  # 50-59% for Real

        label = "Fake" if combined_fake_prob >= 0.5 else "Real"
        confidence = min(max(confidence, 50), 90)  # Clamp between 50 and 90
        confidence = float(f"{confidence:.2f}")  # Ensure 2 decimal places

        response = {
            "label": label,
            "confidence": confidence,
            "text_length": text_length,
            "message": message,
            "roberta_prob": float(f"{fake_prob_roberta:.4f}"),
            "nb_prob": float(f"{fake_prob_nb:.4f}"),
            "disagreement": bool(disagreement)  # Convert to Python bool for JSON serialization
        }
        
        # Cache the prediction
        cache[content_hash] = {'prediction': response, 'text': text}
        
        print(f"📤 Sending response: {response}")
        return jsonify(response)

    except Exception as e:
        print(f"💥 Fatal error: {str(e)}")
        return jsonify({"error": str(e)}), 500

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)