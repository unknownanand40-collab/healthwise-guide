export const healthConditions = [
  'High cholesterol',
  'High blood pressure',
  'Low blood pressure',
  'Heart health (general)',
  'Diabetes (general awareness)',
  'Acidity',
  'Obesity / weight issues',
  'Low energy / weakness',
] as const;

export type HealthCondition = (typeof healthConditions)[number];

export type Guidance = {
  whatToEat: string[];
  mealIdeas: {
    breakfast: string[];
    lunch: string[];
    dinner: string[];
  };
  precautions: string[];
  whatToAvoid: string[];
};

export const healthData: Record<HealthCondition, Guidance> = {
  'High cholesterol': {
    whatToEat: [
      'Oats, barley, and other whole grains.',
      'Beans, lentils, and chickpeas.',
      'Fruits like apples, grapes, strawberries, and citrus.',
      'Vegetables, especially leafy greens and okra.',
      'Nuts like almonds and walnuts in moderation.',
    ],
    mealIdeas: {
      breakfast: ['Oatmeal with sliced fruit.', 'Poha with vegetables.'],
      lunch: ['Dal, brown rice, mixed vegetable sabzi, and a side salad.'],
      dinner: ['Lightly cooked vegetables with whole wheat rotis.', 'A warm bowl of vegetable soup.'],
    },
    precautions: [
      'Aim for at least 30 minutes of brisk walking or other moderate exercise daily.',
      'Maintain a healthy weight for your height and age.',
      'Ensure you get adequate, restful sleep (7-8 hours).',
      'Find healthy ways to manage stress, like meditation or hobbies.',
    ],
    whatToAvoid: [
      'Deep-fried foods such as samosas, pakoras, and french fries.',
      'Excessive sweets, sugary drinks, and desserts.',
      'Highly processed and packaged foods (biscuits, chips).',
      'Foods rich in saturated and trans fats.',
    ],
  },
  'High blood pressure': {
    whatToEat: [
      'Leafy green vegetables like spinach and kale.',
      'Berries, bananas, and oranges.',
      'Beetroot and garlic.',
      'Yogurt and other low-fat dairy.',
      'Whole grains such as oats and quinoa.',
    ],
    mealIdeas: {
      breakfast: ['A bowl of yogurt with berries and a sprinkle of seeds.'],
      lunch: ['Whole wheat roti with a simple vegetable curry and a side of cucumber raita.'],
      dinner: ['Grilled or baked paneer with sautéed vegetables.', 'Light dal khichdi.'],
    },
    precautions: [
      'Limit your salt intake; avoid adding extra salt to meals.',
      'Engage in regular physical activity like walking, jogging, or swimming.',
      'Practice stress-reducing activities such as deep breathing or yoga.',
      'Limit alcohol consumption.',
    ],
    whatToAvoid: [
      'Pickles (achaar), papad, and other high-sodium foods.',
      'Processed meats and canned soups.',
      'Salty snacks like chips and salted nuts.',
      'Excessive caffeine from coffee and tea.',
    ],
  },
  'Low blood pressure': {
    whatToEat: [
      'Foods with a bit more salt, unless advised otherwise by a doctor.',
      'Fluids like water, coconut water, and fresh juices to stay hydrated.',
      'Small, frequent meals throughout the day.',
      'Foods rich in Vitamin B-12 such as dairy products.',
    ],
    mealIdeas: {
      breakfast: ['A glass of fresh juice with a cheese sandwich.'],
      lunch: ['A balanced meal with dal, rice, vegetables, and yogurt.'],
      dinner: ['A simple sabzi with roti and a glass of buttermilk (chhaas).'],
    },
    precautions: [
      'Drink plenty of water throughout the day to prevent dehydration.',
      'Avoid standing for very long periods.',
      'Rise slowly from a sitting or lying down position.',
      'Avoid large, heavy meals, which can cause blood pressure to drop.',
    ],
    whatToAvoid: [
      'Prolonged fasting or skipping meals.',
      'Hot environments like saunas or hot tubs for extended periods.',
      'Excessive consumption of alcohol.',
      'Very low-carbohydrate diets, as they can sometimes contribute to a drop in blood pressure.',
    ],
  },
  'Heart health (general)': {
    whatToEat: [
      'A variety of fruits and vegetables.',
      'Whole grains like whole wheat, oats, and brown rice.',
      'Legumes such as beans, peas, and lentils.',
      'Nuts and seeds in moderation.',
      'Healthy fats from sources like avocado and olive oil.',
    ],
    mealIdeas: {
      breakfast: ['Idli or dosa with sambar and coconut chutney.'],
      lunch: ['A large salad with chickpeas, fresh vegetables, and a light vinaigrette.'],
      dinner: ['Mixed vegetable curry with multigrain rotis.'],
    },
    precautions: [
      'Stay physically active most days of the week.',
      'Avoid smoking and exposure to secondhand smoke.',
      'Maintain a healthy weight and waistline.',
      'Manage stress, blood pressure, and cholesterol levels.',
    ],
    whatToAvoid: [
      'Trans fats found in baked goods and fried fast foods.',
      'Foods and drinks with added sugars.',
      'Excessive salt and sodium-rich processed foods.',
      'Red meat and full-fat dairy products in large quantities.',
    ],
  },
  'Diabetes (general awareness)': {
    whatToEat: [
      'Whole grains like brown rice, millets, and whole wheat.',
      'Pulses and legumes (dal, chickpeas, kidney beans).',
      'Green leafy vegetables and other non-starchy vegetables.',
      'Fruits in moderation, especially those with a lower glycemic index like berries.',
      'Lean protein sources and healthy fats.',
    ],
    mealIdeas: {
      breakfast: ['Vegetable dalia or a small bowl of steel-cut oats.'],
      lunch: ['Roti with dal and a large portion of vegetable sabzi.'],
      dinner: ['Quinoa with stir-fried vegetables or a bowl of lentil soup.'],
    },
    precautions: [
      'Monitor blood sugar as advised by your doctor.',
      'Aim for 30 minutes of brisk walking or other exercise daily.',
      'Stay well-hydrated by drinking plenty of water.',
      'Eat meals at regular intervals to maintain stable blood sugar levels.',
    ],
    whatToAvoid: [
      'Sugary drinks, sodas, and packaged fruit juices.',
      'White bread, pasta, and other refined flour products.',
      'Deep-fried and oily foods.',
      'Processed snacks, cookies, and sweets.',
    ],
  },
  'Acidity': {
    whatToEat: [
      'Bananas, melons, and apples.',
      'Oatmeal and whole grains.',
      'Green vegetables like broccoli, spinach, and beans.',
      'Ginger, which can have a soothing effect.',
      'Yogurt and other probiotics.',
    ],
    mealIdeas: {
      breakfast: ['A ripe banana and a small bowl of oatmeal.'],
      lunch: ['Simple dal and rice (khichdi) with a dollop of ghee.'],
      dinner: ['Lightly spiced vegetable sabzi with soft rotis.'],
    },
    precautions: [
      'Eat smaller, more frequent meals instead of three large ones.',
      'Avoid lying down for at least 2-3 hours after a meal.',
      'Maintain an upright posture while eating.',
      'Chew your food slowly and thoroughly.',
    ],
    whatToAvoid: [
      'Spicy, oily, and fried foods.',
      'Citrus fruits like oranges and lemons in excess.',
      'Tomatoes, onions, and garlic can be triggers for some.',
      'Carbonated drinks, coffee, and tea.',
    ],
  },
  'Obesity / weight issues': {
    whatToEat: [
      'Plenty of vegetables and fruits to fill you up.',
      'Lean protein from sources like lentils, beans, and paneer.',
      'Whole grains that provide sustained energy.',
      'Healthy fats from nuts and seeds in small amounts.',
      'Lots of water and other low-calorie fluids.',
    ],
    mealIdeas: {
      breakfast: ['Sprouts salad or a smoothie with yogurt and fruit.'],
      lunch: ['A large bowl of salad with a source of protein like chickpeas or paneer.'],
      dinner: ['A large bowl of vegetable or lentil soup.', 'Steamed vegetables with a light seasoning.'],
    },
    precautions: [
      'Focus on portion control.',
      'Incorporate regular physical activity into your daily routine.',
      'Get enough sleep, as lack of sleep can affect appetite.',
      'Eat mindfully, paying attention to hunger and fullness cues.',
    ],
    whatToAvoid: [
      'Sugary drinks and processed fruit juices.',
      'Foods high in refined carbs, like white bread and pastries.',
      'Fried foods and fast food.',
      'Mindless snacking, especially on high-calorie foods.',
    ],
  },
  'Low energy / weakness': {
    whatToEat: [
      'Complex carbohydrates like whole grains for steady energy.',
      'Iron-rich foods like spinach, lentils, and beans.',
      'Foods high in protein for muscle strength.',
      'Fruits and vegetables for vitamins and minerals.',
      'Nuts and seeds for a quick energy boost.',
    ],
    mealIdeas: {
      breakfast: ['A bowl of poha or upma with vegetables.'],
      lunch: ['A balanced thali with roti, sabzi, dal, and salad.'],
      dinner: ['Paneer bhurji with roti or a vegetable-packed khichdi.'],
    },
    precautions: [
      'Ensure you are drinking enough water throughout the day.',
      'Do not skip meals, especially breakfast.',
      'Include some form of light physical activity to boost circulation.',
      'Ensure your sleep schedule is regular and sufficient.',
    ],
    whatToAvoid: [
      'Relying on sugar and caffeine for a quick energy fix.',
      'Heavy, greasy foods that can make you feel sluggish.',
      'Skipping meals, which can lead to energy crashes.',
      'Dehydration, as it is a common cause of fatigue.',
    ],
  },
};
