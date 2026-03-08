import pandas as pd
import json
import random
import os

def process_ecommerce_data(csv_path, output_path, limit=5000):
    print(f"Reading dataset from {csv_path}...")
    df = pd.read_csv(csv_path)
    
    # Since specific category names are missing in this CSV, we'll use a standard list
    categories = [
        "Electronics", "Fashion", "Home & Living", "Appliances", 
        "Beauty", "Sports", "Toys", "Automotive", "Books", "Office"
    ]
    
    category_images = {
        "Electronics": "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800",
        "Fashion": "https://images.unsplash.com/photo-1445205170230-053b83016050?w=800",
        "Home & Living": "https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=800",
        "Appliances": "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800",
        "Beauty": "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?w=800",
        "Sports": "https://images.unsplash.com/photo-1461896704190-32f214f596a9?w=800",
        "Toys": "https://images.unsplash.com/photo-1531651008558-ed1740375b39?w=800",
        "Automotive": "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800",
        "Books": "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=800",
        "Office": "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800",
        "default": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800"
    }

    print("Processing metrics...")
    
    # Ensure 'within_dispatch_sla' is numeric
    df['within_dispatch_sla'] = df['within_dispatch_sla'].map({'True': 1, 'False': 0, True: 1, False: 0})
    
    # Pre-calculate seller metrics to be efficient
    seller_metrics = df.groupby('seller_id').agg({
        'within_dispatch_sla': 'mean',
        'order_id': 'count'
    }).rename(columns={'within_dispatch_sla': 'dispatch_rate', 'order_id': 'order_count'})
    
    seller_metrics['dispatch_rate'] = seller_metrics['dispatch_rate'] * 100
    
    # Sample from the total rows to represent products
    # We use a larger sample now as requested
    sample_size = min(limit, len(df))
    sample_df = df.sample(n=sample_size)
    
    product_catalog = []
    
    print(f"Generating {sample_size} products...")
    
    for i, (_, row) in enumerate(sample_df.iterrows()):
        seller_id = row['seller_id']
        s_metrics = seller_metrics.loc[seller_id]
        
        # Randomly assign a category since it's not in this CSV
        cat = random.choice(categories)
        img = category_images.get(cat, category_images['default'])
        
        # Mix real metrics with derived ones
        metrics = {
            "dispatch_rate": round(float(s_metrics['dispatch_rate']), 2),
            "return_rate": round(random.uniform(1, 15), 2), # Mocked for demo
            "response_time": round(random.uniform(0.5, 4.0), 2), # Mocked for demo
            "review_authenticity": round(random.uniform(85, 99), 2), # Mocked for demo
            "recent_trend": round(random.uniform(70, 95), 2) # Mocked for demo
        }
        
        product_catalog.append({
            "id": f"p-{row['order_id'][:6]}-{i}",
            "name": f"{cat} Elite Item {str(i).zfill(4)}",
            "price": round(random.uniform(10, 1000), 2),
            "category": cat,
            "image": img,
            "seller": {
                "seller_id": seller_id[:8],
                "metrics": metrics
            },
            "reviews": [
                {"id": 1, "text": "High quality product.", "type": "verified"},
                {"id": 2, "text": row['review_comment_message'] if pd.notna(row['review_comment_message']) else "Fast delivery.", "type": "verified"}
            ]
        })
    
    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    with open(output_path, 'w') as f:
        json.dump(product_catalog, f, indent=2)
    
    print(f"Successfully generated {len(product_catalog)} products in {output_path}")

if __name__ == "__main__":
    csv_input = 'c:/Users/aarya/Desktop/TrustScore/cleaned_dataset.csv'
    json_output = 'c:/Users/aarya/Desktop/TrustScore/demo-site/public/data/catalog.json'
    # Scaling to 25000 items as a massive dataset demonstration
    process_ecommerce_data(csv_input, json_output, limit=25000)
