

const quotes = [
  "Believe in yourself and all that you are.",
  "Success is the result of preparation and hard work.",
  "Small steps every day lead to big results.",
  "Do not wait for opportunity, create it.",
  "Mistakes are proof that you are trying.",
  "Consistency beats talent when talent is not consistent.",
  "Learning never exhausts the mind.",
  "Your only limit is your mindset.",
  "Hard work always pays off in the long run.",
  "Dream big and dare to fail.",
  "Focus on progress, not perfection.",
  "Discipline is the bridge between goals and success.",
  "Every expert was once a beginner.",
  "Push yourself, because no one else will do it for you.",
  "Success comes to those who never give up.",
  "The future depends on what you do today.",
  "Stay patient and trust the process.",
  "Do something today that your future self will thank you for.",
  "Failure is not the opposite of success, it is part of success.",
  "Your attitude determines your direction.",
  "Work hard in silence, let success make the noise.",
  "Believe you can and you are halfway there.",
  "Challenges make you stronger.",
  "The key to success is consistency.",
  "Never stop learning new things.",
  "Great things take time.",
  "Confidence comes from preparation.",
  "Success is a journey, not a destination.",
  "Stay focused and never give up.",
  "Turn your dreams into plans and your plans into action."
];

const quote = document.querySelector("h1");
const btn = document.querySelector("button");

btn.addEventListener('click', ()=>{
  const index =  Math.floor(Math.random() * 30);
    quote.textContent = quotes[index];
})