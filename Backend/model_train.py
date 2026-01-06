import torch
import pandas as pd
import numpy as np
from transformers import AutoTokenizer, AutoModelForSequenceClassification
from torch.optim import AdamW
from torch.utils.data import Dataset, DataLoader, random_split
from sklearn.metrics import accuracy_score
from tqdm import tqdm
import matplotlib.pyplot as plt
import os
import random

# Reproducibility
SEED = 42
random.seed(SEED)
np.random.seed(SEED)
torch.manual_seed(SEED)
torch.cuda.manual_seed_all(SEED)
torch.backends.cudnn.deterministic = True
torch.backends.cudnn.benchmark = False

device = torch.device("cuda" if torch.cuda.is_available() else "cpu")

# Hyperparameters
MODEL_NAME = "roberta-base"
MAX_LEN = 256
BATCH_SIZE = 16
EPOCHS =4 
SAVE_PATH = "saved_model/fine_tuned"

# Dataset Class
class NewsDataset(Dataset):
    def __init__(self, texts, labels, tokenizer):
        self.texts = texts
        self.labels = labels
        self.tokenizer = tokenizer

    def __len__(self):
        return len(self.texts)

    def __getitem__(self, idx):
        encoding = self.tokenizer.encode_plus(
            self.texts[idx],
            add_special_tokens=True,
            max_length=MAX_LEN,
            return_token_type_ids=False,
            padding='max_length',
            truncation=True,
            return_attention_mask=True,
            return_tensors='pt',
        )
        return {
            'input_ids': encoding['input_ids'].flatten(),
            'attention_mask': encoding['attention_mask'].flatten(),
            'labels': torch.tensor(self.labels[idx], dtype=torch.long)
        }

# Load & Clean Dataset
df = pd.read_csv("train.csv").dropna(subset=["text", "label"])
df = df[df['text'].str.len() > 30]  # Remove short texts
df = df.drop_duplicates(subset="text")  # Remove duplicates

# Encode labels if needed
label_map = {'fake': 0, 'real': 1, '0': 0, '1': 1}
df['label'] = df['label'].astype(str).map(label_map)
df = df.dropna(subset=['label'])  # Drop unmapped rows
df['label'] = df['label'].astype(int)

# Tokenizer
tokenizer = AutoTokenizer.from_pretrained(MODEL_NAME)

# Dataset
dataset = NewsDataset(df['text'].tolist(), df['label'].tolist(), tokenizer)

# Train/Val Split
train_size = int(0.9 * len(dataset))
val_size = len(dataset) - train_size
train_set, val_set = random_split(dataset, [train_size, val_size])

train_loader = DataLoader(train_set, batch_size=BATCH_SIZE, shuffle=True)
val_loader = DataLoader(val_set, batch_size=BATCH_SIZE)

# Model
model = AutoModelForSequenceClassification.from_pretrained(MODEL_NAME, num_labels=2)
model.to(device)

optimizer = AdamW(model.parameters(), lr=2e-5)

# Training Loop
for epoch in range(EPOCHS):
    model.train()
    total_loss = 0
    for batch in tqdm(train_loader, desc=f"Epoch {epoch + 1}/{EPOCHS}"):
        input_ids = batch['input_ids'].to(device)
        attention_mask = batch['attention_mask'].to(device)
        labels = batch['labels'].to(device)

        outputs = model(input_ids, attention_mask=attention_mask, labels=labels)
        loss = outputs.loss
        total_loss += loss.item()

        loss.backward()
        optimizer.step()
        optimizer.zero_grad()

    avg_loss = total_loss / len(train_loader)
    print(f"Epoch {epoch + 1} Loss: {avg_loss:.4f}")

# Evaluation
model.eval()
preds = []
true_labels = []
confidences = []

with torch.no_grad():
    for batch in tqdm(val_loader, desc="Evaluating"):
        input_ids = batch['input_ids'].to(device)
        attention_mask = batch['attention_mask'].to(device)
        labels = batch['labels'].to(device)

        outputs = model(input_ids, attention_mask=attention_mask)
        logits = outputs.logits
        probs = torch.softmax(logits, dim=1)

        pred_labels = torch.argmax(probs, dim=1)
        preds.extend(pred_labels.cpu().numpy())
        true_labels.extend(labels.cpu().numpy())
        confidences.extend(probs.max(dim=1).values.cpu().numpy())

accuracy = accuracy_score(true_labels, preds)
print(f"\nValidation Accuracy: {accuracy:.4f}")

# Plot confidence distribution
plt.hist(confidences, bins=20, color='skyblue', edgecolor='black')
plt.title("Confidence Distribution on Validation Set")
plt.xlabel("Confidence")
plt.ylabel("Number of Samples")
plt.savefig("confidence_distribution.png")
plt.show()

# Save model
os.makedirs(SAVE_PATH, exist_ok=True)
model.save_pretrained(SAVE_PATH)
tokenizer.save_pretrained(SAVE_PATH)
print(f"Model saved to {SAVE_PATH}")
