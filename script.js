let searchBox=document.querySelector(".searchBox");
let searchBtn=document.querySelector(".searchBtn");
let recipeContainer=document.querySelector(".recipe-container");
let recipeDetails=document.querySelector(".recipe-details");
let recipeCloseBtn=document.querySelector(".recipe-close-btn");
let recipeDetailsContent=document.querySelector(".recipe-details-content");


// function to get recipes
const fetchRecipes = async (query) => {
     recipeContainer.innerHTML="<h2>Fetching Recipes...</h2>";
      // let data = fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`)
   try{
      let data =await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`)
      let response=await data.json();
      console.log(response);
      
      recipeContainer.innerHTML="";
       if (!response.meals) {
            recipeContainer.innerHTML = "<h2>No recipes found</h2>";
            return;
        }
      response.meals.forEach(meal =>{
         // console.log(meal);
         let recipeDev=document.createElement('div');
         recipeDev.classList.add('recipe');
         recipeDev.innerHTML=`
          <img src="${meal.strMealThumb}" alt=""/>
          <h3>${meal.strMeal}</h3>
          <p>${meal.strArea}</p>
          <p>${meal.strCategory}</p>
         `
        let btn=document.createElement("button");
        btn.textContent="View Recipe"
        btn.classList.add("btn");
        recipeDev.appendChild(btn);

        // Adding EventListener to recipe btn
        
        btn.addEventListener('click', (e)=>{
            e.preventDefault();
             openRecipeDetails(meal)
         })


        recipeContainer.appendChild(recipeDev);
      })
     }catch (error){
       recipeContainer.innerHTML="<h2>Error loading recipes </h2>";
       console.log(error);
     }
  
    };
   const openRecipeDetails =(meal)=>{
     recipeDetails.style.display = "flex";
     recipeDetailsContent.innerHTML=`
        <img src="${meal.strMealThumb}" alt="">
        <h2>${meal.strMeal}</h2>
        <p><strong>Area:</strong> ${meal.strArea}</p>
        <p><strong>Category:</strong> ${meal.strCategory}</p>
       
        `
   }
   recipeCloseBtn.addEventListener('click', ()=>{
    recipeDetails.style.display = "none";
   })

 searchBtn.addEventListener('click', (e) => {
    e.preventDefault();
    let searchInput=searchBox.value.trim();
    fetchRecipes(searchInput);

})


