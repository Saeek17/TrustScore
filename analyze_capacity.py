import pandas as pd
df = pd.read_csv('c:/Users/aarya/Desktop/TrustScore/cleaned_dataset.csv')
print("Total Rows:", len(df))
print("Unique Sellers:", df['seller_id'].nunique())
if 'product_id' in df.columns:
    print("Unique Products:", df['product_id'].nunique())
else:
    print("Product ID column missing, using order/seller as proxy")
print("Unique Categories:", df['product_category_name_english'].nunique())
