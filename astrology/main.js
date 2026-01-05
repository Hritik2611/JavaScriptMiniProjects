//12 ele
const zodiacSigns = [
  "Aries",
  "Taurus",
  "Gemini",
  "Cancer",
  "Leo",
  "Virgo",
  "Libra",
  "Scorpio",
  "Sagittarius",
  "Capricorn",
  "Aquarius",
  "Pisces"
];

//array elements are 31
const compliments = [
  "You have a naturally powerful presence.",
  "People are drawn to your energy.",
  "You bring positivity wherever you go.",
  "Your confidence inspires others.",
  "You think in a unique and creative way.",
  "You are emotionally intelligent.",
  "Your honesty makes you trustworthy.",
  "You adapt quickly to challenges.",
  "You have a calming influence on people.",
  "Your passion is contagious.",
  "You are stronger than you realize.",
  "You make difficult things look easy.",
  "Your mindset sets you apart.",
  "You have excellent intuition.",
  "People admire your determination.",
  "You balance logic and emotion well.",
  "You radiate quiet confidence.",
  "Your ideas are valuable.",
  "You leave a lasting impression.",
  "You grow through every experience.",
  "You have a rare balance of strength and kindness.",
  "People feel motivated when they are around you.",
  "Your perspective helps others see things clearly.",
  "You handle pressure better than most people.",
  "Your emotional maturity stands out.",
  "You naturally lead without forcing it.",
  "Your presence brings stability.",
  "You have a sharp and insightful mind.",
  "You turn challenges into opportunities.",
  "Your consistency makes you reliable.",
  "You grow wiser with every experience."
];

// 20 element
const victimCardCompliments = [
  "You always give more than you receive.",
  "People don’t realize how much you sacrifice.",
  "You feel deeply, even when ignored.",
  "You carry emotional weight silently.",
  "You love harder than most people.",
  "You put others before yourself.",
  "You stay strong while hurting inside.",
  "You are often misunderstood.",
  "You care too much in a careless world.",
  "You deserve more appreciation.",
  "You absorb emotions others avoid.",
  "You stay loyal even when it costs you.",
  "You heal others while neglecting yourself.",
  "You overextend your kindness.",
  "You hide your pain well.",
  "You give second chances easily.",
  "You feel things very intensely.",
  "You stay calm despite inner chaos.",
  "You endure silently.",
  "You deserve emotional peace."
];

//30 ele
const recommendations = [
  "Trust your instincts today.",
  "Avoid overthinking small issues.",
  "Take time to recharge your energy.",
  "Focus on what truly matters.",
  "Let go of unnecessary stress.",
  "Be honest in your communication.",
  "Take a bold but calculated step.",
  "Spend time with supportive people.",
  "Don’t rush important decisions.",
  "Practice self-care today.",
  "Balance emotion with logic.",
  "Stay open to new ideas.",
  "Listen more than you speak.",
  "Protect your peace.",
  "Avoid negative environments.",
  "Follow your intuition.",
  "Rest before burnout hits.",
  "Focus on long-term goals.",
  "Choose progress over perfection.",
  "Believe in your journey.",
  "Slow down and think before reacting.",
  "Don’t ignore your inner voice.",
  "Step away from negativity today.",
  "Choose peace over proving a point.",
  "Focus on what you can control.",
  "A small change will bring big clarity.",
  "Be kind to yourself first.",
  "Stop doubting your progress.",
  "Create boundaries where needed.",
  "Take action instead of waiting."
];

//20 ele
const predictions = [
  "A positive change is approaching.",
  "An unexpected opportunity will arise.",
  "Good news will reach you soon.",
  "A meaningful conversation is ahead.",
  "Your efforts will soon be rewarded.",
  "Financial stability is improving.",
  "Someone important will reconnect with you.",
  "A fresh start is near.",
  "Your confidence will increase.",
  "Luck favors your decisions today.",
  "A challenge will turn into growth.",
  "Emotional clarity is coming.",
  "A long-standing issue will finally resolve.",
  "You may receive an unexpected message.",
  "A chance encounter will shift your perspective.",
  "Your patience will be tested but rewarded.",
  "Creative ideas will flow easily today.",
  "Support will come from an unexpected place.",
  "A decision you make today will shape your near future.",
  "Positive energy surrounds your next move."
];


const form = document.getElementById('astroform');

form.addEventListener('submit', (e)=>{
    e.preventDefault();

    const name = document.getElementById('name').value;
    const sirname = document.getElementById('sirname').value;
    const day = parseInt(document.getElementById('DOB').value);
    const month = parseInt(document.getElementById('month').value);
    const year = parseInt(document.getElementById('year').value);
    
    const text = `hii ${name} ${sirname}, your zodiac sign is ${zodiacSigns[month-1]}. ${compliments[day - 1]}. ${victimCardCompliments[year%20]}. ${recommendations[(day*month)%30]}. ${predictions[(name.length*sirname.length)%predictions.length]}`;

   document.getElementById('result').textContent = text;


})