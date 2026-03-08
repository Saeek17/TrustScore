import pandas as pd
df = pd.read_csv('c:/Users/aarya/Desktop/TrustScore/cleaned_dataset.csv')
print("Columns:", df.columns.tolist())
print("\nSample Data:")
print(df.head(2).to_dict('records'))
print("\nTotal Rows:", len(df))
