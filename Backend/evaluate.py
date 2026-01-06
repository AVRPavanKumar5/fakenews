import pandas as pd
import torch
from transformers import AutoTokenizer, AutoModelForSequenceClassification
from sklearn.metrics import classification_report
import matplotlib.pyplot as plt
import os

def load_model(model_path='saved_model1/fine_tuned'):
    tokenizer = AutoTokenizer.from_pretrained(model_path)
    model = AutoModelForSequenceClassification.from_pretrained(model_path)
    device = torch.device('cuda' if torch.cuda.is_available() else 'cpu')
    model.to(device)
    model.eval()
    return tokenizer, model, device

def predict(text, tokenizer, model, device, max_len=256):
    encoding = tokenizer.encode_plus(
        text,
        add_special_tokens=True,
        max_length=max_len,
        padding='max_length',
        truncation=True,
        return_attention_mask=True,
        return_tensors='pt'
    )
    input_ids = encoding['input_ids'].to(device)
    attention_mask = encoding['attention_mask'].to(device)
    with torch.no_grad():
        outputs = model(input_ids, attention_mask=attention_mask)
        logits = outputs.logits
        probs = torch.softmax(logits, dim=1)
        prediction = torch.argmax(probs, dim=1).item()
        confidence = probs[0][prediction].item()
    return prediction, confidence

def evaluate(test_path='test.csv', train_path='train.csv'):
    tokenizer, model, device = load_model()

    test_df = pd.read_csv(test_path).dropna(subset=['text', 'label'])
    train_df = pd.read_csv(train_path).dropna(subset=['text'])

    # Overlap check
    train_texts = set(train_df['text'].astype(str).str.strip())
    test_df['text'] = test_df['text'].astype(str).str.strip()
    overlap = test_df['text'].isin(train_texts).sum()
    print(f"🔍 Overlapping entries in test set: {overlap} out of {len(test_df)}")

    # Predictions
    y_true = []
    y_pred = []
    confidences = []
    for _, row in test_df.iterrows():
        label = int(row['label'])
        pred, conf = predict(row['text'], tokenizer, model, device)
        y_true.append(label)
        y_pred.append(pred)
        confidences.append(conf)

    # Classification report
    print("\n📊 Classification Report:\n")
    print(classification_report(y_true, y_pred, target_names=['Fake', 'Real']))

    # Plot confidence
    plt.figure(figsize=(8, 5))
    plt.hist(confidences, bins=30, color='skyblue', edgecolor='black')
    plt.title("Confidence Distribution on Test Set")
    plt.xlabel("Model Confidence")
    plt.ylabel("Number of Predictions")
    plt.grid(True)
    plt.tight_layout()
    plt.savefig("test_confidence_distribution.png")
    print("📈 Saved confidence histogram as test_confidence_distribution.png")

if __name__ == '__main__':
    evaluate()
