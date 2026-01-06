import numpy as np 
import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sns 
from wordcloud import WordCloud
import re
from nltk.corpus import stopwords
from collections import Counter
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score, f1_score
from sklearn.metrics import classification_report, confusion_matrix
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.pipeline import Pipeline
from sklearn.naive_bayes import MultinomialNB
import spacy
from spacy.lang.en.stop_words import STOP_WORDS
import string
import torch
from transformers import AutoTokenizer
from warnings import simplefilter
simplefilter("ignore")

# Detect device
device = torch.device('cuda' if torch.cuda.is_available() else 'cpu')

# Load dataset
data = pd.read_csv(r'C:\Users\kumar\OneDrive\Desktop\FakeNewsDetector (1)\WELFake_Dataset.csv')
data.drop('Unnamed: 0', axis=1, inplace=True)
data.rename(columns={'label': 'labels'}, inplace=True)

# Drop nulls and duplicates
data.dropna(axis=0, inplace=True)
data.drop_duplicates(inplace=True)

# Shuffle the data
data = data.sample(frac=1, random_state=42) 

# Map labels for visualization
news_map = {1: 'real', 0: 'fake'}
data['label_names'] = data['labels'].map(news_map)

# Visualization (optional plots)
# (Can comment out below if running on CLI)
sns.histplot(data=data.label_names)
plt.title('Distribution of the Target Classes')
plt.xlabel('Target Classes')
plt.ylabel('Count')
plt.tight_layout()
plt.show()

# Token counts
title_tokens = data['title'].apply(lambda x: len(x.split()) * 1.5)
text_tokens  = data['text'].apply(lambda x: len(x.split()) * 1.5)

# Histogram plots (optional)
fig, (ax1, ax2) = plt.subplots(ncols=2, figsize=(12, 6))
sns.histplot(title_tokens, ax=ax1, bins=20)
ax1.set_title("Title Tokens")
ax1.set_xlim(0, 40)

sns.histplot(text_tokens, ax=ax2, bins=200)
ax2.set_title("Text Tokens")
ax2.set_xlim(0, 3000)
plt.tight_layout()
plt.show()

# Wordclouds
text_fake = ' '.join(data.loc[data.labels == 0]['title'])
text_real = ' '.join(data.loc[data.labels == 1]['title'])

wordcloud_fake = WordCloud().generate(text_fake)
wordcloud_real = WordCloud().generate(text_real)

fig, (ax1, ax2) = plt.subplots(ncols=2, figsize=(12, 6))
ax1.imshow(wordcloud_fake)
ax1.axis("off")
ax1.set_title("Fake News Titles")
ax2.imshow(wordcloud_real)
ax2.axis("off")
ax2.set_title("Real News Titles")
plt.tight_layout()
plt.show()

# Text preprocessing
nlp = spacy.load("en_core_web_sm")

def clean_text(text):
    text = text.lower()
    text = text.replace('\n', ' ')
    text = re.sub(r'\d+', ' ', text)
    text = text.translate(str.maketrans(' ', ' ', string.punctuation))
    text = re.sub(r'\s+', ' ', text, flags=re.I)
    return text

data2 = data.copy()
data2['title'] = data2['title'].apply(clean_text)
data2.drop(columns=['text', 'title_length'], axis=1, inplace=True, errors='ignore')
data2.rename(columns={'title': 'text'}, inplace=True)

# Train-test split
X = data2['text']
y = data2['labels']
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=42)

train_df = pd.DataFrame({'text': X_train, 'label': y_train})
test_df = pd.DataFrame({'text': X_test, 'label': y_test})

train_df.to_csv("train.csv", index=False)
test_df.to_csv("test.csv", index=False)
print("✅ Train and test sets saved to 'train.csv' and 'test.csv'")

# Naive Bayes model pipeline
model_NB = Pipeline([
    ("tfidf", TfidfVectorizer()),
    ("clf", MultinomialNB())
])

model_NB.fit(X_train, y_train)
test_score = model_NB.score(X_test, y_test)
print(f"✅ Naive Bayes test accuracy: {test_score:.4f}")

# Save model
import joblib
joblib.dump(model_NB, 'newtrainnb.pkl')
print("✅ Naive Bayes pipeline saved as 'newtrainnb.pkl'")
