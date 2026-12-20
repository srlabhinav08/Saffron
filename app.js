// Saffron — AI cooking coach (built-in recipe brain, no API key required)
const STAPLES = ["onion","tomato","garlic","ginger","rice","potato","egg","paneer","chicken","dal / lentils","carrot","peas","spinach","milk","flour","oil","butter","lemon","chilli","coriander","cheese","pasta","bread","beans","coconut milk","curd","curry leaves","mustard seeds","coconut","besan"];

const WHERE = {
  onion:"veggie basket / counter bowl", tomato:"counter (not fridge — keeps flavour)", garlic:"small bowl by the stove",
  ginger:"veggie drawer, top shelf", rice:"jar/canister in the pantry", potato:"dark cupboard away from onions",
  egg:"fridge door shelf", paneer:"fridge, dairy shelf", chicken:"fridge bottom shelf (raw meat zone)",
  "dal / lentils":"pantry jars", carrot:"veggie drawer", peas:"freezer bag", spinach:"fridge veggie drawer",
  milk:"fridge door", flour:"pantry canister", oil:"beside the stove", butter:"fridge door",
  lemon:"fridge veggie drawer", chilli:"fridge door / spice jar", coriander:"fridge, wrapped in damp cloth",
  cheese:"fridge cheese drawer", pasta:"pantry box", bread:"bread box / freezer", beans:"pantry tin shelf",
  "coconut milk":"pantry tin shelf", curd:"fridge, dairy shelf", "curry leaves":"fridge veggie drawer or freezer",
  "mustard seeds":"spice rack", coconut:"pantry (dried) or fridge (fresh)", besan:"pantry canister"
};

// Amount guide per 2 servings, so "is this enough?" has a real answer
const AMOUNT = { onion:"1 medium onion (≈1 cup chopped)", garlic:"3–4 cloves", ginger:"1 thumb-sized piece (1 tbsp grated)",
  tomato:"2 medium tomatoes", rice:"1 cup raw (≈2 cups cooked)", potato:"2 medium", egg:"2 eggs",
  paneer:"200 g", chicken:"300 g", "dal / lentils":"¾ cup raw", carrot:"2 medium", peas:"1 cup", spinach:"2 big handfuls",
  oil:"2 tbsp", butter:"1 tbsp", lemon:"½ lemon", chilli:"1–2", cheese:"½ cup grated", pasta:"200 g", "coconut milk":"1 tin (400 ml)",
  curd:"½ cup", "curry leaves":"1 sprig", "mustard seeds":"1 tsp", coconut:"½ cup grated", besan:"1 cup" };

const SWAPS = { paneer:"firm tofu or halloumi", chicken:"paneer, chickpeas or mushrooms", "coconut milk":"milk + 1 tsp butter",
  butter:"oil or ghee", cheese:"any melting cheese, or skip", lemon:"a splash of vinegar", egg:"flax egg (1 tbsp ground flax + 3 tbsp water) or extra veggies",
  curd:"coconut milk + a squeeze of lemon", besan:"ground chickpea flour (same thing)", "mustard seeds":"1/4 tsp cumin seeds",
  "curry leaves":"a bay leaf + lemon zest", coconut:"desiccated coconut, soaked" };

const STATES = {
  "Andhra Pradesh":{region:"South",cuisine:"Andhra"},"Telangana":{region:"South",cuisine:"Telangana"},
  "Tamil Nadu":{region:"South",cuisine:"Tamil"},"Karnataka":{region:"South",cuisine:"Karnataka"},
  "Kerala":{region:"South",cuisine:"Kerala"},"Puducherry":{region:"South",cuisine:"Tamil"},
  "Maharashtra":{region:"West",cuisine:"Maharashtrian"},"Gujarat":{region:"West",cuisine:"Gujarati"},
  "Goa":{region:"West",cuisine:"Goan"},"Rajasthan":{region:"North",cuisine:"Rajasthani"},
  "Punjab":{region:"North",cuisine:"Punjabi"},"Haryana":{region:"North",cuisine:"Punjabi"},
  "Delhi":{region:"North",cuisine:"Delhi / Punjabi"},"Himachal Pradesh":{region:"North",cuisine:"Himachali"},
  "Jammu & Kashmir":{region:"North",cuisine:"Kashmiri"},"Ladakh":{region:"North",cuisine:"Himalayan"},
  "Uttar Pradesh":{region:"North",cuisine:"Awadhi"},"Uttarakhand":{region:"North",cuisine:"Pahari"},
  "Madhya Pradesh":{region:"Central",cuisine:"Malwi"},"Chhattisgarh":{region:"Central",cuisine:"Chhattisgarhi"},
  "Bihar":{region:"East",cuisine:"Bihari"},"Jharkhand":{region:"East",cuisine:"Jharkhandi"},
  "West Bengal":{region:"East",cuisine:"Bengali"},"Odisha":{region:"East",cuisine:"Odia"},
  "Sikkim":{region:"East",cuisine:"Sikkimese"},"Assam":{region:"North East",cuisine:"Assamese"},
  "Meghalaya":{region:"North East",cuisine:"Khasi"},"Manipur":{region:"North East",cuisine:"Manipuri"},
  "Mizoram":{region:"North East",cuisine:"Mizo"},"Nagaland":{region:"North East",cuisine:"Naga"},
  "Tripura":{region:"North East",cuisine:"Tripuri"},"Arunachal Pradesh":{region:"North East",cuisine:"Arunachali"}
};

const RECIPES = [
 {id:"dal-tadka", emoji:"🍲", name:"Dal Tadka with Jeera Rice", time:35, veg:true, spice:"mild", level:1, region:"Pan-India", states:[], tags:["budget","high-protein"],
  need:["dal / lentils","rice","onion","tomato","garlic","ginger"],
  steps:[
   ["Rinse & soak","Rinse the dal 2–3 times until the water runs clearer, then soak 15 minutes. Weekday shortcut: skip soaking, add 5 extra minutes of cooking."],
   ["Boil the dal","Add dal to 3 cups water with a pinch of turmeric and salt. Simmer 20 minutes until completely soft and porridge-like. Skim any foam."],
   ["Make the tadka base","Heat 2 tbsp oil. Add chopped onion and cook 5 minutes until soft and golden at the edges — this sweetness is your base."],
   ["Add ginger, garlic & tomato","Stir in ginger and garlic for 30 seconds until fragrant, then tomato. Cook 4–5 minutes until the tomato breaks down into a sauce."],
   ["Marry them","Pour the soft dal into the tadka pan. Stir, add salt, simmer 5 more minutes. It should pour like thick soup — add a splash of hot water if stiff."],
   ["Jeera rice in parallel","While dal simmers: rinse 1 cup rice, cook with 1.5 cups water. In a tiny pan, sizzle 1 tsp cumin seeds in ghee/oil for 20 seconds and pour over."],
   ["Finish & serve","Squeeze lemon over, scatter coriander, serve dal over jeera rice. Comfort in a bowl."]]},
 {id:"paneer-bhurji", emoji:"🍳", name:"Paneer Bhurji", time:18, veg:true, spice:"medium", level:1, region:"North", states:["Punjab","Haryana","Delhi","Uttar Pradesh"], tags:["high-protein","one-pan"],
  need:["paneer","onion","tomato","garlic","chilli"],
  steps:[
   ["Crumble the paneer","Crumble 200 g paneer with your fingers into pea-sized bits. Crumbly, not mashed — texture is the whole point."],
   ["Soften the aromatics","Heat 1 tbsp oil, add onion and cook 3 minutes until translucent. Add garlic and chilli, 30 seconds."],
   ["Tomato masala","Add chopped tomato + salt. Cook 4 minutes until jammy and the oil separates at the edges."],
   ["The scramble","Lower heat, add paneer, toss 2 minutes just until evenly coated and warmed through. Overcooking makes it rubbery."],
   ["Serve","Lemon wedge, coriander, and scooped onto toast or with roti. Breakfast-lunch-dinner hero."]]},
 {id:"chicken-curry", emoji:"🍗", name:"Home-Style Chicken Curry", time:45, veg:false, spice:"hot", level:2, region:"North", states:["Punjab","Haryana","Delhi"], tags:["high-protein"],
  need:["chicken","onion","tomato","garlic","ginger","rice"],
  steps:[
   ["Brown the onions — patiently","Heat 2 tbsp oil, cook 2 sliced onions 8–10 minutes until deep golden. This is where the flavour lives; don't rush it."],
   ["Ginger-garlic first","Add 1 tbsp each ginger & garlic paste, fry 1 minute until the raw smell disappears."],
   ["Tomato gravy","Add 3 chopped tomatoes + salt & spices. Cook 6–8 minutes, mashing, until thick and oily at the edges."],
   ["Chicken in, sear","Add 500 g chicken pieces. Stir-fry 5 minutes until the outside turns opaque and grabs the masala."],
   ["Simmer to tender","Add 1 cup hot water, cover, simmer 15 minutes. Chicken is done when a thigh piece cuts cleanly and juices run clear, not pink."],
   ["Rest & serve","Rest 5 minutes off heat (sauce thickens). Serve over rice with lemon and coriander."]]},
 {id:"veg-pasta", emoji:"🍝", name:"15-Minute Veggie Pasta", time:15, veg:true, spice:"mild", level:1, region:"Pan-India", states:["Maharashtra","Goa","Karnataka"], tags:["quick"],
  need:["pasta","tomato","garlic","cheese","carrot"],
  steps:[
   ["Boil pasta, save the water","Cook 200 g pasta in well-salted water. Before draining, scoop out a mug of pasta water — liquid gold for the sauce."],
   ["Garlic oil","Heat 3 tbsp olive oil on low, add sliced garlic, gentle 2 minutes until pale gold. Burnt garlic = bitter sauce."],
   ["Blister the tomatoes","Add halved cherry tomatoes (or chopped tomato) + salt, cook 4 minutes until they slump into a sauce."],
   ["Marry pasta + sauce","Add pasta with a splash of pasta water, toss 1 minute until glossy. Loosen with more water as needed."],
   ["Cheese & serve","Off heat, shower with cheese, toss, taste for salt/lemon. Done."]]},
 {id:"fried-rice", emoji:"🍚", name:"Egg Fried Rice", time:12, veg:true, spice:"mild", level:1, region:"Pan-India", states:["West Bengal","Maharashtra","Karnataka","Tamil Nadu"], tags:["one-pan","budget","quick"],
  need:["rice","egg","carrot","peas","onion"],
  steps:[
   ["Cold rice is the secret","Use day-old cooked rice, or spread fresh rice on a tray 10 minutes to steam-dry. Wet rice = mushy rice."],
   ["Scramble the egg soft","Hot wok/pan, oil, pour in 2 beaten eggs, scramble to just-set soft ribbons, slide out."],
   ["Veg fast, high heat","Same pan, more oil: onion, carrot (small dice), peas — 2–3 minutes, still bright and crisp."],
   ["Rice + egg reunite","Add rice, break clumps with a spatula, soy sauce around the pan edge so it sizzles. Toss egg back in, 1 more minute."],
   ["Serve immediately","Fried rice waits for no one. Lemon/chilli crisp on top if you like."]]},
 {id:"palak-paneer", emoji:"🥬", name:"Palak Paneer", time:25, veg:true, spice:"medium", level:2, region:"North", states:["Punjab","Haryana","Delhi","Uttar Pradesh"], tags:["high-protein"],
  need:["spinach","paneer","onion","tomato","garlic"],
  steps:[
   ["Blanch the spinach","Boil/steam 2 big handfuls spinach 1 minute, shock in cold water, squeeze dry. Keeps it vivid green."],
   ["Blend smooth","Blend spinach with a splash of water + green chilli to a smooth purée. Don't over-blend or it turns dull."],
   ["Masala base","Oil + onion 4 minutes, then ginger-garlic 30 seconds, then tomato 4 minutes until jammy."],
   ["The green goes in","Add spinach purée + salt, simmer gently 3 minutes. Low heat keeps the colour bright."],
   ["Paneer last","Add paneer cubes, simmer 2 minutes only. Swirl of cream/butter on top, serve."]]},
 {id:"masala-omelette", emoji:"🥚", name:"Masala Omelette", time:10, veg:true, spice:"medium", level:1, region:"West", states:["Maharashtra","Karnataka","Tamil Nadu","Telangana","Gujarat"], tags:["quick","high-protein","one-pan"],
  need:["egg","onion","tomato","chilli"],
  steps:[
   ["Chop fine","Finely chop 1 onion, 1 tomato and 1 chilli — small pieces keep the omelette tidy."],
   ["Beat the eggs","Whisk 2 eggs with salt and a pinch of chilli powder until smooth and slightly frothy."],
   ["Mix & melt butter","Stir the veggies into the eggs. Heat a pan, melt 1 tbsp butter over medium heat."],
   ["Pour & swirl","Pour in the egg mix, swirl to cover the pan, let it set 2–3 minutes. Loosen edges with a spatula."],
   ["Fold & serve","Fold in half, slide onto toast or a plate. Breakfast in 10."]]},
 {id:"chana-masala", emoji:"🫘", name:"Chana Masala", time:35, veg:true, spice:"medium", level:2, region:"North", states:["Punjab","Haryana","Delhi","Uttar Pradesh","Rajasthan"], tags:["high-protein","budget"],
  need:["beans","onion","tomato","garlic","ginger"],
  steps:[
   ["Drain the chickpeas","Drain 1 tin (400 g) chickpeas, rinse well. If using dried, soak overnight and boil until soft."],
   ["Golden onions","Heat 2 tbsp oil, fry 1 chopped onion 6 minutes until golden."],
   ["Ginger-garlic-tomato","Add ginger & garlic 30 seconds, then 3 chopped tomatoes + salt + chana masala/garam masala. Cook 6 minutes until thick."],
   ["Simmer the chickpeas","Add the chickpeas + 1 cup water, simmer 12 minutes, mashing a few for a thicker gravy."],
   ["Finish","Squeeze lemon, scatter coriander, serve with rice or roti."]]},
 {id:"aloo-jeera", emoji:"🥔", name:"Aloo Jeera", time:15, veg:true, spice:"mild", level:1, region:"North", states:["Uttar Pradesh","Bihar","Rajasthan","Madhya Pradesh","Haryana","Delhi"], tags:["budget","quick","one-pan"],
  need:["potato","oil","chilli","coriander"],
  steps:[
   ["Cube & rinse","Cut 3 potatoes into small cubes, rinse in water and pat dry. Smaller cubes cook faster."],
   ["Cumin oil","Heat 2 tbsp oil, sizzle 1 tsp cumin seeds 20 seconds until fragrant."],
   ["Potatoes in","Add potatoes + turmeric + salt + chilli powder. Toss to coat."],
   ["Cover & cook","Cover and cook 8 minutes on medium-low, stirring now and then. Add a splash of water if they stick."],
   ["Crisp & serve","Uncover, fry 2 more minutes for crisp edges. Finish with coriander and lemon."]]},
 {id:"lemon-rice", emoji:"🍋", name:"Lemon Rice", time:15, veg:true, spice:"mild", level:1, region:"South", states:["Tamil Nadu","Karnataka","Andhra Pradesh","Telangana","Kerala"], tags:["budget","quick","one-pan"],
  need:["rice","lemon","mustard seeds","curry leaves","oil"],
  steps:[
   ["Cook & cool rice","Cook 1 cup rice and spread it on a plate to cool so grains stay separate."],
   ["Temper the seeds","Heat 2 tbsp oil, add 1 tsp mustard seeds. When they pop, add 1 sprig curry leaves and a pinch of turmeric."],
   ["Lemon mix","Turn off heat, stir in juice of ½ lemon and salt. Warning: add lemon off the heat so it stays bright."],
   ["Fold the rice","Add the rice and gently toss until every grain is yellow and glossy."],
   ["Serve","Rest 2 minutes, taste for lemon/salt, serve with curd or papad."]]},
 {id:"cheese-toast", emoji:"🥪", name:"Grilled Cheese Tomato Toast", time:8, veg:true, spice:"mild", level:1, region:"Pan-India", states:["Maharashtra","Delhi","Karnataka","West Bengal"], tags:["quick","budget"],
  need:["bread","cheese","tomato","butter"],
  steps:[
   ["Butter the bread","Butter 2 slices of bread on the outside — this is what makes the crust golden and crisp."],
   ["Layer cheese & tomato","Put grated cheese and thin tomato slices on the unbuttered side. Salt + pepper on the tomato."],
   ["Grill the sandwich","Close the sandwich, cook on a hot pan 3 minutes per side, pressing lightly with a spatula."],
   ["Rest & cut","Rest 30 seconds so the cheese settles, cut in half, eat immediately."]]},
 {id:"garlic-spinach", emoji:"🥬", name:"Garlic Butter Spinach", time:10, veg:true, spice:"mild", level:1, region:"North", states:["Punjab","Haryana","Delhi"], tags:["high-protein","quick","one-pan"],
  need:["spinach","garlic","butter"],
  steps:[
   ["Wash & dry","Wash 2 big handfuls spinach well and shake dry. Water = steamed spinach instead of sautéed."],
   ["Sizzle garlic","Melt 1 tbsp butter, add 3 sliced garlic cloves, cook 30 seconds until fragrant — not brown."],
   ["Wilt it","Add spinach in handfuls, toss 2 minutes until just wilted."],
   ["Season & serve","Salt, pepper, squeeze of lemon. Serve as a side with dal-rice or toast."]]},
 {id:"chicken-stirfry", emoji:"🍗", name:"Chicken Stir-Fry Bowl", time:20, veg:false, spice:"medium", level:2, region:"Pan-India", states:["West Bengal","Maharashtra","Karnataka"], tags:["high-protein","one-pan"],
  need:["chicken","onion","carrot","garlic","peas"],
  steps:[
   ["Slice & toss","Slice 300 g chicken thin, toss with salt, pepper and a splash of soy sauce."],
   ["Hot pan, quick sear","Heat 2 tbsp oil until shimmering, add chicken in one layer, don't stir for 2 minutes, then stir-fry 3 more. Remove."],
   ["Veg crunch","Same pan: garlic 20 seconds, then onion, carrot, peas 3 minutes — keep them crisp."],
   ["Bring chicken back","Return chicken with any juices, toss 1 minute, serve over rice."]]},
 {id:"egg-curry", emoji:"🥘", name:"Quick Egg Curry", time:25, veg:false, spice:"medium", level:2, region:"North", states:["Uttar Pradesh","Bihar","West Bengal","Maharashtra"], tags:["high-protein","budget"],
  need:["egg","onion","tomato","garlic","chilli"],
  steps:[
   ["Boil the eggs","Boil 4 eggs 8 minutes, cool in cold water, peel. Halve them or score lightly."],
   ["Onion base","Heat 2 tbsp oil, brown 1 chopped onion 6 minutes."],
   ["Tomato gravy","Add garlic 30 seconds, then 2 chopped tomatoes + salt + chilli + turmeric. Cook 6 minutes, mashing."],
   ["Simmer","Add ½ cup water, simmer 5 minutes. Slip the eggs in and spoon gravy over them. Cook 2 minutes."],
   ["Serve","Coriander, lemon, roti or rice."]]},
 {id:"carrot-poriyal", emoji:"🥕", name:"Carrot Poriyal", time:20, veg:true, spice:"mild", level:1, region:"South", states:["Tamil Nadu","Kerala","Karnataka"], tags:["budget"],
  need:["carrot","potato","onion","curry leaves","mustard seeds"],
  steps:[
   ["Dice small","Dice 2 carrots and 1 potato into small cubes — small so they cook through."],
   ["Temper","Heat 1 tbsp oil, pop 1 tsp mustard seeds, add 1 sprig curry leaves and a chopped onion."],
   ["Cover & cook","Add the veggies + salt + turmeric, cover with a splash of water, cook 8 minutes until soft."],
   ["Finish","Uncover, fry 2 minutes, top with grated coconut and serve."]]},
 {id:"rajma", emoji:"🫘", name:"Rajma Masala", time:45, veg:true, spice:"medium", level:2, region:"North", states:["Punjab","Jammu & Kashmir","Himachal Pradesh","Delhi","Haryana"], tags:["high-protein","budget"],
  need:["beans","onion","tomato","garlic","rice"],
  steps:[
   ["Beans ready","Use 1 tin red kidney beans, drained. If dried: soak overnight and pressure cook until soft."],
   ["Brown the onions","Heat 2 tbsp oil, cook 2 chopped onions 8 minutes until golden."],
   ["Gravy","Add ginger-garlic, then 3 chopped tomatoes + salt + rajma masala. Cook 8 minutes until thick and oily."],
   ["Simmer slow","Add beans + 1.5 cups water, simmer 15 minutes, occasionally mashing beans for a creamy gravy."],
   ["Rest & serve","Rest 5 minutes, serve over rice with lemon and coriander."]]},
 {id:"aloo-paratha", emoji:"🫓", name:"Aloo Paratha", time:20, veg:true, spice:"mild", level:2, region:"North", states:["Punjab","Haryana","Delhi","Himachal Pradesh","Rajasthan"], tags:["budget"],
  need:["potato","flour","butter","curd"],
  steps:[
   ["Make the dough","Mix 1.5 cups flour, ¼ tsp salt and enough water to make a soft dough. Rest 10 minutes."],
   ["Mash the filling","Boil 2 potatoes, mash with salt, chilli powder and chopped coriander (or onion)."],
   ["Stuff & roll","Divide dough, roll a small disc, place filling in the centre, pinch closed, roll flat gently."],
   ["Roast","Cook on a hot pan 2–3 minutes each side, brushing butter on the edges."],
   ["Serve","With curd and pickle — breakfast of champions."]]},
 {id:"pav-bhaji", emoji:"🍞", name:"Pav Bhaji", time:30, veg:true, spice:"medium", level:1, region:"West", states:["Maharashtra","Gujarat","Goa"], tags:["one-pan"],
  need:["potato","tomato","onion","butter","bread"],
  steps:[
   ["Boil & mash","Boil 3 potatoes and mash coarsely."],
   ["Butter + onions","Melt 2 tbsp butter, cook 1 chopped onion 3 minutes until soft."],
   ["Tomato & spice","Add 3 chopped tomatoes and pav bhaji masala + salt. Cook 6 minutes until thick."],
   ["Mash together","Add potatoes and a splash of water, mash until it looks like a chunky sauce. Simmer 5 minutes."],
   ["Toast the pav","Butter the bread rolls and toast on a hot pan. Serve the bhaji with a butter square, onion and lemon."]]},
 {id:"thepla", emoji:"🫓", name:"Methi Thepla (Gujarati flatbread)", time:20, veg:true, spice:"mild", level:2, region:"West", states:["Gujarat","Rajasthan","Maharashtra"], tags:["budget"],
  need:["flour","curd","chilli","oil"],
  steps:[
   ["Knead the dough","Mix 1.5 cups flour, 2 tbsp curd, chopped chilli, a pinch of turmeric, salt, 1 tbsp oil and enough water for a soft dough."],
   ["Rest","Cover the dough for 10 minutes — rest makes rolling easier."],
   ["Roll thin","Divide into balls, roll into thin flat circles, dusting with flour."],
   ["Cook on tawa","Cook 1–2 minutes each side on a hot pan until brown spots appear, brushing a little oil."],
   ["Stack & serve","Stack to keep soft, serve with curd or pickle."]]},
 {id:"kerala-chicken-stew", emoji:"🍛", name:"Kerala Chicken Stew", time:35, veg:false, spice:"mild", level:2, region:"South", states:["Kerala","Tamil Nadu"], tags:["high-protein","one-pan"],
  need:["chicken","coconut milk","potato","onion","ginger"],
  steps:[
   ["Sauté the aromatics","Heat 1 tbsp oil (coconut oil if you have it), add sliced onion and ginger, cook 4 minutes until soft."],
   ["Add chicken","Add 400 g chicken pieces, salt and black pepper. Stir 3 minutes to seal."],
   ["Potatoes in","Add 2 cubed potatoes and 1 cup hot water, cover and simmer 15 minutes until chicken and potatoes are tender."],
   ["Coconut milk last","Lower the heat, pour in 1 tin coconut milk, warm 3 minutes — don't boil hard or it splits."],
   ["Serve","With rice, appam or bread. Gentle, creamy, comforting."]]},
 {id:"chettinad-chicken", emoji:"🌶", name:"Peppery Chettinad Chicken", time:40, veg:false, spice:"hot", level:3, region:"South", states:["Tamil Nadu"], tags:["high-protein"],
  need:["chicken","coconut milk","onion","tomato","garlic","curry leaves"],
  steps:[
   ["Toast the spices","Dry-roast 1 tbsp coriander seeds, 1 tsp black peppercorns and ½ tsp fennel seeds 1 minute, then grind."],
   ["Think onion base","Heat 2 tbsp oil, add curry leaves and 2 sliced onions, cook 8 minutes until deep golden."],
   ["Ginger-garlic & tomato","Add 1 tbsp ginger-garlic, then 2 chopped tomatoes + the ground spices + salt. Cook 8 minutes."],
   ["Chicken & simmer","Add 400 g chicken, sear 5 minutes, then add ½ cup water, cover and simmer 15 minutes."],
   ["Coconut finish","Add ¼ cup coconut milk, simmer 3 minutes without boiling hard. Serve with rice or dosa."]]},
 {id:"bengali-aloo-dum", emoji:"🥘", name:"Bengali Aloo Dum", time:25, veg:true, spice:"medium", level:2, region:"East", states:["West Bengal","Odisha","Jharkhand","Assam","Tripura"], tags:["budget"],
  need:["potato","onion","tomato","ginger","chilli"],
  steps:[
   ["Parboil & prick","Boil 3 potatoes until just tender, peel and prick with a fork so they soak up flavour."],
   ["Fry golden","Heat 2 tbsp oil, fry the potatoes until lightly golden. Remove."],
   ["Make the gravy","Same oil: ginger 30 seconds, onion 4 minutes, tomato + chilli + salt, cook 5 minutes until thick."],
   ["Dum","Return potatoes with 1 cup water, cover and simmer 8 minutes until the gravy clings to them."],
   ["Serve","With puri, rice or bread."]]},
 {id:"andhra-pappu", emoji:"🍲", name:"Andhra Tomato Pappu", time:25, veg:true, spice:"medium", level:1, region:"South", states:["Andhra Pradesh","Telangana"], tags:["high-protein","budget"],
  need:["dal / lentils","tomato","garlic","chilli","curry leaves"],
  steps:[
   ["Rinse & boil","Rinse ¾ cup dal, add 3 cups water, 3 chopped tomatoes and salt. Simmer 18 minutes until soft."],
   ["Mash lightly","Mash the dal with the back of a ladle — a little texture is good."],
   ["Popu (tempering)","Heat 1 tbsp oil, sizzle garlic cloves and curry leaves with green chilli for 30 seconds."],
   ["Pour & serve","Pour the tempering over the dal, squeeze lemon, serve with rice and a spoon of ghee."]]},
 {id:"coconut-rice", emoji:"🥥", name:"South Indian Coconut Rice", time:20, veg:true, spice:"mild", level:1, region:"South", states:["Karnataka","Kerala","Tamil Nadu","Goa"], tags:["budget"],
  need:["rice","coconut","mustard seeds","curry leaves"],
  steps:[
   ["Cool cooked rice","Cook 1 cup rice, spread and cool so it stays fluffy."],
   ["Temper","Heat 1 tbsp oil, pop 1 tsp mustard seeds, add curry leaves and 2 chopped chillies."],
   ["Coconut in","Add ½ cup grated coconut, stir 1 minute until fragrant — don't brown it."],
   ["Toss with rice","Add rice + salt, toss gently 1 minute until warm. Serve with a squeeze of lemon."]]},
 {id:"gatte-sabzi", emoji:"🥣", name:"Rajasthani Gatte ki Sabzi", time:35, veg:true, spice:"medium", level:3, region:"North", states:["Rajasthan"], tags:["budget"],
  need:["besan","curd","tomato","onion","chilli"],
  steps:[
   ["Knead the gatte","Mix 1 cup besan with salt, chilli, 1 tbsp oil and a little water into a stiff dough. Roll into ropes."],
   ["Boil the ropes","Boil the ropes in water 8 minutes, drain, cool and cut into bite-size pieces."],
   ["Curd gravy","Whisk 1 cup curd with besan, salt and chilli. Heat 1 tbsp oil, add onion 2 minutes, tomato 3 minutes, then the curd mix on LOW heat."],
   ["Simmer gently","Add the gatte and ½ cup water, simmer 10 minutes, stirring — low heat so the curd doesn't split."],
   ["Serve","With roti or rice. A Rajasthani classic."]]},
 {id:"dalma", emoji:"🥕", name:"Odia Dalma", time:30, veg:true, spice:"mild", level:1, region:"East", states:["Odisha","West Bengal","Jharkhand"], tags:["high-protein","budget"],
  need:["dal / lentils","carrot","potato","tomato","ginger"],
  steps:[
   ["Rinse & chop","Rinse ¾ cup dal, chop 1 carrot, 1 potato and 1 tomato."],
   ["Boil together","Boil dal + veggies + ginger + salt with 3 cups water for 18 minutes until everything is soft."],
   ["Temper","Heat 1 tbsp ghee/oil, sizzle 1 tsp cumin seeds and a pinch of chilli."],
   ["Pour, rest & serve","Pour the tempering over, rest 2 minutes, serve with rice."]]}
];

// ---------- short helpers ----------
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const norm = s => String(s || "").trim().toLowerCase().replace(/\s+/g, " ");
const store = {
  get(k, d){ try { const v = localStorage.getItem("saffron_" + k); return v ? JSON.parse(v) : d; } catch { return d; } },
  set(k, v){ try { localStorage.setItem("saffron_" + k, JSON.stringify(v)); } catch { try { window.dispatchEvent(new Event("saffron-storage-fail")); } catch {} } }
};
function prefs(){ return Object.fromEntries(new FormData($("#qForm")).entries()); }
function chosenState(){ return $("#stateSel")?.value || store.get("state", ""); }
function esc(s){ return String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c])); }

// ---------- state ----------
const state = {
  picked: new Set(store.get("picked", [])),
  recipe: null, step: 0, finished: false,
  timers: store.get("timers", []),
  filterTag: "all",
  rating: 0,
  listening: false, recog: null,
  keepAwakeOn: true, wakeLock: null,
  checkPhotoData: null, ingPhotoData: null
};
function savePicked(){ store.set("picked", [...state.picked]); }

function toast(msg, ms = 2600){
  const t = $("#toast"); t.textContent = msg; t.classList.remove("hidden");
  clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.add("hidden"), ms);
}

// ---------- runtime guardian: catches problems while the app runs, explains them, offers fixes ----------
const guardian = {
  issues: [], seen: new Map(), lastRetry: null, opened: false,
  // Record a runtime problem (deduplicated so the same failure doesn't spam the log)
  add(kind, title, detail = ""){
    const key = kind + "|" + title, now = Date.now();
    if (this.seen.has(key) && now - this.seen.get(key) < 20000) return;
    this.seen.set(key, now);
    this.issues.unshift({ t: now, kind, title: String(title).slice(0, 120), detail: String(detail || "").slice(0, 220) });
    if (this.issues.length > 25) this.issues.length = 25;
    try { sessionStorage.setItem("saffron_guardian", JSON.stringify(this.issues)); } catch {}
    this.refreshBadge();
    if (this.opened){ this.renderLog(); this.renderDiag(); }
    else toast("Something went wrong — tap 🛠 (bottom-right) for help", 4200);
  },
  refreshBadge(){
    const b = $("#guardBadge"); if (!b) return;
    b.textContent = this.issues.length ? String(this.issues.length) : "";
    b.classList.toggle("hidden", !this.issues.length || this.opened);
  },
  // Synchronous health checks; each returns { key, status: ok|warn|bad, label, text }
  checks(){
    const out = [];
    const errs = this.issues.filter(i => i.kind === "error").length;
    out.push({ key: "errors", status: errs ? "bad" : "ok", label: "Unexpected errors this session", text: errs ? `${errs} error(s) were caught — see “Recent problems” below. Your saved data is usually fine; reload if something looks off.` : "None since the page loaded." });

    let storageOk = true, savedKb = 0;
    try { localStorage.setItem("saffron__probe", "1"); localStorage.removeItem("saffron__probe"); } catch { storageOk = false; }
    try { for (let i = 0; i < localStorage.length; i++){ const k = localStorage.key(i); if (k && k.startsWith("saffron_")) savedKb += (localStorage.getItem(k) || "").length; } } catch {}
    out.push({ key: "storage", status: storageOk ? "ok" : "bad", label: "Saving on this device", text: storageOk ? `Working — about ${Math.max(1, Math.round(savedKb / 1024))} KB saved (pantry, favourites, plan, timers).` : "Browser storage is blocked or full (private/incognito window, or storage full). Recipes and timers work, but nothing will be remembered after you close the tab." });

    const online = navigator.onLine !== false;
    out.push({ key: "net", status: online ? "ok" : "warn", label: "Internet connection", text: online ? "Online — online AI, photo detection and nearby restaurants can reach their services." : "Offline — built-in recipes, step guides, timers and the cook flow all still work. Online AI and nearby lookup resume when you reconnect." });

    out.push({ key: "secure", status: window.isSecureContext ? "ok" : "bad", label: "Secure connection (HTTPS)", text: window.isSecureContext ? "Opened over HTTPS (or localhost) — install, location and microphone are allowed." : "Not a secure page — install, location and voice need HTTPS. Open the GitHub Pages address instead of a local file." });

    const swSupported = "serviceWorker" in navigator;
    const swOn = swSupported && !!navigator.serviceWorker.controller;
    out.push({ key: "sw", status: swOn ? "ok" : "warn", label: "Offline cache & install", text: swOn ? "Active — Saffron can open without internet." : (swSupported ? "Not active yet — it switches on after one reload over HTTPS." : "This browser doesn't support service workers, so offline opening and install aren't available.") });

    const geo = "geolocation" in navigator;
    out.push({ key: "geo", status: geo ? "ok" : "warn", label: "Location (nearby restaurants)", text: geo ? "Supported — Saffron asks permission only when you tap “Find restaurants near me”." : "Not available in this browser." });

    const notif = ("Notification" in window) ? Notification.permission : "unsupported";
    out.push({ key: "notif", status: notif === "denied" ? "warn" : notif === "unsupported" ? "warn" : "ok", label: "Timer alerts", text: notif === "granted" ? "Sound, vibration and notifications are on." : notif === "denied" ? "Notifications are blocked in browser settings — timers still beep and vibrate while the tab is open, but alerts won't show if you switch apps." : notif === "unsupported" ? "Notifications aren't supported here — timers still beep and vibrate while the tab is open." : "Timers beep and vibrate now; allow notifications when asked so alerts also show if you switch apps." });

    const speakOn = "speechSynthesis" in window;
    const earsOn = !!(window.SpeechRecognition || window.webkitSpeechRecognition);
    out.push({ key: "voice", status: speakOn ? "ok" : "warn", label: "Voice read-aloud & commands", text: speakOn ? (earsOn ? "Read-aloud and hands-free voice commands are supported in this browser." : "Read-aloud is supported; hands-free voice commands aren't available in this browser (Chrome/Edge usually have them).") : "Speech isn't supported in this browser — use the on-screen steps instead." });

    const overdue = state.timers.filter(t => t.end <= Date.now()).length;
    out.push({ key: "timers", status: overdue ? "warn" : "ok", label: "Timers", text: overdue ? `${overdue} timer(s) are past due but haven't cleared — use “Clear timers” below.` : (state.timers.length ? `${state.timers.length} timer(s) running normally.` : "No timers running.") });

    if (Array.isArray(RECIPES)) out.push({ key: "recipes", status: "ok", label: "Recipe data", text: `${RECIPES.length} recipes loaded (${RECIPES.filter(r => r.custom).length} imported by you).` });
    return out;
  },
  async renderDiag(){
    const ul = $("#guardDiag"); if (!ul) return;
    ul.innerHTML = this.checks().map(c => `<li data-key="${c.key}"><span class="dot ${c.status}"></span><div><strong>${esc(c.label)}</strong><br><span>${esc(c.text)}</span></div></li>`).join("");
    // Permission-aware follow-up for location (async, best effort — not supported in every browser)
    try {
      if (navigator.permissions?.query){
        const p = await navigator.permissions.query({ name: "geolocation" });
        const li = ul.querySelector('li[data-key="geo"]'); if (li){
          li.querySelector("div").innerHTML = `<strong>Location (nearby restaurants)</strong><br><span>${p.state === "granted" ? "Permission granted — “Find restaurants near me” will work." : p.state === "denied" ? "Blocked for this site. Allow location from the lock/tune icon near the address bar, then re-check." : "Supported — Saffron asks permission when you tap “Find restaurants near me”."}</span>`;
          li.querySelector(".dot").className = "dot " + (p.state === "denied" ? "warn" : "ok");
        }
      }
    } catch {}
  },
  renderLog(){
    const ul = $("#guardLog"); if (!ul) return;
    if (!this.issues.length){ ul.innerHTML = '<li class="none">Nothing has gone wrong since the page loaded. 🎉</li>'; return; }
    ul.innerHTML = this.issues.map(i => `<li><span class="when">${new Date(i.t).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</span><div><strong>${esc(i.title)}</strong>${i.detail ? `<br><span>${esc(i.detail)}</span>` : ""}</div></li>`).join("");
  }
};
function openGuardian(){
  guardian.opened = true;
  $("#guardPanel").classList.remove("hidden");
  $("#guardPanel").scrollTop = 0;
  $("#guardBtn").setAttribute("aria-expanded", "true");
  guardian.refreshBadge(); guardian.renderLog(); guardian.renderDiag();
}
function closeGuardian(){
  guardian.opened = false;
  $("#guardPanel").classList.add("hidden");
  $("#guardBtn").setAttribute("aria-expanded", "false");
  guardian.refreshBadge();
}
// Catch anything that slips through: script errors and failed background actions
window.addEventListener("error", e => {
  guardian.add("error", "Script error", [e.message, e.filename ? `${String(e.filename).split("/").pop()}:${e.lineno}` : ""].filter(Boolean).join(" — "));
});
window.addEventListener("unhandledrejection", e => {
  const r = e.reason;
  guardian.add("error", "A background action failed", r && r.message ? r.message : String(r || "unknown"));
});
// Storage failures reported by the store helper (decoupled via event so store stays safe to call anywhere)
window.addEventListener("saffron-storage-fail", () => {
  guardian.add("service", "Couldn't save to this device", "Storage may be full or blocked (private window?).");
});

// Built-in helper answers for common runtime problems
const GUARD_TOPICS = [
  ["net", /offline|internet|network|connect|wifi|wi-fi|online|data|server|down/i],
  ["geo", /location|gps|nearby|restaurant|swiggy|zomato|map|eatery|hotel/i],
  ["voice", /voice|mic|microphone|speak|heard|listen|read aloud|audio|sound|mute/i],
  ["ai", /photo|picture|image|camera|detect|\bai\b|answer|scan|fridge/i],
  ["timer", /timer|alarm|beep|ring|notification|alert|remind/i],
  ["pwa", /install|home screen|icon|offline cache|\bpwa\b|update|old version|new version/i],
  ["storage", /save|lost|gone|remember|missing|disappear|delete|reset|pantry.*(empty|cleared)|favourites/i],
  ["crash", /slow|stuck|freeze|frozen|crash|error|broken|not working|bug|blank|won'?t|doesn'?t work/i]
];
function guardianAdvice(key){
  const online = navigator.onLine !== false;
  const tip = "Tip: “Re-check health” in this panel shows live status for each part of the app.";
  if (key === "net") return online
    ? `You're online right now, so Saffron can reach its online services. If one still didn't reply, the outside service may be slow or blocked on your network (some Wi-Fi networks block the free AI endpoint or OpenStreetMap). The built-in steps, guides, timers and recipes don't need internet — try the action again, or switch to mobile data. ${tip}`
    : `You're offline right now. Everything essential still works: recipes, cook steps, timers, pantry, shopping list, meal plan and the built-in amount/doneness guides. Online AI, photo detection and nearby restaurants come back by themselves when you reconnect — then tap “Retry after reconnecting”.`;
  if (key === "geo") return `Nearby restaurants need three things: the HTTPS address (GitHub Pages, not a local file), location permission for this site, and internet. If you tapped Block before, open the lock/tune icon near the address bar → Location → Allow, then tap “Find restaurants near me” again (in an installed app: phone Settings → Apps → Saffron → Permissions → Location). The lookup only covers 2.5 km and only lists what OpenStreetMap knows — if it's empty, the Swiggy and Zomato buttons still work.`;
  if (key === "voice") return `Read-aloud and hands-free use your browser's own speech engine — best in Chrome/Edge (Android or desktop); Safari on iPhone reads aloud but doesn't do hands-free commands. If nothing happens: turn the media volume up, tap “Read step” once directly (browsers need a tap before audio), disconnect any Bluetooth speaker that might be grabbing the sound, and say simple commands like “next”, “back”, “repeat” or “timer 5 minutes”. In-app browsers (opening the link inside Instagram or WhatsApp) often block the microphone — open it in Chrome or Safari instead.`;
  if (key === "ai") return `Photo detection and “Check my photo” call a free public AI service when you're online. If it doesn't reply within about 18 seconds — or your network blocks it — Saffron automatically falls back to its built-in amount, where-to-find and doneness guides, so you always get an answer. There's nothing to log into and no keys to set. First check the Internet connection row above.`;
  if (key === "timer") return `Timers keep counting while the tab is in the background and survive a reload, but a closed tab or a sleeping phone can stop the alert. Keep the screen on with the keep-awake button, and allow notifications when asked so alerts also show if you switch apps. If notifications are blocked, timers still beep and vibrate while the page is open. If a timer looks stuck or keeps ringing, tap “Clear timers” below.`;
  if (key === "pwa") return `To install: on Android/Chrome tap “Install app” (or browser menu → Install app); on iPhone open in Safari → Share → Add to Home Screen. Updates arrive the next time the app loads with internet, because the offline cache is versioned. If you still see an old version, close every Saffron tab, reopen it and reload. ${tip}`;
  if (key === "storage") return `Your pantry, favourites, meal plan, shopping list, timers and imported recipes are saved in this browser on this device only. Private/incognito windows, “clear browsing data”, or another browser/phone won't have them. Nothing is uploaded to a Saffron server. “Reset saved data” below erases everything on this device and can't be undone.`;
  if (key === "crash") return `If Saffron looks stuck or broken: tap “Reload the app” first — your pantry, plan and timers are saved and come back. If it happens again, try “Clear timers”, and as a last resort “Reset saved data”. “Recent problems” above lists what failed and when; the “Unexpected errors” row shows whether script errors were caught.`;
  const bad = guardian.checks().filter(c => c.status !== "ok");
  return `I watch for runtime errors and check the app's health. Ask me about the internet, location & nearby restaurants, voice, AI photo checks, timers, installing, or saved data. Right now: ${bad.length ? bad.map(c => c.label + " — " + c.text).join(" ") : "every check is green ✅"}`;
}
$("#guardBtn").addEventListener("click", () => guardian.opened ? closeGuardian() : openGuardian());
$("#guardClose").addEventListener("click", closeGuardian);
$("#guardRecheck").addEventListener("click", () => {
  guardian.renderLog(); guardian.renderDiag();
  $("#guardFixMsg").textContent = "Health re-checked at " + new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" }) + ".";
});
$("#fixReload").addEventListener("click", () => location.reload());
$("#fixTimers").addEventListener("click", () => {
  if (state.timers.length && !confirm("Clear all running timers?")) return;
  state.timers = []; saveTimers(); renderTimers(); if (state.recipe) renderStep();
  toast("Timers cleared"); guardian.renderDiag(); $("#guardFixMsg").textContent = "All timers cleared.";
});
$("#fixRetry").addEventListener("click", () => {
  guardian.renderDiag();
  const msg = $("#guardFixMsg");
  if (navigator.onLine === false){ msg.textContent = "Still offline — nothing to retry yet. The app keeps working offline."; return; }
  if (typeof guardian.lastRetry === "function"){
    const retry = guardian.lastRetry; guardian.lastRetry = null;
    msg.textContent = "Online — retrying the last action that failed…"; retry();
  } else msg.textContent = "Online — connection looks fine. If a button failed earlier, try it again.";
});
$("#fixReset").addEventListener("click", () => {
  if (!confirm("Reset Saffron on this device? This deletes your pantry, ingredients, favourites, plan, shopping list, timers and imported recipes, then reloads. It can't be undone.")) return;
  try { Object.keys(localStorage).filter(k => k.startsWith("saffron_")).forEach(k => localStorage.removeItem(k)); } catch {}
  try { sessionStorage.removeItem("saffron_guardian"); } catch {}
  location.reload();
});
$("#guardAsk").addEventListener("click", async () => {
  const q = $("#guardQ").value.trim(), box = $("#guardAnswer");
  if (!q) return $("#guardQ").focus();
  box.classList.remove("hidden");
  const topic = GUARD_TOPICS.find(([, re]) => re.test(q));
  const key = topic ? topic[0] : "default";
  box.innerHTML = `<strong>Helper:</strong> ${esc(guardianAdvice(key))}`;
  box.scrollIntoView({ block: "nearest" });
  if (navigator.onLine === false || typeof askAI !== "function") return;
  const line = document.createElement("span"); line.className = "hint"; line.textContent = "Asking online AI for extra detail…";
  box.appendChild(line);
  const status = guardian.checks().filter(c => c.status !== "ok").map(c => `${c.label}: ${c.text}`).join(" ") || "all checks green";
  const reply = await askAI(`You are the runtime helper inside Saffron, an offline-first Indian cooking PWA (plain HTML/JS, no backend). Answer in at most 3 short sentences with practical steps. App health right now: connection ${navigator.onLine === false ? "offline" : "online"}; ${status}. User's problem: "${q}"`);
  line.textContent = reply ? `Online AI adds: ${reply}` : "Online AI didn't answer just now — the built-in answer above still applies.";
  box.scrollIntoView({ block: "nearest" });
});

// ---------- ingredients ----------
function whereFor(ing){
  const k = norm(ing);
  for (const key of Object.keys(WHERE)) if (k.includes(key) || key.includes(k)) return WHERE[key];
  if (/egg|milk|cheese|butter|paneer|chicken|curd|yogurt/.test(k)) return "fridge, dairy/meat shelf";
  if (/rice|dal|flour|pasta|lentil|bean|besan|coconut/.test(k)) return "pantry jars/tins";
  if (/onion|tomato|potato|garlic|ginger|carrot|spinach|peas|lemon|chilli|coriander|curry leaves/.test(k)) return "veggie basket or fridge veggie drawer";
  return "pantry / fridge — check the usual spot";
}
function renderChips(){
  const box = $("#chips"); box.innerHTML = "";
  if (!state.picked.size) box.innerHTML = '<p class="empty">No ingredients yet — add your first one above.</p>';
  for (const ing of [...state.picked].sort()){
    const d = document.createElement("span"); d.className = "picked";
    d.innerHTML = `${esc(ing)} <button aria-label="Remove ${esc(ing)}">✕</button>`;
    d.title = "Usually kept: " + whereFor(ing);
    d.querySelector("button").onclick = () => { state.picked.delete(ing); savePicked(); renderChips(); suggest(); };
    box.appendChild(d);
  }
  $("#heroCount").textContent = state.picked.size ? `${state.picked.size} picked` : "0 picked";
}
function addIng(raw){
  const v = norm(raw); if (!v) return;
  state.picked.add(v); $("#ingInput").value = ""; savePicked(); renderChips(); suggest();
}
$("#addIng").onclick = () => addIng($("#ingInput").value);
$("#ingInput").addEventListener("keydown", e => { if (e.key === "Enter"){ e.preventDefault(); addIng(e.target.value); } });
$("#quickChips").innerHTML = STAPLES.map(s => `<button type="button" class="chip" data-ing="${esc(s)}">${esc(s)}</button>`).join("");
$("#quickChips").addEventListener("click", e => { const b = e.target.closest("[data-ing]"); if (b) addIng(b.dataset.ing); });

$("#savePickedBtn").onclick = () => {
  if (!state.picked.size) return toast("Add a few ingredients first");
  const pantry = store.get("pantry", []);
  let added = 0;
  for (const name of state.picked){
    if (!pantry.some(p => p.name === name)){ pantry.push({ name, cat: guessCat(name), added: Date.now() }); added++; }
  }
  store.set("pantry", pantry); renderPantry(); toast(added ? `Saved ${added} item(s) to your pantry` : "Already in your pantry");
};

// ---------- photo (ingredient) + auto detect ----------
function downscale(file, max = 640){
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("read"));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("img"));
      img.onload = () => {
        const scale = Math.min(1, max / Math.max(img.width, img.height));
        const c = document.createElement("canvas");
        c.width = Math.round(img.width * scale); c.height = Math.round(img.height * scale);
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
        resolve({ dataUrl: c.toDataURL("image/jpeg", 0.8), preview: img.src });
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}
function parseIngredientList(text){
  return String(text || "").toLowerCase()
    .replace(/[`*_#•\-–—]/g, " ")
    .split(/[,\n;.]|\band\b/).map(s => s.replace(/^\s*\d+[\.\)]?\s*/, "").replace(/\b(some|fresh|a|an|the|there is|there are|i see|i can see|chopped|sliced)\b/g, " ").replace(/\s+/g, " ").trim())
    .filter(s => s.length >= 2 && s.length <= 28 && !/^(etc|list|ingredients|here|photo|image)/.test(s))
    .slice(0, 12);
}
async function detectFromPhoto(dataUrl){
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), 18000);
  try {
    const res = await fetch("https://text.pollinations.ai/openai", {
      method: "POST", headers: { "Content-Type": "application/json" }, signal: ctrl.signal,
      body: JSON.stringify({ model: "openai", messages: [{ role: "user", content: [
        { type: "text", text: "Look at this photo of cooking ingredients. Reply with ONLY a comma-separated list of the visible food ingredients, lowercase, no sentences, no quantities. Maximum 10 items." },
        { type: "image_url", image_url: { url: dataUrl } }
      ] }] })
    });
    clearTimeout(t);
    if (!res.ok) return null;
    const data = await res.json();
    const items = parseIngredientList(data?.choices?.[0]?.message?.content || "");
    return items.length ? items : null;
  } catch { clearTimeout(t); return null; }
}
$("#ingPhoto").addEventListener("change", async e => {
  const f = e.target.files?.[0]; if (!f) return;
  try {
    const { dataUrl, preview } = await downscale(f);
    state.ingPhotoData = dataUrl;
    $("#ingPhotoImg").src = preview; $("#photoPreview").classList.remove("hidden");
    $("#photoName").textContent = `Got your photo (${f.name || "camera"}). Tap “Detect” for a guess, or add items by hand below.`;
    $("#detectMsg").textContent = "";
  } catch { toast("Couldn't read that image — try another photo"); }
});
$("#detectBtn").onclick = async () => {
  if (!state.ingPhotoData) return;
  const msg = $("#detectMsg"); msg.textContent = " Looking at your photo…";
  const items = await detectFromPhoto(state.ingPhotoData);
  if (!items){ msg.textContent = " Couldn't read the photo right now — tap or type what you see below."; return; }
  items.forEach(addIng); msg.textContent = ` Added: ${items.join(", ")}`;
};

// ---------- voice input for ingredients ----------
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
if (SR) $("#voiceIng").classList.remove("hidden");
$("#voiceIng").onclick = () => {
  if (!SR) return;
  const r = new SR(); r.lang = "en-IN"; r.interimResults = false;
  $("#voiceIng").textContent = "🎤 Listening…";
  r.onresult = e => {
    const said = e.results[0][0].transcript.toLowerCase();
    said.split(/,|\band\b/).map(s => s.trim()).filter(Boolean).forEach(addIng);
    toast("Added: " + said);
  };
  r.onerror = () => toast("Didn't catch that — try again");
  r.onend = () => { $("#voiceIng").textContent = "🎤 Speak"; };
  try { r.start(); } catch { $("#voiceIng").textContent = "🎤 Speak"; }
};

// ---------- cooking level tips ----------
const LEVEL_NAME = { "1": "New to cooking", "2": "I cook sometimes", "3": "Confident cook" };
function skillTipFor(title, body, level){
  if (String(level) !== "1") return "";
  const t = (title + " " + body).toLowerCase();
  if (/chop|cut|slice|dice|crumb|peel|grate/.test(t)) return "Beginner tip: cut everything before you turn on the heat — cooking moves fast once the pan is hot.";
  if (/boil|simmer|blanch|steam/.test(t)) return "Beginner tip: use a bigger pot than you think and turn the heat down once it bubbles so it doesn't boil over.";
  if (/fry|sauté|sear|brown|heat|oil|butter/.test(t)) return "Beginner tip: keep the heat medium unless told otherwise. If oil starts smoking, pull the pan off the heat for a moment.";
  if (/serve|rest|finish|plate/.test(t)) return "Beginner tip: taste before serving and adjust salt or lemon — it's the easiest way to make food taste like a cook made it.";
  return "Beginner tip: read the whole step first, then do it — it's simpler than it looks.";
}

// ---------- step illustrations ----------
const ART = {
  knife: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="44" width="48" height="10" rx="4"/><path d="M16 20 L44 13 L47 25 L20 35 Z"/><path d="M44 13 L53 11"/></svg>`,
  pan: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="26" cy="34" r="16"/><path d="M42 28 L58 19"/><path d="M18 25 q4 -7 11 -6"/></svg>`,
  pot: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M14 27 h36 v15 a8 8 0 0 1 -8 8 h-20 a8 8 0 0 1 -8 -8 z"/><path d="M8 29 h6 M50 29 h6"/><path d="M24 17 q2 4 0 7 M32 15 q2 4 0 7 M40 17 q2 4 0 7"/></svg>`,
  bowl: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M10 28 h44 a22 22 0 0 1 -44 0 z"/><path d="M22 50 h20"/></svg>`,
  plate: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="32" cy="32" r="22"/><circle cx="32" cy="32" r="12"/></svg>`,
  clock: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="32" cy="32" r="22"/><path d="M32 20 v12 l8 6"/></svg>`
};
function stepArtFor(title, body){
  const t = (title + " " + body).toLowerCase();
  if (/chop|cut|slice|dice|crumb|blend|whisk|mix|beat|knead|mash|marry|fold/.test(t)) return ["knife", "Prep & cutting"];
  if (/boil|simmer|blanch|steam|dum|cover/.test(t)) return ["pot", "Pot on the stove"];
  if (/serve|plate|rest|finish|cheese &|toast the pav/.test(t)) return ["plate", "Time to plate up"];
  if (/minute|timer|wait|soak|cool/.test(t)) return ["clock", "Give it time"];
  return ["pan", "Pan on medium heat"];
}

// ---------- amounts & scaling ----------
function niceNum(n){
  if (n >= 10) return String(Math.round(n));
  const r = Math.round(n * 4) / 4;
  if (r === 0.25) return "¼"; if (r === 0.5) return "½"; if (r === 0.75) return "¾";
  return String(Number(r.toFixed(2)));
}
function scaleText(text, factor){
  if (!text || factor === 1) return text;
  return String(text).replace(/(\d+(?:\.\d+)?)(?:\s*[–-]\s*(\d+(?:\.\d+)?))?(\s*)(g|ml|cups?|tbsp|tsp|cloves?|tins?|big handfuls?|handfuls?|medium|large|small|pieces?|eggs?|slices?|wedges?|sprigs?)\b/gi,
    (m, a, b, sp, u) => (b ? `${niceNum(parseFloat(a) * factor)}–${niceNum(parseFloat(b) * factor)}` : niceNum(parseFloat(a) * factor)) + sp + u);
}
function scaledAmount(need, servings){
  const base = AMOUNT[need]; if (!base) return "";
  const s = Number(servings || 2);
  return ` For ${s} people: ${scaleText(base, s / 2)}.`;
}

// ---------- matching & recipe cards ----------
function mySwapsFor(missing){ return missing.map(m => SWAPS[m] || "a close swap").join(", "); }
function matches(){
  const p = prefs();
  const mine = chosenState();
  const myInfo = STATES[mine];
  return RECIPES.map(r => {
    const have = r.need.filter(n => [...state.picked].some(x => x.includes(n) || n.includes(x)));
    const missing = r.need.filter(n => !have.includes(n));
    let score = have.length * 2 - missing.length;
    if (p.diet === "veg" && r.veg === false) score -= 99;
    if (p.diet === "vegan" && (r.veg === false || /paneer|cheese|egg|milk|butter|chicken|curd|coconut milk/.test(" " + r.need.join(" ") + " "))) score -= 99;
    if (Number(p.time) < r.time) score -= 3;
    if (p.spice !== r.spice) score -= (p.spice === "mild" && r.spice === "hot") ? 2 : 0.5;
    const lvl = Number(p.level || 2);
    if (r.level > lvl) score -= (r.level - lvl) * 3;
    if (myInfo){
      if (r.states.includes(mine)) score += 6;
      else if (r.region === myInfo.region) score += 2;
    }
    if (state.filterTag === "fav" && !isFav(r.id)) score -= 99;
    else if (state.filterTag === "mystate" && !r.states.includes(mine)) score -= 99;
    else if (state.filterTag !== "all" && state.filterTag !== "fav" && state.filterTag !== "mystate" && !r.tags.includes(state.filterTag) && r.region !== state.filterTag) score -= 99;
    return { ...r, have, missing, score };
  }).filter(r => r.score > -50)
    .filter(r => p.flex === "strict" ? r.missing.length === 0 : true)
    .sort((a, b) => b.score - a.score);
}
const isFav = id => (store.get("favs", []) || []).includes(id);

function renderTagFilters(){
  const mine = chosenState();
  const tags = [["all","All"],["fav","💛 Favourites"]];
  if (mine) tags.push(["mystate","🏠 " + mine]);
  tags.push(["high-protein","High protein"],["one-pan","One-pan"],["budget","Budget"],["quick","Quick"],["South","South Indian"],["North","North Indian"],["West","West Indian"],["East","East Indian"]);
  $("#tagFilters").innerHTML = tags.map(([v, l]) => `<button type="button" class="tagchip" data-tag="${esc(v)}" aria-pressed="${state.filterTag === v}">${esc(l)}</button>`).join("");
  $$("#tagFilters .tagchip").forEach(b => b.onclick = () => { state.filterTag = b.dataset.tag; renderTagFilters(); suggest(); });
}

function suggest(){
  renderOrderPanel();
  const grid = $("#recipeGrid"); const p = prefs();
  const list = matches();
  $("#heroRecipes").textContent = state.picked.size ? `${list.length} match${list.length === 1 ? "" : "es"}` : "—";
  if (!state.picked.size){
    grid.innerHTML = p.flex === "strict"
      ? '<p class="empty">With “only make what I have” on, add your ingredients first — or switch to “Suggest swaps”.</p>'
      : '<p class="empty">Add ingredients above and Saffron will match recipes to them.</p>';
    return;
  }
  if (!list.length){
    grid.innerHTML = `<p class="empty">${state.filterTag === "fav" ? "No favourites match yet — tap the ♡ on a recipe card to save it." : "Nothing matches with those filters yet — try “All”, a different filter, or add a staple like onion or rice."}</p>`;
    return;
  }
  const mine = chosenState();
  const lvl = Number(p.level || 2);
  const lvlName = {1:"Easy",2:"Medium",3:"Ambitious"};
  $("#recipeHint").textContent = `Matched to ${[...state.picked].slice(0, 4).join(", ")}${state.picked.size > 4 ? "…" : ""} · ${p.servings || 2} serving(s) · ${p.spice} spice${mine ? " · " + mine : ""} · ${LEVEL_NAME[String(lvl)]}`;
  grid.innerHTML = list.map(r => {
    const home = mine && r.states.includes(mine);
    const near = mine && !home && r.region === STATES[mine]?.region;
    const fav = isFav(r.id);
    return `<article class="recipe">
      <div class="art">${r.emoji}
        <button class="fav-btn" data-fav="${r.id}" aria-pressed="${fav}" aria-label="Favourite ${esc(r.name)}" title="Favourite">${fav ? "💛" : "♡"}</button>
      </div>
      <div class="body">
        <h3>${esc(r.name)}</h3>
        <p class="meta">⏱ ~${r.time} min · ${r.veg ? "vegetarian" : "non-veg"} · ${r.spice}</p>
        <p><span class="level-pill">${lvlName[r.level]}${r.level > lvl ? " · above your level" : ""}</span>${r.states.length ? `<span class="tag-pill">${home ? "🏠 " + esc(mine) : esc(r.states[0]) + (r.states.length > 1 ? " +" + (r.states.length - 1) : "")}</span>` : ""}${near ? `<span class="tag-pill">Nearby: ${esc(r.region)}</span>` : ""}${r.tags.slice(0, 2).map(t => `<span class="tag-pill">${t === "high-protein" ? "High protein" : t === "one-pan" ? "One-pan" : t === "budget" ? "Budget" : "Quick"}</span>`).join("")}</p>
        <p class="have">You have: ${esc(r.have.join(", ") || "—")}</p>
        ${r.missing.length ? `<p class="missing">Missing: ${esc(r.missing.map(m => p.flex === "strict" ? m : `${m} (try ${SWAPS[m] || "a close cousin"})`).join(", "))}</p>` : '<p class="have">✓ Everything needed is in your list</p>'}
        ${home ? `<p class="have">✨ A dish from your state</p>` : ""}
        ${r.source ? `<p class="have">📖 ${esc(r.source.title || "Added source")}${r.source.license ? " · " + esc(r.source.license) : ""}${r.source.url ? ` · <a href="${esc(r.source.url)}" target="_blank" rel="noopener">link</a>` : ""}</p>` : ""}
        <div class="card-actions">
          <button class="cta small" data-cook="${r.id}">Cook this →</button>
          ${r.missing.length ? `<button class="secondary small" data-shop="${r.id}">🛒 Add missing</button>` : ""}
        </div>
      </div>
    </article>`;
  }).join("");
  grid.querySelectorAll("[data-cook]").forEach(b => b.onclick = () => startCook(b.dataset.cook));
  grid.querySelectorAll("[data-fav]").forEach(b => b.onclick = () => toggleFav(b.dataset.fav));
  grid.querySelectorAll("[data-shop]").forEach(b => b.onclick = () => {
    const r = RECIPES.find(x => x.id === b.dataset.shop); if (r) addToShopping(r.missing.filter(n => !state.picked.has(n)), r.name);
  });
}
function toggleFav(id){
  const favs = store.get("favs", []);
  const i = favs.indexOf(id);
  if (i >= 0) favs.splice(i, 1); else favs.push(id);
  store.set("favs", favs); suggest(); renderKitchen(); toast(i >= 0 ? "Removed from favourites" : "Saved to favourites 💛");
}

$("#qForm").addEventListener("change", e => {
  if (e.target.id === "stateSel"){
    store.set("state", e.target.value);
    const info = STATES[e.target.value];
    $("#stateCuisine").textContent = info ? `Highlighting ${info.cuisine} cuisine from ${e.target.value} (${info.region} India).` : "Pick your state and Saffron will highlight your state's cuisine.";
    renderTagFilters(); renderLibrary();
  }
  suggest();
});

// ---------- cooking ----------
function startCook(id){
  state.recipe = RECIPES.find(r => r.id === id); state.step = 0; state.finished = false; state.rating = 0;
  if (!state.recipe) return;
  $("#cookPanel").classList.remove("hidden");
  $("#cookSub").textContent = `~${state.recipe.time} min · ${state.recipe.spice} spice · ${LEVEL_NAME[String(prefs().level || 2)]}`;
  $("#allSteps").innerHTML = state.recipe.steps.map(s => `<li><strong>${esc(s[0])}</strong> — ${esc(s[1])}</li>`).join("");
  $("#finishBox").classList.add("hidden");
  syncServingsUI();
  renderStep();
  keepAwake(state.keepAwakeOn && "wakeLock" in navigator);
  $("#cookPanel").scrollIntoView({ behavior: "smooth" });
}
function syncServingsUI(){ $("#srvCount").textContent = prefs().servings || 2; }
function currentServings(){ return Number(prefs().servings || 2); }
function setServings(n){
  n = Math.max(1, Math.min(12, n));
  const name = n <= 6 && ["1","2","4","6"].includes(String(n)) ? String(n) : null;
  const radios = $$('input[name="servings"]');
  const custom = radios.find(r => r.value === String(n));
  if (custom) custom.checked = true;
  else {
    // keep the closest preset highlighted but remember the exact number
    radios.forEach(r => r.checked = r.value === "2");
    state.customServings = n;
  }
  if (custom) state.customServings = null;
  syncServingsUI(); renderStep(); suggest();
}
function servingsNow(){ return state.customServings || currentServings(); }

function stepWhere(step, recipe){
  const hay = (step[1] + " " + step[0]).toLowerCase();
  const hits = recipe.need.filter(n => hay.includes(n.split(" ")[0]));
  if (!hits.length) return "";
  const s = servingsNow();
  return `<strong>Where to find it:</strong> ${hits.map(h => `${esc(h)} — ${whereFor(h)}`).join(" · ")}${scaledAmount(hits[0], s)}`;
}
function renderWhereList(){
  const r = state.recipe; if (!r) return;
  const s = servingsNow();
  $("#whereList").innerHTML = r.need.map(n => {
    const owned = [...state.picked].some(x => x.includes(n) || n.includes(x));
    return `<li><strong>${esc(n)}</strong> — ${owned ? "you've got it ✓" : "missing: try " + esc(SWAPS[n] || "a swap")} · usually in: ${esc(whereFor(n))}${scaledAmount(n, s)}</li>`;
  }).join("");
}

function renderStep(){
  const r = state.recipe; if (!r) return;
  const s = r.steps[state.step];
  const p = prefs();
  const factor = servingsNow() / 2;
  $("#cookTitle").textContent = `${r.emoji} ${r.name}`;
  $("#cookSub").textContent = `~${r.time} min · ${p.spice} spice · ${LEVEL_NAME[String(p.level || 2)]}`;
  $("#progressBar").style.width = `${(state.step + 1) / r.steps.length * 100}%`;
  $("#stepCount").textContent = `Step ${state.step + 1} of ${r.steps.length}`;
  const [artKey, artCap] = stepArtFor(s[0], s[1]);
  $("#stepArt").innerHTML = `${ART[artKey]}<span>${artCap}</span>`;
  $("#currentStepTitle").textContent = s[0];
  $("#currentStepBody").textContent = scaleText(s[1], factor);
  $("#srvNote").textContent = factor === 1 ? "written for 2" : `scaled ×${factor}`;
  const tip = skillTipFor(s[0], s[1], p.level);
  const tipBox = $("#skillTip");
  tipBox.textContent = tip; tipBox.classList.toggle("hidden", !tip);
  $("#currentStepWhere").innerHTML = stepWhere(s, r) || `<strong>Where to find it:</strong> everything for this step is already in play — pan, spatula and your ${r.emoji} recipe are right here.`;
  renderWhereList();
  const mins = stepMinutes(s[0], s[1]);
  const stepActive = state.timers.find(t => t.recipe === r.id && t.step === state.step);
  $("#timerBtn").disabled = mins == null;
  $("#timerBtn").textContent = mins == null ? "No timer needed" : stepActive ? "Timer running for this step" : `Start ${mins}-min timer for this step`;
  $("#timerHint").textContent = mins != null ? "Timers keep running even when you switch steps." : "";
  $("#timerPlus").classList.toggle("hidden", !state.timers.length);
  $("#prevStep").disabled = state.step === 0;
  $("#nextStep").textContent = state.step === r.steps.length - 1 ? (state.finished ? "Back to recipes ↑" : "Finish — you're done! 🎉") : "Next step →";
  $("#skillTip").classList.toggle("hidden", !tip);
  $("#srvCount").textContent = servingsNow();
  renderTimers();
  renderOrderPanel();
  if (state.voiceOn && speakSupported()) speakStep();
  $("#heroStep").textContent = `Step ${state.step + 1}: ${s[0]}`;
  if (state.finished) showFinish();
}
function stepMinutes(title, body){
  const m = (title + " " + body).match(/(\d+)\s*(?:-|–|to)?\s*(\d+)?\s*minutes/);
  if (m) return Number(m[2] || m[1]);
  const m2 = (title + " " + body).match(/(\d+)\s*seconds/);
  return m2 ? Math.max(0.5, Math.round(Number(m2[1]) / 60 * 10) / 10) : null;
}
function showFinish(){
  const r = state.recipe;
  $("#finishBox").classList.remove("hidden");
  $("#finishText").textContent = `${r.name} is ready. Plate it, taste, adjust salt/lemon, and take that hero photo.`;
  $("#stars").innerHTML = [1,2,3,4,5].map(n => `<button type="button" class="star" data-star="${n}" aria-pressed="${state.rating === n}" aria-label="${n} star${n > 1 ? "s" : ""}">★</button>`).join("");
  $$("#stars .star").forEach(b => b.onclick = () => { state.rating = Number(b.dataset.star); showFinish(); });
  $("#finishMsg").textContent = "";
}
$("#finishSave").onclick = () => {
  if (!state.recipe) return;
  const hist = store.get("history", []);
  hist.unshift({ id: state.recipe.id, at: Date.now(), rating: state.rating || null });
  store.set("history", hist.slice(0, 30));
  renderKitchen();
  $("#finishMsg").textContent = state.rating ? " Saved with your rating ✓" : " Saved to your history ✓";
  toast("Added to your recently cooked");
};
$("#srvMinus").onclick = () => setServings(servingsNow() - 1);
$("#srvPlus").onclick = () => setServings(servingsNow() + 1);
$("#prevStep").onclick = () => { if (state.step > 0){ state.step--; state.finished = false; $("#finishBox").classList.add("hidden"); renderStep(); } };
$("#nextStep").onclick = () => {
  if (state.finished){ $("#recipes").scrollIntoView({ behavior: "smooth" }); return; }
  if (state.step < state.recipe.steps.length - 1){ state.step++; renderStep(); }
  else { state.finished = true; renderStep(); $("#finishBox").scrollIntoView({ behavior: "smooth", block: "center" }); }
};

// ---------- timers (multiple, survive reloads) ----------
function saveTimers(){ store.set("timers", state.timers); }
function fmt(sec){ sec = Math.max(0, Math.ceil(sec)); return `${String(Math.floor(sec / 60)).padStart(2, "0")}:${String(sec % 60).padStart(2, "0")}`; }
function renderTimers(){
  const list = $("#timerList");
  if (!state.timers.length){
    list.innerHTML = "";
    const stepMins = state.recipe ? stepMinutes(state.recipe.steps[state.step][0], state.recipe.steps[state.step][1]) : null;
    $("#timerDisplay").textContent = stepMins != null ? fmt(stepMins * 60) : "00:00";
    $("#timerPlus").classList.add("hidden");
    return;
  }
  state.timers.sort((a, b) => a.end - b.end);
  list.innerHTML = state.timers.map(t => `<span class="timer-pill">${esc(t.label)} <strong data-end="${t.end}">${fmt((t.end - Date.now()) / 1000)}</strong><button type="button" data-tplus="${t.id}">+1</button><button type="button" class="off" data-tdel="${t.id}" aria-label="Cancel timer">✕</button></span>`).join("");
  $("#timerDisplay").textContent = fmt((state.timers[0].end - Date.now()) / 1000);
  $("#timerPlus").classList.remove("hidden");
  list.querySelectorAll("[data-tdel]").forEach(b => b.onclick = () => { state.timers = state.timers.filter(t => t.id !== b.dataset.tdel); saveTimers(); if (state.recipe) renderStep(); });
  list.querySelectorAll("[data-tplus]").forEach(b => b.onclick = () => { const t = state.timers.find(x => x.id === b.dataset.tplus); if (t){ t.end += 60000; saveTimers(); renderTimers(); } });
}
function tickTimers(){
  const now = Date.now();
  const done = state.timers.filter(t => t.end <= now);
  if (done.length){
    state.timers = state.timers.filter(t => t.end > now);
    saveTimers(); renderTimers();
    done.forEach(t => timerDone(t));
  } else if (state.timers.length){
    $$("#timerList strong[data-end]").forEach(el => { el.textContent = fmt((Number(el.dataset.end) - now) / 1000); });
    $("#timerDisplay").textContent = fmt((state.timers[0].end - now) / 1000);
  }
}
setInterval(tickTimers, 500);

function beep(){
  try {
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    const ctx = beep.ctx || (beep.ctx = new AC());
    if (ctx.state === "suspended") ctx.resume();
    [0, 0.28, 0.56].forEach((offset, i) => {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = "sine"; o.frequency.value = i === 2 ? 1046 : 880;
      g.gain.setValueAtTime(0.0001, ctx.currentTime + offset);
      g.gain.exponentialRampToValueAtTime(0.35, ctx.currentTime + offset + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + offset + 0.22);
      o.connect(g).connect(ctx.destination); o.start(ctx.currentTime + offset); o.stop(ctx.currentTime + offset + 0.24);
    });
  } catch {}
}
function timerDone(t){
  toast(`⏰ Timer done: ${t.label}`, 6000); beep();
  if (navigator.vibrate) navigator.vibrate([250, 120, 250, 120, 250]);
  try { if ("Notification" in window && Notification.permission === "granted") new Notification("Saffron timer done", { body: t.label }); } catch {}
  const el = $("#timerHint"); if (el) el.textContent = `⏰ Time's up for “${t.label}” — check the pan, then Next step.`;
}
function startTimer(mins, label){
  const r = state.recipe;
  const t = { id: "t" + Date.now() + Math.random().toString(36).slice(2, 6), label, end: Date.now() + mins * 60000, recipe: r?.id, step: state.step };
  state.timers.push(t); saveTimers();
  if ("Notification" in window && Notification.permission === "default"){ try { Notification.requestPermission(); } catch {} }
  try { const AC = window.AudioContext || window.webkitAudioContext; if (AC && !beep.ctx) beep.ctx = new AC(); } catch {}
  renderTimers(); return t;
}
$("#timerBtn").onclick = () => {
  if (!state.recipe || $("#timerBtn").disabled) return;
  const s = state.recipe.steps[state.step];
  if (state.timers.some(t => t.recipe === state.recipe.id && t.step === state.step)) return toast("A timer is already running for this step");
  const mins = stepMinutes(s[0], s[1]);
  startTimer(mins, `Step ${state.step + 1}: ${s[0]}`);
  toast(`Timer started for ${mins} min`);
  if (state.recipe) renderStep();
};
$("#timerPlus").onclick = () => {
  if (!state.timers.length) return;
  state.timers.sort((a, b) => a.end - b.end);
  state.timers[0].end += 60000; saveTimers(); renderTimers(); toast("Added 1 minute");
};

// ---------- finish & speak step (voice read-aloud / hands-free) ----------
const speakSupported = () => "speechSynthesis" in window;
function speakStep(){
  if (!speakSupported() || !state.recipe) return;
  const s = state.recipe.steps[state.step];
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(`Step ${state.step + 1}. ${s[0]}. ${scaleText(s[1], servingsNow() / 2)}`);
    u.lang = "en-IN"; u.rate = 0.98;
    window.speechSynthesis.speak(u);
  } catch {}
}
if (speakSupported()){
  $("#readStep").classList.remove("hidden");
  $("#readStep").onclick = () => { state.voiceOn = !state.voiceOn; $("#readStep").textContent = state.voiceOn ? "🔊 Reading aloud: on" : "🔊 Read step"; if (state.voiceOn) speakStep(); else try { window.speechSynthesis.cancel(); } catch {} };
}
if (SR){
  $("#voiceCmd").classList.remove("hidden");
  $("#voiceCmd").onclick = () => {
    if (state.listening){ state.listening = false; try { state.recog?.stop(); } catch {} $("#voiceCmd").textContent = "🎙 Hands-free"; return; }
    state.listening = true; $("#voiceCmd").textContent = "🎙 Listening… say “next”";
    const start = () => {
      const r = new SR(); state.recog = r; r.lang = "en-IN"; r.continuous = true; r.interimResults = false;
      r.onresult = e => {
        const t = e.results[e.results.length - 1][0].transcript.toLowerCase();
        if (/\b(next|forward|aage|done|ok)\b/.test(t) && $("#nextStep")) $("#nextStep").click();
        else if (/\b(back|previous|pichla)\b/.test(t) && $("#prevStep")) $("#prevStep").click();
        else if (/\b(repeat|again|read)\b/.test(t)) speakStep();
        else if (/\b(timer|start timer)\b/.test(t) && $("#timerBtn")) $("#timerBtn").click();
        else if (/\b(stop|pause)\b/.test(t)){ state.listening = false; try { r.stop(); } catch {} $("#voiceCmd").textContent = "🎙 Hands-free"; }
      };
      r.onend = () => { if (state.listening){ try { start(); } catch {} } };
      r.onerror = () => { state.listening = false; $("#voiceCmd").textContent = "🎙 Hands-free"; };
      try { r.start(); } catch {}
    };
    start();
  };
}

// ---------- keep screen on ----------
async function keepAwake(on){
  if (!("wakeLock" in navigator)) return;
  try {
    if (on){
      state.wakeLock = await navigator.wakeLock.request("screen");
      state.wakeLock.addEventListener("release", () => { state.wakeLock = null; });
    } else if (state.wakeLock){ await state.wakeLock.release(); state.wakeLock = null; }
  } catch {}
  const b = $("#keepAwake");
  if (b){ b.setAttribute("aria-pressed", String(!!state.wakeLock)); b.textContent = state.wakeLock ? "💡 Screen stays on" : "💡 Keep screen on"; }
}
if ("wakeLock" in navigator){
  $("#keepAwake").classList.remove("hidden");
  $("#keepAwake").setAttribute("aria-pressed", "true");
  $("#keepAwake").textContent = "💡 Screen stays on";
  $("#keepAwake").onclick = () => { state.keepAwakeOn = !state.wakeLock; keepAwake(state.keepAwakeOn); toast(state.keepAwakeOn ? "Screen will stay awake while you cook" : "Screen can sleep normally"); };
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible" && state.recipe && state.keepAwakeOn && !state.wakeLock) keepAwake(true); });
}

// ---------- online AI helper (free Pollinations endpoint; falls back offline) ----------
const aiOnline = () => navigator.onLine !== false;
function setAiStatus(){
  const el = $("#aiStatus"); if (!el) return;
  el.textContent = aiOnline()
    ? "🌐 Online: AI can look at your photo and answer questions. Amount questions still use Saffron's exact built-in guides first."
    : "📴 Offline: built-in guides and manual ingredient tapping still work. AI answers return when you reconnect.";
}
window.addEventListener("online", () => { setAiStatus(); if (guardian.opened) guardian.renderDiag(); toast("Back online — AI help is available again"); });
window.addEventListener("offline", () => { setAiStatus(); if (guardian.opened) guardian.renderDiag(); toast("You're offline — built-in guides still work"); });
async function askAI(content, timeout = 18000){
  if (!aiOnline()) return null;
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), timeout);
  try {
    const res = await fetch("https://text.pollinations.ai/openai", {
      method: "POST", headers: { "Content-Type": "application/json" }, signal: ctrl.signal,
      body: JSON.stringify({ model: "openai", messages: [{ role: "user", content }] })
    });
    clearTimeout(t);
    if (!res.ok){
      guardian.add("service", "Online AI didn't answer", `The free AI service replied with an error (${res.status}). Built-in guides are being used instead.`);
      return null;
    }
    const data = await res.json();
    const text = data?.choices?.[0]?.message?.content;
    if (!(typeof text === "string" && text.trim())){
      guardian.add("service", "Online AI sent an empty reply", "Built-in guides are being used instead.");
      return null;
    }
    return text.trim().slice(0, 1400);
  } catch (err){
    clearTimeout(t);
    guardian.add("service", "Online AI couldn't be reached", (err && err.name === "AbortError") ? "It took longer than 18 seconds to reply. Built-in guides are being used instead." : "The request failed (network or service blocked). Built-in guides are being used instead.");
    return null;
  }
}

// ---------- mid-cook photo check (built-in amounts first, AI when online) ----------
$("#checkPhoto").addEventListener("change", async e => {
  const f = e.target.files?.[0]; if (!f) return;
  try {
    const { dataUrl, preview } = await downscale(f);
    state.checkPhotoData = dataUrl;
    const img = $("#checkImg"); img.src = preview; img.classList.remove("hidden");
  } catch { toast("Couldn't read that image"); }
});
$("#checkBtn").onclick = async () => {
  const q = norm($("#checkQ").value || "enough");
  const ans = $("#checkAnswer"); ans.classList.remove("hidden");
  const found = Object.keys(AMOUNT).find(k => q.includes(k)) || Object.keys(WHERE).find(k => q.includes(k));
  const s = servingsNow();
  const recipe = state.recipe;
  const stepText = recipe ? recipe.steps[state.step][1] : "";
  let text;
  if (/enough|much|quantity|amount/.test(q) && found){
    text = `<strong>For “${found}”, ${s} serving(s):</strong> ${scaleText(AMOUNT[found] || "a small handful", s / 2)}<br>From your photo: compare against a normal handful / the pan surface — if it's roughly that spread, you're good. If your photo shows much less, add a bit more; too much, hold some back (you can always add, never take out).`;
  } else if (/done|ready|cooked|soft|burn/.test(q)){
    text = `<strong>Quick doneness check:</strong> look for the cue in the current step (“${esc(stepText)}”). Colour + texture beats the clock: golden edges, no raw shine, and it should yield easily to a spatula. Taste a tiny bite — that's the honest test.`;
  } else if (found){
    text = `<strong>${esc(found)}:</strong> usually kept ${whereFor(found)}. Amount for ${s} serving(s): ${AMOUNT[found] || "a small handful"}.`;
  } else {
    text = `Here's the reliable test: use the step cue — “${esc(stepText || "follow the step text")}” — plus taste. Tell me the ingredient in your question (e.g. “is this much garlic enough?”) and I'll give the exact amount.`;
  }
  // Online + free-form question (or a photo to look at): try the AI first when built-in can't answer precisely
  const wantsAI = aiOnline() && (state.checkPhotoData || !(found && /enough|much|quantity|amount/.test(q)));
  if (wantsAI){
    ans.innerHTML = "<span class=\"hint\">Thinking…</span>";
    const prompt = `You are Saffron, a friendly Indian home-cooking coach. Answer in at most 3 short sentences. ` +
      (recipe ? `The user is cooking "${recipe.name}", step ${state.step + 1}: "${stepText}". Amounts are for ${s} serving(s). ` : "") +
      `Question: "${$("#checkQ").value.trim() || "Is this enough?"}". ` +
      (state.checkPhotoData ? "A photo of their cooking progress is attached — use what you can see in it. " : "No photo is attached. ") +
      "If you are unsure what is in the photo, say so instead of guessing. Prefer practical cues like colour, texture and sound.";
    const content = state.checkPhotoData
      ? [{ type: "text", text: prompt }, { type: "image_url", image_url: { url: state.checkPhotoData } }]
      : prompt;
    const reply = await askAI(content);
    if (reply){
      ans.innerHTML = `<strong>AI:</strong> ${esc(reply)}<br><span class="hint">AI answer — double-check against the step cue and your own taste.</span>`;
      return;
    }
    ans.innerHTML = text + `<br><span class="hint">Online AI didn't answer just now, so here's the built-in guide.</span>`;
    return;
  }
  ans.innerHTML = text + (aiOnline() ? "" : `<br><span class="hint">Offline — built-in guide shown.</span>`);
};

// ---------- order the missing ingredients / eat out ----------
const BRANDS = {
  paneer:"Amul / Milma or a local dairy", butter:"Amul", cheese:"Amul / Britannia", milk:"Amul / Nandini / Aavin (regional)",
  curd:"Amul or local dairy", flour:"Aashirvaad / Pillsbury", rice:"India Gate / Daawat", "dal / lentils":"Tata Sampann or local mill",
  besan:"Rajdhani or local mill", oil:"Fortune / Saffola", "coconut milk":"Real / Dabur", coconut:"local produce or dry coconut",
  bread:"Britannia / Modern", pasta:"Presto / Weikfield", chicken:"fresh from a licensed local butcher", egg:"local poultry brand",
  tomato:"local produce", onion:"local produce", potato:"local produce", garlic:"local produce", ginger:"local produce",
  chilli:"local produce", coriander:"local produce", spinach:"local produce", carrot:"local produce", peas:"frozen or fresh",
  lemon:"local produce", "curry leaves":"local produce or freezer pack", "mustard seeds":"local spice brand"
};
function orderQty(need, s){ return AMOUNT[need] ? scaleText(AMOUNT[need], s / 2) : "as needed"; }
function renderOrderPanel(){
  const list = $("#orderList"), hint = $("#orderHint");
  if (!list) return;
  if (!state.recipe){
    hint.textContent = "Open a recipe and Saffron lists what's missing with quantities for your servings, and can look up nearby restaurants from OpenStreetMap.";
    list.innerHTML = '<li><span class="empty">No recipe open yet — pick one from the suggestions above.</span></li>';
    return;
  }
  const r = state.recipe, s = servingsNow();
  const missing = r.need.filter(n => ![...state.picked].some(x => x.includes(n) || n.includes(x)));
  $("#orderHint").textContent = `${r.name} · ${s} serving(s). Only missing items are listed — things you already have are skipped.`;
  if (!missing.length){ list.innerHTML = '<li><span>✓ You already have every ingredient for this recipe — nothing to order.</span></li>'; return; }
  list.innerHTML = missing.map(n => `<li><span><strong>${esc(n)}</strong><br><span class="brand">Common brands: ${esc(BRANDS[n] || "any good local brand")}</span></span><span class="qty">${esc(orderQty(n, s))}</span></li>`).join("");
}
function orderListText(){
  if (!state.recipe) return "";
  const r = state.recipe, s = servingsNow();
  const missing = r.need.filter(n => ![...state.picked].some(x => x.includes(n) || n.includes(x)));
  return `Saffron order list — ${r.name} (${s} serving(s)):\n` + (missing.length
    ? missing.map(n => `- ${n} — ${orderQty(n, s)}${BRANDS[n] ? ` (e.g. ${BRANDS[n]})` : ""}`).join("\n")
    : "- Nothing missing") + `\nCheck Blinkit for prices, stock and delivery in your area.`;
}
$("#orderCopy") && ($("#orderCopy").onclick = async () => {
  if (!state.recipe) return toast("Open a recipe first");
  const text = orderListText();
  try { await navigator.clipboard.writeText(text); toast("Order list copied — paste into Blinkit or your notes app"); }
  catch { toast("Copy isn't available here — read the list on screen instead"); }
});
function hav(lat1, lon1, lat2, lon2){
  const R = 6371, dLat = (lat2 - lat1) * Math.PI / 180, dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}
$("#nearBtn") && ($("#nearBtn").onclick = () => {
  const box = $("#nearList");
  if (!("geolocation" in navigator)){ box.innerHTML = '<p class="hint">Location is not available in this browser.</p>'; return; }
  if (!aiOnline()){ box.innerHTML = '<p class="hint">You are offline — nearby lookup needs a connection. Swiggy, Zomato and OpenStreetMap links still work when you reconnect.</p>'; return; }
  box.innerHTML = '<p class="hint">Getting your location…</p>';
  navigator.geolocation.getCurrentPosition(async pos => {
    const lat = pos.coords.latitude, lon = pos.coords.longitude;
    const osm = $("#osmLink"); if (osm) osm.href = `https://www.openstreetmap.org/#map=15/${lat}/${lon}`;
    box.innerHTML = '<p class="hint">Looking up restaurants from OpenStreetMap…</p>';
    const query = `[out:json][timeout:15];(node["amenity"~"restaurant|fast_food|cafe"](around:2500,${lat},${lon});way["amenity"~"restaurant|fast_food|cafe"](around:2500,${lat},${lon}););out center 25;`;
    try {
      const res = await fetch("https://overpass-api.de/api/interpreter", { method: "POST", body: "data=" + encodeURIComponent(query), headers: { "Content-Type": "application/x-www-form-urlencoded" } });
      if (!res.ok) throw new Error("overpass");
      const data = await res.json();
      const items = (data.elements || []).filter(e => e.tags && e.tags.name).map(e => {
        const la = e.lat ?? e.center?.lat, lo = e.lon ?? e.center?.lon;
        return { name: e.tags.name, cuisine: e.tags.cuisine || e.tags.amenity || "restaurant", addr: [e.tags["addr:street"], e.tags["addr:city"]].filter(Boolean).join(", "), dist: hav(lat, lon, la, lo) };
      }).sort((a, b) => a.dist - b.dist).slice(0, 12);
      if (!items.length){ box.innerHTML = '<p class="hint">OpenStreetMap has no restaurants listed within 2.5 km. Try Swiggy or Zomato using the buttons above.</p>'; return; }
      box.innerHTML = '<p class="hint">From OpenStreetMap open data (© OpenStreetMap contributors, ODbL). Ratings and menus aren\'t included — tap Swiggy or Zomato to check them.</p>' + items.map(i =>
        `<div class="near-item"><div class="nm">${esc(i.name)}</div><div class="cu">${esc(i.cuisine)} · ${i.dist < 1 ? Math.round(i.dist * 1000) + " m" : i.dist.toFixed(1) + " km"}${i.addr ? " · " + esc(i.addr) : ""}</div>
        <div class="links"><a href="https://www.google.com/search?q=${encodeURIComponent("site:swiggy.com " + i.name)}" target="_blank" rel="noopener">Swiggy</a><a href="https://www.google.com/search?q=${encodeURIComponent("site:zomato.com " + i.name)}" target="_blank" rel="noopener">Zomato</a></div></div>`).join("");
    } catch (err){
      box.innerHTML = '<p class="hint">Couldn\'t reach OpenStreetMap right now. Check your connection, or use the Swiggy / Zomato buttons above.</p>';
      guardian.lastRetry = () => $("#nearBtn").click();
      guardian.add("service", "Nearby restaurants lookup failed", (err && err.message === "overpass") ? "OpenStreetMap's search service returned an error." : "OpenStreetMap couldn't be reached (network or timeout). Use Swiggy/Zomato above meanwhile.");
    }
  }, err => {
    box.innerHTML = '<p class="hint">Location permission wasn\'t given — allow it to see nearby restaurants, or use the Swiggy / Zomato buttons above.</p>';
    guardian.lastRetry = () => $("#nearBtn").click();
    guardian.add("permission", "Location wasn't available", err && err.code === 1 ? "Permission was blocked or dismissed — allow location for this site in browser settings." : "The phone couldn't get a location fix in time. Try again, ideally near a window or with GPS on.");
  }, { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 });
});

// ---------- shopping list ----------
function addToShopping(items, recipeName){
  const list = store.get("shopping", []);
  let added = 0;
  items.forEach(n => { const name = norm(n); if (name && !list.some(i => i.name === name)){ list.push({ name, from: recipeName || "", done: false }); added++; } });
  store.set("shopping", list); renderShopping();
  toast(added ? `Added ${added} item(s) to your shopping list` : "Already on your shopping list");
}
function renderShopping(){
  const list = store.get("shopping", []);
  const box = $("#shopList"), actions = $("#shopActions");
  if (!list.length){
    box.innerHTML = '<p class="empty">Nothing here yet. Tap “🛒 Add missing” on any recipe card, or “Add all missing” in the meal plan.</p>';
    actions.innerHTML = ""; return;
  }
  box.innerHTML = list.map((i, idx) => `<label class="shop-item ${i.done ? "done" : ""}"><input type="checkbox" data-shop-check="${idx}" ${i.done ? "checked" : ""}><span>${esc(i.name)}</span>${i.from ? `<small>· for ${esc(i.from)}</small>` : ""}<button type="button" class="rm" data-shop-rm="${idx}" aria-label="Remove ${esc(i.name)}">✕</button></label>`).join("");
  actions.innerHTML = `<button class="secondary small" type="button" id="shopShare">📤 Share list</button><button class="secondary small" type="button" id="shopCopy">📋 Copy</button><button class="secondary small" type="button" id="shopClear">Clear bought</button>`;
  box.querySelectorAll("[data-shop-check]").forEach(c => c.onchange = () => { const l = store.get("shopping", []); l[Number(c.dataset.shopCheck)].done = c.checked; store.set("shopping", l); renderShopping(); });
  box.querySelectorAll("[data-shop-rm]").forEach(b => b.onclick = e => { e.preventDefault(); const l = store.get("shopping", []); l.splice(Number(b.dataset.shopRm), 1); store.set("shopping", l); renderShopping(); });
  const text = () => "Saffron shopping list:\n" + list.filter(i => !i.done).map(i => "- " + i.name).join("\n");
  $("#shopShare").onclick = async () => {
    try { if (navigator.share){ await navigator.share({ title: "Shopping list", text: text() }); return; } } catch {}
    try { await navigator.clipboard.writeText(text()); toast("Shopping list copied"); } catch { toast("Couldn't share on this device"); }
  };
  $("#shopCopy").onclick = async () => { try { await navigator.clipboard.writeText(text()); toast("Shopping list copied"); } catch { toast("Copy isn't available here"); } };
  $("#shopClear").onclick = () => { store.set("shopping", list.filter(i => !i.done)); renderShopping(); toast("Cleared bought items"); };
}

// ---------- pantry ----------
const SHORT_LIFE = new Set(["Produce","Dairy","Meat/Fish","Bakery"]);
function guessCat(name){
  const n = norm(name);
  if (/spinach|tomato|onion|potato|garlic|ginger|carrot|peas|lemon|chilli|coriander|curry leaves|coconut|spinach/.test(n)) return "Produce";
  if (/milk|curd|paneer|cheese|butter|egg|yogurt/.test(n)) return "Dairy";
  if (/chicken|fish|mutton|meat/.test(n)) return "Meat/Fish";
  if (/bread/.test(n)) return "Bakery";
  return "Pantry";
}
function renderPantry(){
  const pantry = store.get("pantry", []);
  const box = $("#pantryList");
  if (!pantry.length){ box.innerHTML = '<p class="empty">Pantry is empty. Add items here (or use “Save these to my pantry” after picking ingredients) — Saffron remembers them next time.</p>'; return; }
  const sorted = [...pantry].sort((a, b) => {
    const sa = SHORT_LIFE.has(a.cat) ? 0 : 1, sb = SHORT_LIFE.has(b.cat) ? 0 : 1;
    if (sa !== sb) return sa - sb;
    return a.added - b.added;
  });
  box.innerHTML = sorted.map(p => {
    const days = Math.floor((Date.now() - p.added) / 86400000);
    const short = SHORT_LIFE.has(p.cat);
    const badge = short ? `<span class="badge ${days >= 3 ? "" : "soon"}">${days >= 3 ? "Use first" : "Use soon"}</span>` : "";
    return `<div class="pantry-item"><span>${esc(p.name)}</span><span class="cat">${esc(p.cat)}${days ? ` · ${days}d` : " · today"}</span>${badge}<button type="button" class="rm" data-pantry-rm="${esc(p.name)}" aria-label="Remove ${esc(p.name)}">✕</button></div>`;
  }).join("");
  box.querySelectorAll("[data-pantry-rm]").forEach(b => b.onclick = () => {
    store.set("pantry", store.get("pantry", []).filter(p => p.name !== b.dataset.pantryRm));
    renderPantry(); if (planSourceNames) renderPlan();
  });
}
$("#pantryAdd").onclick = () => {
  const v = norm($("#pantryInput").value); if (!v) return;
  const pantry = store.get("pantry", []);
  if (pantry.some(p => p.name === v)) return toast("Already in your pantry");
  pantry.push({ name: v, cat: $("#pantryCat").value, added: Date.now() });
  store.set("pantry", pantry); $("#pantryInput").value = ""; renderPantry(); toast(`Saved ${v} to your pantry`);
};
$("#pantryInput").addEventListener("keydown", e => { if (e.key === "Enter"){ e.preventDefault(); $("#pantryAdd").click(); } });
$("#pantryCook").onclick = () => {
  const pantry = store.get("pantry", []);
  if (!pantry.length) return toast("Add items to your pantry first");
  state.picked = new Set(pantry.map(p => p.name)); savePicked(); renderChips(); suggest();
  $("#recipes").scrollIntoView({ behavior: "smooth" }); toast(`Cooking from ${pantry.length} pantry item(s)`);
};

// ---------- weekly meal plan ----------
let planSourceNames = null;
function allKnownIngredients(){
  const set = new Set([...state.picked, ...store.get("pantry", []).map(p => p.name)]);
  return [...set];
}
function buildPlan(shuffle = false){
  const p = prefs();
  const have = allKnownIngredients();
  const lvl = Number(p.level || 2);
  const pool = RECIPES.map(r => {
    if (p.diet === "veg" && r.veg === false) return null;
    if (p.diet === "vegan" && (r.veg === false || /paneer|cheese|egg|milk|butter|chicken|curd|coconut milk/.test(" " + r.need.join(" ") + " "))) return null;
    const got = r.need.filter(n => have.some(x => x.includes(n) || n.includes(x)));
    const miss = r.need.filter(n => !got.includes(n));
    let score = got.length * 2 - miss.length - Math.max(0, r.level - lvl) * 2;
    if (p.time !== "999" && r.time > Number(p.time)) score -= 2;
    return { r, score, miss };
  }).filter(Boolean).sort((a, b) => b.score - a.score);
  if (!pool.length) return [];
  const chosen = [];
  const days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
  const today = new Date().getDay();
  for (let d = 0; d < 7; d++){
    const top = pool.filter(x => !chosen.includes(x.r.id)).slice(0, Math.max(3, Math.min(8, pool.length)));
    const pick = top.length ? top[shuffle ? Math.floor(Math.random() * top.length) : 0] : pool[Math.floor(Math.random() * pool.length)];
    chosen.push({ day: days[(today + d) % 7], id: pick.r.id });
  }
  return chosen;
}
function renderPlan(){
  const plan = store.get("plan", []);
  const grid = $("#planGrid");
  if (!plan.length){ grid.innerHTML = '<p class="empty">No plan yet. Tap “Suggest my week” and Saffron fills seven dinners from your pantry and ingredients.</p>'; return; }
  const have = allKnownIngredients();
  grid.innerHTML = plan.map((d, idx) => {
    const r = RECIPES.find(x => x.id === d.id); if (!r) return "";
    const haveIts = r.need.filter(n => have.some(x => x.includes(n) || n.includes(x)));
    const miss = r.need.filter(n => !haveIts.includes(n));
    return `<div class="plan-day"><h4>${esc(d.day)}</h4><div class="dish">${r.emoji} ${esc(r.name)}</div><small>${miss.length ? "Missing: " + esc(miss.join(", ")) : "✓ You have everything"}</small><button class="secondary small" type="button" data-plan-cook="${r.id}">Cook this</button></div>`;
  }).join("");
  grid.querySelectorAll("[data-plan-cook]").forEach(b => b.onclick = () => startCook(b.dataset.planCook));
}
$("#planMake").onclick = () => {
  if (!allKnownIngredients().length) toast("Add ingredients or pantry items first — the plan uses them");
  const plan = buildPlan(false); if (!plan.length) return toast("No recipes fit those diet settings");
  store.set("plan", plan); renderPlan(); toast("Your week is planned — shuffle it if you like");
};
$("#planShuffle").onclick = () => {
  const plan = buildPlan(true); if (!plan.length) return toast("Add some ingredients first");
  store.set("plan", plan); renderPlan(); toast("New week, new dinners 🔀");
};
$("#planShop").onclick = () => {
  const plan = store.get("plan", []); if (!plan.length) return toast("Generate a meal plan first");
  const have = allKnownIngredients();
  const missing = new Set();
  plan.forEach(d => { const r = RECIPES.find(x => x.id === d.id); if (r) r.need.filter(n => !have.some(x => x.includes(n) || n.includes(x))).forEach(n => missing.add(n)); });
  if (!missing.size) return toast("You already have everything for this plan 🎉");
  addToShopping([...missing], "Meal plan");
};

// ---------- kitchen (favourites + history) ----------
function renderKitchen(){
  const favs = store.get("favs", []), hist = store.get("history", []);
  const favBox = $("#favList");
  favBox.innerHTML = favs.length ? `<ul class="mini-list">${favs.map(id => { const r = RECIPES.find(x => x.id === id); return r ? `<li><span>${r.emoji} ${esc(r.name)}</span><button type="button" data-fav-cook="${r.id}">Cook</button></li>` : ""; }).join("")}</ul>` : '<p class="empty">Tap ♡ on any recipe to keep it here.</p>';
  favBox.querySelectorAll("[data-fav-cook]").forEach(b => b.onclick = () => startCook(b.dataset.favCook));
  const histBox = $("#historyList");
  histBox.innerHTML = hist.length ? `<ul class="mini-list">${hist.slice(0, 8).map(h => { const r = RECIPES.find(x => x.id === h.id); if (!r) return ""; const when = new Date(h.at).toLocaleDateString(undefined, { day: "numeric", month: "short" }); return `<li><span>${r.emoji} ${esc(r.name)} <small>${when}</small>${h.rating ? ` · ${"★".repeat(h.rating)}` : ""}</span><button type="button" data-hist-cook="${r.id}">Cook again</button></li>`; }).join("")}</ul>` : '<p class="empty">Nothing cooked yet — finish a recipe and save it here.</p>';
  histBox.querySelectorAll("[data-hist-cook]").forEach(b => b.onclick = () => startCook(b.dataset.histCook));
}

// ---------- site tour & step tour ----------
const TOUR = [
 ["🧺","1 · Tell Saffron what you've got","Type ingredients, tap fridge staples, speak them, or snap a photo of your counter."],
 ["❓","2 · Answer its questions","Servings, time, spice, diet, your cooking comfort and your state — so suggestions fit your kitchen and region."],
 ["🥘","3 · Pick a matched recipe","Saffron scores recipes against your ingredients, highlights your state's cuisine and suggests swaps."],
 ["📍","4 · Know where everything is","Each step tells you where to find things and scales every amount to your servings."],
 ["📸","5 · Check mid-cook","Stuck on “is this enough?” Upload a photo, ask, and keep cooking."],
 ["🎉","6 · Plate it up","Timers, voice read-aloud, big friendly steps — then rate it and save to your history."]];
let tourIdx = 0;
function showTour(){
  const [e, t, b] = TOUR[tourIdx];
  $("#tourEmoji").textContent = e; $("#tourTitle").textContent = t; $("#tourBody").textContent = b;
  $("#tourCount").textContent = `${tourIdx + 1} / ${TOUR.length}`;
  $("#tourBar").style.width = `${(tourIdx + 1) / TOUR.length * 100}%`;
  $("#tourNext").textContent = tourIdx === TOUR.length - 1 ? "Start cooking" : "Next →";
  $("#tourPrev").onclick = () => { if (tourIdx > 0){ tourIdx--; showTour(); } };
}
function openTour(){
  $("#tourModal").classList.remove("hidden"); tourIdx = 0; showTour();
  clearInterval(state.tourTimer);
  state.tourTimer = setInterval(() => { tourIdx < TOUR.length - 1 ? (tourIdx++, showTour()) : closeTour(); }, 3400);
}
function closeTour(){ clearInterval(state.tourTimer); $("#tourModal").classList.add("hidden"); $("#ingredients").scrollIntoView({ behavior: "smooth" }); }
$("#tourIntro").onclick = openTour;
$("#closeTour").onclick = closeTour;
$("#tourNext").onclick = () => tourIdx < TOUR.length - 1 ? (tourIdx++, showTour()) : closeTour();
$("#playTour").onclick = () => {
  if (!state.recipe) return;
  $("#tourModal").classList.remove("hidden");
  let i = 0; const steps = state.recipe.steps;
  clearInterval(state.tourTimer);
  const show = () => { const s = steps[i]; $("#tourEmoji").textContent = state.recipe.emoji; $("#tourTitle").textContent = `Step ${i + 1}: ${s[0]}`; $("#tourBody").textContent = s[1]; $("#tourCount").textContent = `${i + 1} / ${steps.length}`; $("#tourBar").style.width = `${(i + 1) / steps.length * 100}%`; };
  show();
  const stopOrNext = () => { if (i < steps.length - 1){ i++; show(); } else { closeTour(); } };
  state.tourTimer = setInterval(stopOrNext, 3600);
  $("#tourNext").onclick = stopOrNext;
  $("#tourPrev").onclick = () => { if (i > 0){ i--; show(); } };
};

// ---------- cuisine library, open sources & recipe import ----------
const OPEN_SOURCES = [
  ["Wikibooks Cookbook", "CC BY-SA 4.0 · community cookbook with Indian recipes", "https://en.wikibooks.org/wiki/Cookbook:Main_Page"],
  ["Wikimedia Commons", "Free-licence food photos (licence varies per file)", "https://commons.wikimedia.org/wiki/Category:Cuisine_of_India"],
  ["Internet Archive", "Public-domain cookbooks, including old Indian cookery titles", "https://archive.org/details/texts"],
  ["Open Food Facts", "Open ingredient & product data, ODbL licence", "https://world.openfoodfacts.org"],
  ["IFCT-style nutrition tables", "Not openly licensed — use your own licensed copy, don't copy tables", ""]
];
const LEVEL_WORD = { 1: "Easy", 2: "Medium", 3: "Ambitious" };

function renderLibrary(){
  const mine = chosenState();
  const info = STATES[mine];
  const stateRecipes = mine ? RECIPES.filter(r => r.states.includes(mine)) : [];
  const regionRecipes = info ? RECIPES.filter(r => !r.states.includes(mine) && r.region === info.region) : [];
  $("#libState").innerHTML = mine && info
    ? `<h4>🏠 ${esc(mine)} · ${esc(info.cuisine)} cuisine</h4>
       <p class="hint">${esc(info.region)} India · ${stateRecipes.length} recipe(s) from your state${regionRecipes.length ? ` · ${regionRecipes.length} more from ${esc(info.region)} India` : ""}</p>
       ${stateRecipes.length ? `<p>${stateRecipes.map(r => r.emoji + " " + esc(r.name)).join(" · ")}</p>` : `<p class="hint">No state-specific card matches your current ingredients yet — ${esc(info.cuisine)} dishes vary by household, and you can add your own family recipe below with credit.</p>`}`
    : `<h4>Pick your state above</h4><p class="hint">Choose a state in the questions section and its cuisine will be highlighted here and in your recipe suggestions.</p>`;

  $("#libIndex").innerHTML = RECIPES.map(r => {
    const statePills = r.states.map(s => `<span class="pill state">${esc(s)}</span>`).join("");
    const tagPills = r.tags.map(t => `<span class="pill">${t === "high-protein" ? "High protein" : t === "one-pan" ? "One-pan" : t === "budget" ? "Budget" : "Quick"}</span>`).join("");
    return `<div class="lib-row"><div class="dish">${r.emoji} ${esc(r.name)}${r.custom ? ' <span class="pill">Imported</span>' : ""}</div>
      <span class="pill">${LEVEL_WORD[r.level] || "Easy"}</span><span class="pill">${r.spice}</span><span class="pill">${r.veg ? "veg" : "non-veg"}</span><span class="pill">~${r.time} min</span>
      ${statePills}${tagPills}
      ${r.source ? `<div class="hint">📖 ${esc(r.source.title || "Added source")}${r.source.license ? " · " + esc(r.source.license) : ""}</div>` : ""}</div>`;
  }).join("");

  $("#libSources").innerHTML = OPEN_SOURCES.map(([name, note, url]) =>
    `<li>${url ? `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(name)}</a>` : `<strong>${esc(name)}</strong>`} <small>— ${esc(note)}</small></li>`).join("");

  const custom = RECIPES.filter(r => r.custom);
  $("#libClear").classList.toggle("hidden", !custom.length);
  $("#libMsg").textContent = custom.length ? `${custom.length} imported recipe(s) on this device.` : "";
}

function cleanImportedRecipe(raw, idx){
  if (!raw || typeof raw !== "object") return null;
  const name = norm(raw.name); if (!name) return null;
  const steps = Array.isArray(raw.steps)
    ? raw.steps.map(s => Array.isArray(s) ? [String(s[0] || "Step"), String(s[1] || "")] : [String(s || "Step"), ""]).filter(s => s[1]).slice(0, 20)
    : [];
  if (!steps.length) return null;
  const need = Array.isArray(raw.need) ? raw.need.map(norm).filter(Boolean).slice(0, 20) : [];
  const src = raw.source && typeof raw.source === "object" ? {
    title: String(raw.source.title || "").slice(0, 120),
    license: String(raw.source.license || "").slice(0, 120),
    url: /^https?:\/\//i.test(String(raw.source.url || "")) ? String(raw.source.url).slice(0, 400) : ""
  } : null;
  return {
    id: "imp-" + Date.now().toString(36) + "-" + idx,
    custom: true,
    emoji: String(raw.emoji || "🍽").slice(0, 4),
    name: name.slice(0, 80).replace(/\b\w/g, c => c.toUpperCase()),
    time: Math.max(1, Math.min(300, Number(raw.time) || 30)),
    veg: raw.veg !== false,
    spice: ["mild", "medium", "hot"].includes(raw.spice) ? raw.spice : "mild",
    level: [1, 2, 3].includes(Number(raw.level)) ? Number(raw.level) : 1,
    region: raw.region ? String(raw.region).slice(0, 30) : "Pan-India",
    states: Array.isArray(raw.states) ? raw.states.map(s => String(s).slice(0, 40)).filter(s => STATES[s]).slice(0, 10) : [],
    tags: Array.isArray(raw.tags) ? raw.tags.map(t => norm(t)).filter(t => ["high-protein", "one-pan", "budget", "quick"].includes(t)) : [],
    need, steps, source: src
  };
}
$("#libImport").onclick = () => {
  const msg = $("#libMsg"); let data;
  try { data = JSON.parse($("#libJson").value); } catch { msg.textContent = " That isn't valid JSON — check commas and quotes."; return; }
  if (!Array.isArray(data)) data = [data];
  const existingIds = new Set(RECIPES.map(r => r.name.toLowerCase()));
  const added = [];
  data.forEach((raw, i) => {
    const r = cleanImportedRecipe(raw, i);
    if (!r) return;
    if (existingIds.has(r.name.toLowerCase())) return;
    existingIds.add(r.name.toLowerCase());
    RECIPES.push(r); added.push(r);
  });
  if (!added.length){ msg.textContent = " No valid new recipes found (each needs a name and at least one step)."; return; }
  store.set("customRecipes", RECIPES.filter(r => r.custom));
  $("#libJson").value = "";
  suggest(); renderLibrary(); renderPlanAndToast(added.length);
};
$("#libClear").onclick = () => {
  for (let i = RECIPES.length - 1; i >= 0; i--) if (RECIPES[i].custom) RECIPES.splice(i, 1);
  store.set("customRecipes", []);
  suggest(); renderLibrary(); renderPlanAndToast(0, true);
};
function renderPlanAndToast(n, cleared){
  renderLibrary(); if (typeof renderPlan === "function") renderPlan();
  toast(cleared ? "Removed imported recipes" : `Added ${n} recipe(s) to your suggestions`);
}

// ---------- explore similar services (researched from GitHub & Reddit, Dec 2026) ----------
const EXPLORE = [
  { group: "Open source on GitHub", items: [
    { name: "Mealie", url: "https://github.com/mealie-recipes/mealie", pills: ["Open source", "Self-hosted", "AGPL-3.0"], note: "Self-hosted family recipe manager with meal planner, shopping list and URL recipe import. Needs a server; not Indian-focused." },
    { name: "Tandoor Recipes", url: "https://github.com/TandoorRecipes/recipes", pills: ["Open source", "Self-hosted"], note: "Recipe management, meal planning and shopping lists with a strong search. Licence is AGPL-3.0 with a Commons Clause (check before commercial use)." },
    { name: "KitchenOwl", url: "https://github.com/TomBursch/kitchenowl", pills: ["Open source", "Mobile apps", "AGPL-3.0"], note: "Household grocery lists and recipes with Flutter apps for phones. Built for sharing a kitchen, self-hosted." },
    { name: "AI Cooking Assistant", url: "https://github.com/Saifulislamsayem19/AI-Cooking-Assistant", pills: ["Open source", "Photo recognition", "Voice"], note: "Student-style project: identifies fridge/pantry items from photos and gives voice-guided cooking steps. Needs your own API key to run." },
    { name: "EasyMeal", url: "https://github.com/Team-EasyMeal-C23-PC677", pills: ["Open source", "Photo recognition"], note: "App that suggests recipes from ingredients on hand, with photo detection and a shopping list. Small project, check how recently it was updated." },
    { name: "Chef AI (ai-recipe-generator)", url: "https://github.com/viochris/ai-recipe-generator", pills: ["Open source", "Photo recognition"], note: "Scans your fridge with Gemini Vision and generates recipes with an AI agent. Requires Google AI and LangChain keys." }
  ]},
  { group: "Commercial & web apps", items: [
    { name: "PantryAI", url: "https://pantryai.io/", pills: ["Web app", "Photo recognition"], note: "Photograph your fridge, it lists what's there and writes recipes for it; adds barcode scanning and a step-by-step cook mode." },
    { name: "SuperCook", url: "https://www.supercook.com/", pills: ["Web app", "Free"], note: "Long-running site that suggests recipes from the ingredients you tick. Western recipe base, not Indian-first." },
    { name: "MyFridgeFood", url: "https://www.myfridgefood.com/", pills: ["Web app", "Free"], note: "Pick what's in your fridge and get recipe ideas. Simple and free, mostly Western dishes." },
    { name: "Samsung Food (formerly Whisk)", url: "https://samsungfood.com/", pills: ["App", "Meal plan"], note: "Recipe saving, meal planning and shopping lists; larger company-owned service." },
    { name: "NowCook", url: "https://nowcook.app/", pills: ["App"], note: "Cooking app focused on using what you already have; see their site for current pricing and regions." }
  ]},
  { group: "Made for Indian kitchens", items: [
    { name: "Rasoi", url: "https://rasoiapplication.in/", pills: ["Indian", "Pantry match"], note: "Regional filters (North/South/East/West/Central), pantry match %, Veg and Jain filters, aimed at Indian home cooks." },
    { name: "RasanAi", url: "https://rasanai.app/", pills: ["Indian", "AI", "Multi-language"], note: "AI recipe app for Indian cooking across several Indian languages; see the site for features and pricing." },
    { name: "Zayka: Indian Recipe Book", url: "https://apps.apple.com/us/app/zayka-indian-recipe-book/id6754688952", pills: ["Indian", "iOS app", "Offline"], note: "iPhone/iPad recipe book with a large set of regional Indian dishes available offline." },
    { name: "Archana's Kitchen", url: "https://www.archanaskitchen.com/", pills: ["Indian", "Recipe site"], note: "Well-known Indian recipe website covering many regional cuisines." },
    { name: "Hebbars Kitchen", url: "https://hebbarskitchen.com/", pills: ["Indian", "Recipe site"], note: "Popular Indian recipe site with step photos and short videos." },
    { name: "Sanjeev Kapoor", url: "https://www.sanjeevkapoor.com/", pills: ["Indian", "Recipe site"], note: "Chef Sanjeev Kapoor's recipe site; includes a feature to cook with ingredients you already have." }
  ]},
  { group: "Reddit threads", items: [
    { name: "r/YouShouldKnow — sites that give recipes from what you have", url: "https://www.reddit.com/r/YouShouldKnow/comments/fu9j98/", pills: ["Reddit"], note: "Community list of ingredient-to-recipe websites such as SuperCook." },
    { name: "r/EatCheapAndHealthy — app with recipes from your fridge", url: "https://www.reddit.com/r/EatCheapAndHealthy/comments/s3wynn/", pills: ["Reddit"], note: "Discussion of apps that suggest meals from what's already in your fridge." },
    { name: "r/cookingforbeginners — best cooking apps I've tried", url: "https://www.reddit.com/r/cookingforbeginners/comments/1jqhjvn/", pills: ["Reddit"], note: "Beginner cooks compare recipe managers and meal planners in the comments." },
    { name: "r/IndianFood — Indian recipe app from available ingredients", url: "https://www.reddit.com/r/IndianFood/comments/1cr2ema/", pills: ["Reddit", "Indian"], note: "Indian cooking community recommends sites and apps for cooking from what you have." }
  ]}
];

function renderExplore(){
  const box = $("#exploreList"); if (!box) return;
  box.innerHTML = EXPLORE.map(g =>
    `<div class="explore-group"><h3>${esc(g.group)}</h3>` +
    g.items.map(it =>
      `<div class="explore-item"><div class="top"><a class="nm" href="${esc(it.url)}" target="_blank" rel="noopener noreferrer">${esc(it.name)} ↗</a>` +
      it.pills.map(p => `<span class="pill${/open source/i.test(p) ? " open" : ""}">${esc(p)}</span>`).join("") +
      `</div><p>${esc(it.note)}</p></div>`
    ).join("") + `</div>`
  ).join("");
}

// ---------- init ----------
(function init(){
  try { const saved = JSON.parse(sessionStorage.getItem("saffron_guardian") || "[]"); if (Array.isArray(saved)) guardian.issues = saved.slice(0, 25); } catch {}
  guardian.refreshBadge(); guardian.renderLog();
  (store.get("customRecipes", []) || []).forEach(r => { if (r && r.id && r.name && Array.isArray(r.steps)) RECIPES.push({ ...r, custom: true }); });
  const sel = $("#stateSel");
  sel.innerHTML = '<option value="">State — choose…</option>' + Object.keys(STATES).sort().map(s => `<option value="${esc(s)}">${esc(s)}</option>`).join("");
  const savedState = store.get("state", "");
  if (savedState && STATES[savedState]){ sel.value = savedState; $("#stateCuisine").textContent = `Highlighting ${STATES[savedState].cuisine} cuisine from ${savedState} (${STATES[savedState].region} India).`; }
  renderTagFilters();
  renderChips(); suggest();
  renderShopping(); renderPantry(); renderPlan(); renderKitchen(); renderTimers(); tickTimers(); renderLibrary();
  setAiStatus(); renderOrderPanel(); renderExplore();
})();

// ---- Installable on mobile (PWA) ----
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
}
const isStandalone = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone;
let deferredInstall = null;
window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault(); deferredInstall = e;
  if (!isStandalone) ["installBtn", "installBtnHero"].forEach(id => document.getElementById(id)?.classList.remove("hidden"));
});
async function promptInstall(){
  if (deferredInstall){ deferredInstall.prompt(); await deferredInstall.userChoice.catch(() => {}); deferredInstall = null; }
  else { document.getElementById("installHint")?.classList.remove("hidden"); document.getElementById("installHint")?.scrollIntoView({ behavior: "smooth", block: "center" }); }
}
document.getElementById("installBtn")?.addEventListener("click", promptInstall);
document.getElementById("installBtnHero")?.addEventListener("click", promptInstall);
if (!isStandalone && /iphone|ipad|ipod/i.test(navigator.userAgent)){
  document.getElementById("installBtnHero")?.classList.remove("hidden");
  document.getElementById("installHint")?.classList.remove("hidden");
}
