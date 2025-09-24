<script setup>
const menu = [ {
    name:"fruits",    
    Image:"/images/menu/fruits 1.jpg",
    
    description:" tropicalfruits",
    price:"200",
    category:"dessert"
    

},


{
    name:"cup cake",    
    Image:"/images/menu/cakeq.jpg",
    
    description:" cake",
    price:"250",
    category:"dessert"
    

} ,{
    name:"mocktail",    
    Image:"/images/menu/drinks3.jpg",
    
    description:"blend of tropical fruits",
    price:"350",
    category:"drinks"
    

},{
    name:"cocktail",    
    Image:"/images/menu/drink.jpg",
    
    description:"mix of jackdaniels and sprite with lime",
    price:"1500",
    category:"drinks"
    

}, 
{
    name:"spring cookies",    
    Image:"/images/menu/cookies.jpg",
    
    description:"spring cookies",
    price:"230",
    category:"dessert"
    

},{
    name:"noodles",    
    Image:"/images/menu/pasta.jpg",
    
    description:"chainese noodles",
    price:"300",
    category:"pasta"
    

},{
    name:"fries and  a burger ",    
    Image:"/images/menu/fruits 1.jpg",
    
    description:"american fries and a burger with cheese",
    price:"1500",
    category:" fastfood"
    

} ,{
    name:"italian pizza",    
    Image:"/images/menu/pizzain oven.jpg",
    
    description:"italian pizza with cheese and pepperoni",
    price:"1500",
    category:" fastfood"
    

} ,{
    name:"american pizza",    
    Image:"/images/menu/pizza.jpg",
    
    description:"american pizza with cheese and beefchunks",
    price:"1500",
    category:" fastfood"
    

}
,{
    name:"beef nuggets with drink",    
    Image:"/images/menu/food1 drink.jpg",
    
    description:"english lunch with drinks",
    price:"1500",
    category:" food"
    

}
,{
    name:"salad",    
    Image:"/images/menu/fruirts2.jpg",
    
    description:"fresh fruits salad",
    price:"500",
    category:" healthy"
    

}


]
    
    

</script>
<template>      
    <h1>Menu</h1>
    <v-container>
        <v-row>
            <v-col md="3" v-for="item in menu" :key = "item">
                <v-card color="lime-accent-4">
                    <v-img :src="item.Image" height="200".cover  ></v-img>
                    <v-row>
                        <v-col md="6">
                            <v-card-title>{{item.name}}</v-card-title>
                        </v-col>
                        <v-col md="6">
                            <v-chip>{{item.category}}</v-chip>
                        </v-col>
                    </v-row>
                    <v-card-subtitle>{{ item.description }}</v-card-subtitle>
                    <v-card-actions>
                        <v-card-title>{{ item.price }}</v-card-title>
                        <v-btn>Order</v-btn>
                    </v-card-actions>
                </v-card>
            </v-col>
        </v-row>
    </v-container>
</template>

