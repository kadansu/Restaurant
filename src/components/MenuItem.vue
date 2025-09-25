<script setup>
 const menuitem ={ 
    name:"italian pizza",    
    Image:"/images/menu/pizzain oven.jpg",
    description:"italian pizza with cheese and pepperoni",
    long:"delicious italian pizza with cheese and pepperoni",
    price:"1500",
    category:" fastfood"

                 }  

</script>
<template>      
   <v-container fluid class = "dflex fill height" align ="center">
          
        <v-row>
            <v-col md="6" >
                <v-card class = "pa-6 rounded-ig" justify="center"> 
                    <v-img src="/images/menu/pizzain oven.jpg" height="400" class="rounded-lg"></v-img> 
                
                 
                     </v-card>

            </v-col>
            <v-col md ="6"> 
            <v-card class = "pa-6 rounded-ig" justify="center"> 
                <v-card-title > {{ menuitem.name}}</v-card-title>
                <v-card-subtitle> {{ menuitem.price}}</v-card-subtitle>
                <v-card-text> {{ menuitem.description}}</v-card-text> 
                <v-card-text>  Quantity <v-text-field>  </v-text-field></v-card-text>
                <v-card-actions> <v-btn color="lime-accent-4"> Order Now</v-btn> </v-card-actions>
                  </v-card>  
            </v-col>
            </v-row>
    </v-container>
</template>

