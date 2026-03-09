export async function predictReview(reviewText) {

  const response = await fetch(
    `https://trustscore-ml-model.onrender.com/api/predict?review_text=${encodeURIComponent(reviewText)}`,
    {
      method: "POST"
    }
  );

  return await response.json();
}