import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useMenuStore = defineStore('menu',  {
    state: () => {  const menu = [
    {
    name:"fruits",    
    Image:"/images/menu/fruits 1.jpg",
    
    description:" tropicalfruits",
    longDescription:"a blend of tropical fruits",
    price:"200",
    category:"dessert"
    

},


{
    name:"cup cake",    
    Image:"/images/menu/cakeq.jpg",
    
    description:" cake",
    longDescription:"chocolate cake with vanilla frosting",
    price:"250",
    category:"dessert"
    

} ,{
    name:"mocktail",    
    Image:"/images/menu/drinks3.jpg",
    
    description:"blend of tropical fruits",
    longDescription:"a blend of tropical fruits with sprite",
    price:"350",
    category:"drinks"
    

},{
    name:"cocktail",    
    Image:"/images/menu/drink.jpg",
    
    description:"mix of jackdaniels and sprite with lime",
    longDescription:"a mix of jackdaniels and sprite with lime",
    price:"1500",
    category:"drinks"
    

}, 
{
    name:"spring cookies",    
    Image:"/images/menu/cookies.jpg",
    
    description:"spring cookies",
    longDescription:"delicious spring cookies",
    price:"230",
    category:"dessert"
    

},{
    name:"noodles",    
    Image:"/images/menu/pasta.jpg",
    
    description:"chainese noodles",
    longDescription:"delicious chainese noodles with vegetables",   
    price:"300",
    category:"pasta"
    

},{
    name:"fries and  a burger ",    
    Image:"/images/menu/fruits 1.jpg",
    
    description:"american fries and a burger with cheese",
    longDescription:"american fries and a burger with cheese",
    price:"1500",
    category:" fastfood"
    

} ,{
    name:"italian pizza",    
    Image:"/images/menu/pizzain oven.jpg",
    
    description:"italian pizza with cheese and pepperoni",
    longDescription:"delicious italian pizza with cheese and pepperoni",    
    price:"1500",
    category:" fastfood"
    

} ,{
    name:"american pizza",    
    Image:"/images/menu/pizza.jpg",
    
    description:"american pizza with cheese and beefchunks",
    longDescription:"delicious american pizza with cheese and beefchunks",  
    price:"1500",
    category:" fastfood"
    

}
,{
    name:"beef nuggets with drink",    
    Image:"/images/menu/food1 drink.jpg",
    
    description:"english lunch with drinks",
    longDescription:"delicious english lunch with drinks",
    price:"1500",
    category:" food"
    

}
,{
    name:"salad",    
    Image:"/images/menu/fruirts2.jpg",
    
    description:"fresh fruits salad",
    longDescription:"fresh fruits salad with honey and lemon",
    price:"500",
    category:" healthy"
    

}


]
       
        const selectedMenuItem = ref(null)

        return { menu, selectedMenuItem }
    },
    actions:{
         updateSelectedMenuItem (menuItem) {
           this.selectedMenuItem = menuItem
       }
    }
})
